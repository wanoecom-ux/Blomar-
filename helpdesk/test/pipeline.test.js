// End-to-end checks of the ticket pipeline with no network: rules-based AI, sandbox on.
process.env.DB_FILE = ':memory:';
process.env.NODE_ENV = 'test';
delete process.env.ANTHROPIC_API_KEY;
const { test } = await import('node:test');
const assert = (await import('node:assert/strict')).default;
const { db, getSettings, setSetting } = await import('../server/db.js');
const { ingest, processTicket, seedDemos, removeDemos, runAutomations } = await import('../server/tickets.js');
const { approveItem, rejectItem, decide } = await import('../server/actions.js');
const { stripQuoted, parseFrom } = await import('../server/gmail.js');

test('new email becomes a ticket with a pending AI draft', async () => {
  const id = ingest({ from: { name: 'Ann', email: 'Ann@Example.com' }, subject: 'Where is my order?', body: "It hasn't arrived yet" });
  const t = await processTicket(id);
  assert.equal(t.customer_email, 'ann@example.com');
  assert.equal(t.category, 'where_is_my_order');
  assert.equal(t.status, 'open');
  assert.ok(t.review.some(r => r.kind === 'reply' && r.status === 'pending'));
  assert.equal(t.signal, 'needs_approval');
});

test('a reply in the same thread appends and reopens', async () => {
  const a = ingest({ from: { email: 'b@example.com' }, subject: 'Hi', body: 'First', threadId: 'th1', messageId: 'm1' });
  db.prepare("UPDATE tickets SET status = 'closed' WHERE id = ?").run(a);
  const b = ingest({ from: { email: 'b@example.com' }, subject: 'Re: Hi', body: 'Second', threadId: 'th1', messageId: 'm2' });
  assert.equal(a, b);
  assert.equal(db.prepare('SELECT status FROM tickets WHERE id = ?').get(a).status, 'open');
  assert.equal(ingest({ from: { email: 'b@example.com' }, body: 'dup', threadId: 'th1', messageId: 'm2' }), null);
});

test('approving a draft in sandbox records the reply without email', async () => {
  const id = ingest({ from: { email: 'c@example.com' }, subject: 'Question', body: 'Do you sell gift cards?' });
  const t = await processTicket(id);
  const draft = t.review.find(r => r.kind === 'reply');
  const r = await approveItem(draft.id, 'You');
  assert.equal(r.status, 'executed');
  const out = db.prepare("SELECT * FROM messages WHERE ticket_id = ? AND direction = 'out'").all(id);
  assert.equal(out.length, 1);
  assert.equal(db.prepare('SELECT status FROM tickets WHERE id = ?').get(id).status, 'pending');
  await assert.rejects(approveItem(draft.id, 'You'), /already handled/);
});

test('money actions wait for approval and respect the spend cap', async () => {
  setSetting('actions', { ...getSettings().actions, refund: 'auto' });
  setSetting('sandbox', false);
  const id = ingest({ from: { email: 'd@example.com' }, subject: 'Refund', body: 'refund please' });
  const t = db.prepare('SELECT * FROM tickets WHERE id = ?').get(id);
  // Over the cap (default 50): stays queued even though the policy is auto.
  assert.equal(await decide(t, { type: 'refund', amount: 80, reason: 'x' }, { id: 'gid://shopify/Order/1', name: '#1' }), 'queued');
  setSetting('sandbox', true);
  setSetting('actions', getSettings().actions);
});

test('rejecting clears the approval signal', async () => {
  const id = ingest({ from: { email: 'e@example.com' }, subject: 'Cancel', body: 'please cancel my order' });
  const t = await processTicket(id);
  for (const r of t.review.filter(r => r.status === 'pending')) rejectItem(r.id);
  assert.equal(db.prepare('SELECT signal FROM tickets WHERE id = ?').get(id).signal, null);
});

test('automations tag matching tickets', async () => {
  db.prepare("INSERT INTO automations (name, conditions, actions) VALUES ('WISMO', ?, ?)").run(JSON.stringify([{ field: 'category', op: 'is', value: 'where_is_my_order' }]), JSON.stringify([{ type: 'add_tag', value: 'wismo' }]));
  const id = ingest({ from: { email: 'f@example.com' }, subject: 'Tracking?', body: 'where is my parcel' });
  await processTicket(id);
  assert.deepEqual(JSON.parse(db.prepare('SELECT tags FROM tickets WHERE id = ?').get(id).tags), ['wismo']);
  db.prepare('DELETE FROM automations').run();
});

test('chat tickets with a confident answer are answered automatically', async () => {
  setSetting('auto_answer_min_confidence', 0.5);
  db.prepare("INSERT INTO knowledge (title, body) VALUES ('Shipping to Canada', 'Yes, we ship to Canada in 7-12 business days.')").run();
  const id = ingest({ channel: 'chat', from: { email: 'g@example.com' }, subject: 'Canada', body: 'Do you ship to Canada?', chatToken: 'tok1' });
  const t = await processTicket(id);
  assert.equal(t.messages.filter(m => m.direction === 'out').length, 1);
  assert.equal(t.signal, 'solved_by_ai');
  setSetting('auto_answer_min_confidence', 0.85);
});

test('demos seed with all three signals and can be removed', () => {
  seedDemos();
  const sigs = db.prepare('SELECT signal FROM tickets WHERE is_demo = 1').all().map(r => r.signal);
  assert.deepEqual(new Set(sigs), new Set(['needs_approval', 'solved_with_help', 'solved_by_ai']));
  removeDemos();
  assert.equal(db.prepare('SELECT COUNT(*) n FROM tickets WHERE is_demo = 1').get().n, 0);
});

test('email helpers', () => {
  assert.equal(stripQuoted('Thanks!\n\nOn Mon, Bob wrote:\n> old'), 'Thanks!');
  assert.deepEqual(parseFrom('"Jo Smith" <Jo@X.com>'), { name: 'Jo Smith', email: 'jo@x.com' });
});
