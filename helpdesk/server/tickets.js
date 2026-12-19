// Ticket pipeline: inbound message → ticket → order match → AI analysis → automations →
// reply draft / actions routed through the approval policy.
import { db, getSettings, logActivity, parseJSON, touch, upsertCustomer } from './db.js';
import { analyzeTicket } from './ai.js';
import { searchKnowledge } from './kb.js';
import * as shopify from './shopify.js';
import { decide, refreshSignal, sendOutbound, AUTO } from './actions.js';
import crypto from 'node:crypto';

export function ticketDetail(id) {
  const t = db.prepare(`SELECT t.*, c.email customer_email, c.name customer_name FROM tickets t LEFT JOIN customers c ON c.id = t.customer_id WHERE t.id = ?`).get(id);
  if (!t) return null;
  t.tags = parseJSON(t.tags, []);
  t.messages = db.prepare('SELECT * FROM messages WHERE ticket_id = ? ORDER BY id').all(id);
  t.review = db.prepare('SELECT * FROM review_items WHERE ticket_id = ? ORDER BY id').all(id).map(r => ({ ...r, payload: parseJSON(r.payload, {}), result: parseJSON(r.result, null) }));
  t.activity = db.prepare('SELECT * FROM activity WHERE ticket_id = ? ORDER BY id').all(id);
  return t;
}

// Add an inbound message; creates the ticket or appends to the existing one.
export function ingest({ channel = 'email', from, subject, body, threadId = null, messageId = null, rfcId = null, chatToken = null, isDemo = 0, createdAt = null }) {
  if (messageId && db.prepare('SELECT 1 FROM messages WHERE gmail_message_id = ?').get(messageId)) return null;
  const customerId = upsertCustomer(from);
  let ticket = threadId ? db.prepare('SELECT * FROM tickets WHERE gmail_thread_id = ?').get(threadId)
    : chatToken ? db.prepare('SELECT * FROM tickets WHERE chat_token = ?').get(chatToken) : null;
  if (!ticket) {
    const id = Number(db.prepare(`INSERT INTO tickets (subject, channel, customer_id, gmail_thread_id, chat_token, is_demo, created_at, last_activity_at)
      VALUES (?, ?, ?, ?, ?, ?, COALESCE(?, datetime('now')), COALESCE(?, datetime('now')))`)
      .run(subject || '(no subject)', channel, customerId, threadId, chatToken || (channel === 'chat' ? crypto.randomUUID() : null), isDemo, createdAt, createdAt).lastInsertRowid);
    ticket = db.prepare('SELECT * FROM tickets WHERE id = ?').get(id);
    logActivity(id, `Ticket created from ${channel}`);
  } else {
    if (['closed', 'pending', 'snoozed'].includes(ticket.status)) db.prepare("UPDATE tickets SET status = 'open' WHERE id = ?").run(ticket.id);
    db.prepare('UPDATE tickets SET unread = 1 WHERE id = ?').run(ticket.id);
  }
  db.prepare("INSERT INTO messages (ticket_id, direction, author, body, sent_by, gmail_message_id, rfc_message_id, created_at) VALUES (?, 'in', ?, ?, 'customer', ?, ?, COALESCE(?, datetime('now')))")
    .run(ticket.id, from?.name ? `${from.name} <${from.email}>` : from?.email, body, messageId, rfcId, createdAt);
  touch(ticket.id);
  return ticket.id;
}

async function loadOrder(ticket, text) {
  if (!shopify.shopifyConfigured()) return null;
  try {
    if (ticket.order_id && ticket.order_link === 'confirmed') return await shopify.getOrder(ticket.order_id);
    const cust = db.prepare('SELECT email FROM customers WHERE id = ?').get(ticket.customer_id);
    const { order, confidence } = await shopify.matchOrder(cust?.email, text);
    if (order) db.prepare("UPDATE tickets SET order_id = ?, order_name = ?, order_confidence = ?, order_link = COALESCE(order_link, 'suggested') WHERE id = ?")
      .run(order.id, order.name, confidence, ticket.id);
    return order;
  } catch (e) { logActivity(ticket.id, `Order lookup failed: ${e.message}`); return null; }
}

// Run the AI over a ticket and route its reply and actions.
export async function processTicket(id, { force = false } = {}) {
  const s = getSettings();
  let ticket = db.prepare('SELECT * FROM tickets WHERE id = ?').get(id);
  const messages = db.prepare('SELECT * FROM messages WHERE ticket_id = ? ORDER BY id').all(id);
  if (!force && messages.at(-1)?.direction !== 'in') return ticketDetail(id); // nothing new from the customer
  const text = messages.filter(m => m.direction === 'in').map(m => m.body).join('\n');
  const order = await loadOrder(ticket, `${ticket.subject}\n${text}`);
  const articles = searchKnowledge(`${ticket.subject} ${text}`);
  const a = await analyzeTicket({ ticket, messages, order, articles, settings: s });
  db.prepare('UPDATE tickets SET category = ?, sentiment = ?, language = ?, summary = ? WHERE id = ?').run(a.category, a.sentiment, a.language, a.summary, id);
  logActivity(id, `${a.mock ? 'Rules' : 'AI'} triage: ${a.category.replaceAll('_', ' ')}, ${a.sentiment}, confidence ${Math.round(a.confidence * 100)}%`);
  runAutomations(id);
  ticket = db.prepare('SELECT * FROM tickets WHERE id = ?').get(id);
  if (ticket.status === 'spam' || ticket.status === 'closed') return ticketDetail(id);

  // Older drafts for this ticket are superseded by the new one.
  db.prepare("UPDATE review_items SET status = 'superseded' WHERE ticket_id = ? AND kind = 'reply' AND status = 'pending'").run(id);
  const canAuto = !a.needs_human && a.proposed_actions.length === 0 && a.confidence >= s.auto_answer_min_confidence &&
    ((ticket.channel === 'chat' && s.auto_answer_chat) || s.auto_send_replies);
  const replyId = Number(db.prepare("INSERT INTO review_items (ticket_id, kind, payload, reason) VALUES (?, 'reply', ?, ?)")
    .run(id, JSON.stringify({ body: a.reply, sent_by: 'ai', confidence: a.confidence, mock: Boolean(a.mock) }), a.needs_human ? 'Needs a person' : 'Draft ready').lastInsertRowid);
  if (canAuto) {
    await sendOutbound(ticket, a.reply, 'ai');
    db.prepare("UPDATE review_items SET status = 'executed', decided_by = ?, decided_at = datetime('now') WHERE id = ?").run(AUTO, replyId);
    logActivity(id, `${AUTO} sent the reply`);
  }
  for (const act of a.proposed_actions) await decide(ticket, act, order);
  if (a.needs_human || a.sentiment === 'angry') db.prepare("INSERT INTO review_items (ticket_id, kind, payload, reason) VALUES (?, 'notice', ?, ?)")
    .run(id, JSON.stringify({ text: a.sentiment === 'angry' ? 'Upset customer: worth a personal reply' : 'AI is unsure: please check' }), a.summary);
  db.prepare("UPDATE tickets SET status = 'open' WHERE id = ? AND status = 'new'").run(id);
  refreshSignal(id);
  return ticketDetail(id);
}

// ---- Automations: if every condition matches, run the actions ----
const fieldOf = (t, f) => f === 'subject' ? t.subject : f === 'tag' ? parseJSON(t.tags, []).join(' ') : t[f];
export function runAutomations(id) {
  const t = db.prepare('SELECT * FROM tickets WHERE id = ?').get(id);
  for (const rule of db.prepare('SELECT * FROM automations WHERE enabled = 1').all()) {
    const conds = parseJSON(rule.conditions, []);
    const ok = conds.every(c => {
      const v = String(fieldOf(t, c.field) ?? '').toLowerCase(), want = String(c.value).toLowerCase();
      return c.op === 'contains' ? v.includes(want) : c.op === 'not' ? v !== want : v === want;
    });
    if (!ok) continue;
    for (const act of parseJSON(rule.actions, [])) {
      if (act.type === 'add_tag') { const tags = new Set(parseJSON(t.tags, [])); tags.add(act.value); db.prepare('UPDATE tickets SET tags = ? WHERE id = ?').run(JSON.stringify([...tags]), id); t.tags = JSON.stringify([...tags]); }
      if (act.type === 'assign') db.prepare('UPDATE tickets SET assignee = ? WHERE id = ?').run(act.value, id);
      if (act.type === 'set_status') db.prepare('UPDATE tickets SET status = ? WHERE id = ?').run(act.value, id);
    }
    logActivity(id, `Automation "${rule.name}" ran`);
  }
}

// Dry run: which rules would match a ticket, without changing it.
export function simulateAutomations(id) {
  const t = db.prepare('SELECT * FROM tickets WHERE id = ?').get(id);
  return db.prepare('SELECT * FROM automations WHERE enabled = 1').all().filter(rule => parseJSON(rule.conditions, []).every(c => {
    const v = String(fieldOf(t, c.field) ?? '').toLowerCase(), want = String(c.value).toLowerCase();
    return c.op === 'contains' ? v.includes(want) : c.op === 'not' ? v !== want : v === want;
  })).map(r => r.name);
}

// ---- Demo conversations (like Aigento's), removable from the inbox ----
export function seedDemos() {
  if (db.prepare('SELECT COUNT(*) n FROM tickets WHERE is_demo = 1').get().n) return;
  const mk = (from, subject, body, mins, extra) => {
    const at = new Date(Date.now() - mins * 60000).toISOString().replace('T', ' ').slice(0, 19);
    const id = ingest({ channel: extra.channel || 'email', from, subject, body, isDemo: 1, createdAt: at });
    db.prepare('UPDATE tickets SET category = ?, summary = ?, status = ?, unread = 0 WHERE id = ?').run(extra.category, extra.summary, extra.status, id);
    if (extra.reply) db.prepare("INSERT INTO messages (ticket_id, direction, author, body, sent_by, created_at) VALUES (?, 'out', 'Blomar Support', ?, ?, ?)").run(id, extra.reply, extra.by || 'ai', at);
    for (const it of extra.items || []) db.prepare('INSERT INTO review_items (ticket_id, kind, payload, status, decided_by, reason) VALUES (?, ?, ?, ?, ?, ?)')
      .run(id, it.kind, JSON.stringify(it.payload), it.status, it.by || null, it.reason || null);
    refreshSignal(id);
  };
  mk({ name: 'Jonas Meyer', email: 'jonas@example.com' }, 'The lamp arrived with a cracked shade', 'Hi, my order arrived today but the lamp shade is cracked. Can you send a new one? Order #1001.', 5,
    { category: 'damaged_item', status: 'open', summary: 'AI wants to send a replacement and waits for your approval.',
      items: [{ kind: 'action', status: 'pending', reason: 'Item arrived damaged; photo attached', payload: { type: 'send_replacement', label: 'Send a free replacement order', order_name: '#1001' } },
        { kind: 'reply', status: 'pending', payload: { body: 'Hi Jonas,\n\nSorry the shade arrived cracked. I\'ve asked for a replacement to be sent today, and you\'ll get tracking by email.\n\nBest,\nBlomar Support', sent_by: 'ai', confidence: 0.9 } }] });
  mk({ name: 'Emma Larsen', email: 'emma@example.com' }, "My parcel hasn't arrived. Can I get the shipping refunded?", "It's been 3 weeks. Can I at least get the shipping back?", 28,
    { category: 'where_is_my_order', status: 'closed', summary: "I've refunded the €4.90 shipping. As an apology, here is 10% off…", reply: "Hi Emma,\n\nI've refunded the €4.90 shipping. As an apology, here is 10% off your next order: SORRY10.\n\nBest,\nBlomar Support",
      items: [{ kind: 'action', status: 'executed', by: 'You', payload: { type: 'partial_refund', amount: 4.9, label: 'Refund 4.90 on the order' } }] });
  mk({ name: 'Mia Novak', email: 'mia@example.com' }, 'Wrong house number on my order, can you fix it?', 'I typed 74 instead of 47 Maple Road. Can you fix it before it ships?', 43,
    { category: 'address_change', status: 'closed', summary: 'Done. Your order now goes to 47 Maple Road…', reply: 'Hi Mia,\n\nDone. Your order now goes to 47 Maple Road.\n\nBest,\nBlomar Support',
      items: [{ kind: 'action', status: 'executed', by: AUTO, payload: { type: 'update_address', label: 'Change shipping address to 47 Maple Road' } }] });
  mk({ name: 'Sophie Keller', email: 'sophie@example.com' }, 'Do you deliver to Switzerland?', 'Do you deliver to Switzerland and how much is it?', 60,
    { channel: 'chat', category: 'shipping_question', status: 'closed', summary: 'Yes, we deliver to Switzerland. Shipping costs €9.90…', reply: 'Yes, we deliver to Switzerland. Shipping costs €9.90 and takes 5–8 business days.',
      items: [{ kind: 'reply', status: 'executed', by: AUTO, payload: { body: 'Yes, we deliver to Switzerland.', sent_by: 'ai' } }] });
}
export function removeDemos() { db.prepare('DELETE FROM tickets WHERE is_demo = 1').run(); }
