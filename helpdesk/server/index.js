// Blomar Desk server: REST API, auth, Gmail polling, storefront chat widget, and the web app.
import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { db, getSettings, setSetting, DEFAULT_SETTINGS, parseJSON, logActivity } from './db.js';
import * as shopify from './shopify.js';
import * as gmail from './gmail.js';
import { aiEnabled, MODEL } from './ai.js';
import { knowledgeGaps } from './kb.js';
import { approveItem, rejectItem, sendOutbound, describeAction } from './actions.js';
import { ingest, processTicket, ticketDetail, seedDemos, removeDemos, simulateAutomations } from './tickets.js';

const here = path.dirname(fileURLToPath(import.meta.url));
process.env.APP_URL ||= process.env.RENDER_EXTERNAL_URL || '';
const HOSTED = Boolean(process.env.RENDER || process.env.NODE_ENV === 'production');
if (HOSTED && !process.env.ADMIN_PASSWORD && process.env.NODE_ENV !== 'test') {
  console.error('ADMIN_PASSWORD is not set. Refusing to start online without a password.');
  process.exit(1);
}
const app = express();
app.use(express.json({ limit: '1mb' }));

// ---------- Auth: one admin password (ADMIN_PASSWORD). Open when unset, for local use only. ----------
const SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const sign = v => `${v}.${crypto.createHmac('sha256', SECRET).update(v).digest('hex')}`;
const cookieOf = req => Object.fromEntries((req.headers.cookie || '').split(';').map(c => c.trim().split('=')).filter(p => p[0]));
function authed(req) {
  if (!process.env.ADMIN_PASSWORD) return true;
  const c = cookieOf(req).desk_session; if (!c) return false;
  const v = c.slice(0, c.lastIndexOf('.')); return sign(v) === c && Number(v) > Date.now();
}
app.post('/api/login', (req, res) => {
  const h = v => crypto.createHash('sha256').update(String(v)).digest();
  const ok = process.env.ADMIN_PASSWORD && crypto.timingSafeEqual(h(req.body.password || ''), h(process.env.ADMIN_PASSWORD));
  if (!ok) return res.status(401).json({ error: 'Wrong password' });
  const exp = String(Date.now() + 14 * 86400000);
  res.setHeader('Set-Cookie', `desk_session=${sign(exp)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${14 * 86400}${process.env.APP_URL?.startsWith('https') ? '; Secure' : ''}`);
  res.json({ ok: true });
});
app.post('/api/logout', (req, res) => { res.setHeader('Set-Cookie', 'desk_session=; Path=/; Max-Age=0'); res.json({ ok: true }); });
app.get('/api/me', (req, res) => res.json({ authed: authed(req), passwordRequired: Boolean(process.env.ADMIN_PASSWORD), name: 'admin blomar' }));
app.use('/api', (req, res, next) => authed(req) ? next() : res.status(401).json({ error: 'Sign in first' }));

const wrap = fn => (req, res) => Promise.resolve(fn(req, res)).catch(e => { console.error(e); res.status(500).json({ error: e.message }); });
const ME = 'admin blomar';

// ---------- Inbox ----------
const VIEWS = {
  inbox: "t.status IN ('new','open','pending')",
  all: "t.status != 'spam'",
  mine: `t.assignee = '${ME}' AND t.status NOT IN ('closed','spam')`,
  following: 't.followed = 1',
  unassigned: "t.assignee IS NULL AND t.status IN ('new','open','pending')",
  new_open: "t.status IN ('new','open')",
  snoozed: "t.status = 'snoozed'",
  closed: "t.status = 'closed'",
  spam: "t.status = 'spam'",
};
function whereFor(view, custom) {
  const parts = [VIEWS[view] || VIEWS.inbox]; const args = [];
  for (const [k, v] of Object.entries(custom || {})) {
    if (v === '' || v == null) continue;
    if (['status', 'channel', 'category', 'sentiment', 'signal', 'assignee'].includes(k)) { parts.push(`t.${k} = ?`); args.push(v); }
    if (k === 'tag') { parts.push('t.tags LIKE ?'); args.push(`%"${v}"%`); }
  }
  return { sql: parts.join(' AND '), args };
}
app.get('/api/tickets', (req, res) => {
  const { view = 'inbox', q = '', sort = 'last_activity', page = 1, per = 20, viewId } = req.query;
  const saved = viewId ? db.prepare('SELECT * FROM views WHERE id = ?').get(viewId) : null;
  const custom = saved ? parseJSON(saved.filter, {}) : parseJSON(req.query.filter || '{}', {});
  const w = whereFor(saved ? (custom.base || 'all') : view, custom);
  let sql = `FROM tickets t LEFT JOIN customers c ON c.id = t.customer_id WHERE ${w.sql}`;
  const args = [...w.args];
  if (q) { sql += ' AND (t.subject LIKE ? OR t.summary LIKE ? OR c.email LIKE ? OR c.name LIKE ? OR t.order_name LIKE ? OR EXISTS (SELECT 1 FROM messages m WHERE m.ticket_id = t.id AND m.body LIKE ?))'; for (let i = 0; i < 6; i++) args.push(`%${q}%`); }
  const order = { last_activity: 't.last_activity_at DESC', oldest: 't.last_activity_at ASC', created: 't.created_at DESC' }[sort] || 't.last_activity_at DESC';
  const total = db.prepare(`SELECT COUNT(*) n ${sql}`).get(...args).n;
  const rows = db.prepare(`SELECT t.*, c.email customer_email, c.name customer_name ${sql} ORDER BY ${order} LIMIT ? OFFSET ?`).all(...args, Number(per), (Number(page) - 1) * Number(per));
  res.json({ total, rows: rows.map(r => ({ ...r, tags: parseJSON(r.tags, []) })) });
});
app.get('/api/counts', (req, res) => {
  const n = sql => db.prepare(`SELECT COUNT(*) n FROM tickets t WHERE ${sql}`).get().n;
  res.json({
    inbox: n("t.status IN ('new','open')"), all: n(VIEWS.all), mine: n(VIEWS.mine), following: n(VIEWS.following), unassigned: n(VIEWS.unassigned),
    new_open: n(VIEWS.new_open), snoozed: n(VIEWS.snoozed), closed: n(VIEWS.closed), spam: n(VIEWS.spam),
    review: db.prepare("SELECT COUNT(*) n FROM review_items WHERE status = 'pending'").get().n,
    demos: n('t.is_demo = 1'),
  });
});
app.post('/api/tickets', wrap(async (req, res) => {
  const { email, name, subject, body, channel = 'email' } = req.body;
  if (!email || !body) return res.status(400).json({ error: 'Customer email and message are required' });
  const id = ingest({ channel, from: { email, name }, subject, body });
  res.json(await processTicket(id));
}));
app.get('/api/tickets/:id', wrap(async (req, res) => {
  const t = ticketDetail(req.params.id); if (!t) return res.status(404).json({ error: 'Not found' });
  if (t.unread) db.prepare('UPDATE tickets SET unread = 0 WHERE id = ?').run(t.id);
  if (t.order_id && shopify.shopifyConfigured() && !t.is_demo) t.order = await shopify.getOrder(t.order_id).catch(e => ({ error: e.message }));
  if (t.customer_email && shopify.shopifyConfigured() && !t.is_demo) t.other_orders = await shopify.ordersForEmail(t.customer_email).catch(() => []);
  t.automations_match = simulateAutomations(t.id);
  res.json(t);
}));
app.post('/api/tickets/:id/process', wrap(async (req, res) => res.json(await processTicket(Number(req.params.id), { force: true }))));
app.post('/api/tickets/:id/reply', wrap(async (req, res) => {
  const t = db.prepare('SELECT * FROM tickets WHERE id = ?').get(req.params.id);
  if (!req.body.body?.trim()) return res.status(400).json({ error: 'Write a reply first' });
  const r = await sendOutbound(t, req.body.body, 'human');
  db.prepare("UPDATE review_items SET status = 'superseded' WHERE ticket_id = ? AND kind = 'reply' AND status = 'pending'").run(t.id);
  if (req.body.close) db.prepare("UPDATE tickets SET status = 'closed' WHERE id = ?").run(t.id);
  logActivity(t.id, `${ME} replied${r.sandbox ? ' (sandbox: email not sent)' : ''}`);
  res.json({ ...r, ticket: ticketDetail(t.id) });
}));
app.post('/api/tickets/:id/note', (req, res) => {
  db.prepare("INSERT INTO messages (ticket_id, direction, author, body, sent_by) VALUES (?, 'note', ?, ?, 'human')").run(req.params.id, ME, req.body.body);
  res.json(ticketDetail(req.params.id));
});
const PATCHABLE = ['status', 'assignee', 'snoozed_until', 'unread', 'followed', 'subject'];
function patchTicket(id, body) {
  for (const k of PATCHABLE) if (k in body) db.prepare(`UPDATE tickets SET ${k} = ? WHERE id = ?`).run(body[k], id);
  if ('tags' in body) db.prepare('UPDATE tickets SET tags = ? WHERE id = ?').run(JSON.stringify(body.tags), id);
  if (body.status) logActivity(id, `${ME} set status to ${body.status}`);
}
app.patch('/api/tickets/:id', (req, res) => { patchTicket(req.params.id, req.body); res.json(ticketDetail(req.params.id)); });
app.post('/api/tickets/bulk', (req, res) => { for (const id of req.body.ids || []) patchTicket(id, req.body.patch || {}); res.json({ ok: true }); });
app.post('/api/tickets/:id/order', wrap(async (req, res) => {
  const o = await shopify.orderByName(req.body.order_name);
  if (!o) return res.status(404).json({ error: 'No order with that number' });
  db.prepare("UPDATE tickets SET order_id = ?, order_name = ?, order_link = 'confirmed', order_confidence = 1 WHERE id = ?").run(o.id, o.name, req.params.id);
  logActivity(req.params.id, `${ME} linked order ${o.name}`);
  res.json(ticketDetail(req.params.id));
}));
// A person starts an action from the ticket: it is recorded and run straight away (sandbox still applies).
app.post('/api/tickets/:id/actions', wrap(async (req, res) => {
  const t = db.prepare('SELECT * FROM tickets WHERE id = ?').get(req.params.id);
  if (!t.order_id) return res.status(400).json({ error: 'Link an order first' });
  const action = { ...req.body, reason: req.body.reason || 'Started by a person' };
  const id = Number(db.prepare("INSERT INTO review_items (ticket_id, kind, payload, reason) VALUES (?, 'action', ?, ?)")
    .run(t.id, JSON.stringify({ ...action, order_id: t.order_id, order_name: t.order_name, label: describeAction(action) }), action.reason).lastInsertRowid);
  const r = await approveItem(id, ME);
  res.json({ ...r, ticket: ticketDetail(t.id) });
}));

// ---------- Review Queue ----------
app.get('/api/review', (req, res) => {
  const { kind = 'reply', q = '' } = req.query;
  const rows = db.prepare(`SELECT r.*, t.subject, t.channel, c.name customer_name, c.email customer_email FROM review_items r JOIN tickets t ON t.id = r.ticket_id
    LEFT JOIN customers c ON c.id = t.customer_id WHERE r.status = 'pending' AND r.kind = ? AND (t.subject LIKE ? OR r.payload LIKE ?) ORDER BY r.id DESC`).all(kind, `%${q}%`, `%${q}%`);
  const counts = Object.fromEntries(db.prepare("SELECT kind, COUNT(*) n FROM review_items WHERE status = 'pending' GROUP BY kind").all().map(r => [r.kind, r.n]));
  res.json({ counts, rows: rows.map(r => ({ ...r, payload: parseJSON(r.payload, {}) })) });
});
app.post('/api/review/:id/approve', wrap(async (req, res) => res.json(await approveItem(Number(req.params.id), ME, req.body.edited))));
app.post('/api/review/:id/reject', (req, res) => { rejectItem(Number(req.params.id), ME); res.json({ ok: true }); });

// ---------- Customers ----------
app.get('/api/customers', (req, res) => {
  const q = `%${req.query.q || ''}%`;
  res.json(db.prepare(`SELECT c.*, COUNT(t.id) tickets, MAX(t.last_activity_at) last_activity FROM customers c LEFT JOIN tickets t ON t.customer_id = c.id
    WHERE c.email LIKE ? OR c.name LIKE ? GROUP BY c.id ORDER BY last_activity DESC LIMIT 200`).all(q, q));
});
app.get('/api/customers/:id', wrap(async (req, res) => {
  const c = db.prepare('SELECT * FROM customers WHERE id = ?').get(req.params.id);
  if (!c) return res.status(404).json({ error: 'Not found' });
  c.tickets = db.prepare('SELECT id, subject, status, last_activity_at FROM tickets WHERE customer_id = ? ORDER BY last_activity_at DESC').all(c.id);
  if (shopify.shopifyConfigured()) c.orders = await shopify.ordersForEmail(c.email, 10).catch(() => []);
  res.json(c);
}));

// ---------- Knowledge ----------
app.get('/api/knowledge', (req, res) => res.json(db.prepare('SELECT * FROM knowledge ORDER BY updated_at DESC').all().map(a => ({ ...a, tags: parseJSON(a.tags, []) }))));
app.get('/api/knowledge/gaps', (req, res) => res.json(knowledgeGaps()));
app.post('/api/knowledge', (req, res) => {
  const { title, body, tags = [] } = req.body;
  if (!title || !body) return res.status(400).json({ error: 'Title and text are required' });
  res.json({ id: Number(db.prepare('INSERT INTO knowledge (title, body, tags) VALUES (?, ?, ?)').run(title, body, JSON.stringify(tags)).lastInsertRowid) });
});
app.put('/api/knowledge/:id', (req, res) => {
  const { title, body, tags = [] } = req.body;
  db.prepare("UPDATE knowledge SET title = ?, body = ?, tags = ?, updated_at = datetime('now') WHERE id = ?").run(title, body, JSON.stringify(tags), req.params.id);
  res.json({ ok: true });
});
app.delete('/api/knowledge/:id', (req, res) => { db.prepare('DELETE FROM knowledge WHERE id = ?').run(req.params.id); res.json({ ok: true }); });
app.post('/api/knowledge/import-policies', wrap(async (req, res) => {
  const pol = await shopify.shopPolicies();
  let n = 0;
  for (const p of pol) {
    const body = (p.body || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+\n/g, '\n').replace(/[ \t]+/g, ' ').trim();
    if (!body) continue;
    db.prepare("DELETE FROM knowledge WHERE source = ?").run(`shopify:${p.type}`);
    db.prepare("INSERT INTO knowledge (title, body, tags, source) VALUES (?, ?, ?, ?)").run(p.title, body, JSON.stringify(['policy', p.type.toLowerCase()]), `shopify:${p.type}`);
    n++;
  }
  res.json({ imported: n });
}));

// ---------- Views, automations, team, settings ----------
app.get('/api/views', (req, res) => res.json(db.prepare('SELECT * FROM views ORDER BY name').all().map(v => ({ ...v, filter: parseJSON(v.filter, {}) }))));
app.post('/api/views', (req, res) => res.json({ id: Number(db.prepare('INSERT INTO views (name, filter, private) VALUES (?, ?, ?)').run(req.body.name, JSON.stringify(req.body.filter || {}), req.body.private ? 1 : 0).lastInsertRowid) }));
app.delete('/api/views/:id', (req, res) => { db.prepare('DELETE FROM views WHERE id = ?').run(req.params.id); res.json({ ok: true }); });

app.get('/api/automations', (req, res) => res.json(db.prepare('SELECT * FROM automations').all().map(a => ({ ...a, conditions: parseJSON(a.conditions, []), actions: parseJSON(a.actions, []) }))));
app.post('/api/automations', (req, res) => res.json({ id: Number(db.prepare('INSERT INTO automations (name, conditions, actions, enabled) VALUES (?, ?, ?, 1)').run(req.body.name, JSON.stringify(req.body.conditions || []), JSON.stringify(req.body.actions || [])).lastInsertRowid) }));
app.put('/api/automations/:id', (req, res) => { db.prepare('UPDATE automations SET name = ?, conditions = ?, actions = ?, enabled = ? WHERE id = ?').run(req.body.name, JSON.stringify(req.body.conditions), JSON.stringify(req.body.actions), req.body.enabled ? 1 : 0, req.params.id); res.json({ ok: true }); });
app.delete('/api/automations/:id', (req, res) => { db.prepare('DELETE FROM automations WHERE id = ?').run(req.params.id); res.json({ ok: true }); });

app.get('/api/team', (req, res) => res.json(db.prepare('SELECT * FROM team ORDER BY id').all()));
app.post('/api/team', (req, res) => {
  db.prepare('INSERT OR IGNORE INTO team (name, email, role) VALUES (?, ?, ?)').run(req.body.name, req.body.email, req.body.role || 'agent');
  const s = getSettings(); setSetting('setup', { ...s.setup, team: true }); res.json({ ok: true });
});

function integrationStatus() {
  const s = getSettings();
  return {
    shopify: { configured: shopify.shopifyConfigured(), store: process.env.SHOPIFY_STORE_DOMAIN || null },
    gmail: { configured: gmail.gmailConfigured(), connected: gmail.gmailConnected(), address: s.gmail?.address || null, last_sync: s.gmail?.last_sync || null },
    ai: { enabled: aiEnabled(), model: MODEL },
    password: Boolean(process.env.ADMIN_PASSWORD),
  };
}
app.get('/api/settings', (req, res) => { const s = getSettings(); delete s.gmail; res.json({ settings: s, integrations: integrationStatus() }); });
app.put('/api/settings', (req, res) => {
  for (const k of Object.keys(DEFAULT_SETTINGS)) if (k in req.body) setSetting(k, req.body[k]);
  res.json({ ok: true });
});
app.post('/api/integrations/shopify/test', wrap(async (req, res) => { const d = await shopify.gql('{ shop { name myshopifyDomain } }'); res.json(d.shop); }));
app.get('/api/integrations/gmail/connect', (req, res) => {
  if (!gmail.gmailConfigured()) return res.status(400).json({ error: 'Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET first' });
  res.json({ url: gmail.authUrl() });
});
app.post('/api/integrations/gmail/disconnect', (req, res) => { gmail.disconnect(); res.json({ ok: true }); });
app.post('/api/integrations/gmail/sync', wrap(async (req, res) => res.json(await syncGmail())));
app.get('/oauth/gmail/callback', wrap(async (req, res) => {
  if (!authed(req)) return res.status(401).send('Sign in to Blomar Desk first');
  const email = await gmail.finishAuth(req.query.code);
  const s = getSettings(); setSetting('setup', { ...s.setup, channels: true });
  res.redirect(`/settings?connected=${encodeURIComponent(email)}`);
}));

app.delete('/api/demos', (req, res) => { removeDemos(); res.json({ ok: true }); });
// "Run a simulation": a realistic fake ticket through the full pipeline (sandbox protects real data).
app.post('/api/simulate', wrap(async (req, res) => {
  const samples = [
    ['Where is my order?', "Hi, I ordered last week and haven't received anything yet. Can you check where it is?"],
    ['Can I return this?', "The collar doesn't fit my dog. How do I return it and get a refund?"],
    ['Cancel my order please', 'I ordered by mistake, please cancel my order before it ships.'],
  ];
  const [subject, body] = samples[Math.floor(Math.random() * samples.length)];
  const id = ingest({ channel: 'email', from: { name: 'Test Customer', email: req.body.email || 'test.customer@example.com' }, subject, body });
  const s = getSettings(); setSetting('setup', { ...s.setup, test: true });
  res.json(await processTicket(id));
}));
app.get('/api/export', (req, res) => {
  const out = {}; for (const t of ['customers', 'tickets', 'messages', 'review_items', 'knowledge', 'views', 'automations', 'team', 'activity']) out[t] = db.prepare(`SELECT * FROM ${t}`).all();
  res.setHeader('Content-Disposition', 'attachment; filename="blomar-desk-export.json"'); res.json(out);
});

// ---------- Gmail polling ----------
let syncing = false;
export async function syncGmail() {
  if (!gmail.gmailConnected() || syncing) return { imported: 0 };
  syncing = true;
  try {
    const mails = await gmail.fetchNew();
    const touched = new Set();
    for (const m of mails) { const id = ingest({ channel: 'email', from: m.from, subject: m.subject, body: m.body, threadId: m.threadId, messageId: m.messageId, rfcId: m.rfcId }); if (id) touched.add(id); }
    for (const id of touched) await processTicket(id).catch(e => logActivity(id, `AI failed: ${e.message}`));
    return { imported: touched.size };
  } finally { syncing = false; }
}

// ---------- Storefront chat widget (public) ----------
const chat = express.Router();
chat.use((req, res, next) => { res.setHeader('Access-Control-Allow-Origin', '*'); res.setHeader('Access-Control-Allow-Headers', 'Content-Type'); if (req.method === 'OPTIONS') return res.sendStatus(204); next(); });
const chatView = token => {
  const t = db.prepare('SELECT * FROM tickets WHERE chat_token = ?').get(token); if (!t) return null;
  return { token, status: t.status, messages: db.prepare("SELECT direction, body, created_at FROM messages WHERE ticket_id = ? AND direction != 'note' ORDER BY id").all(t.id) };
};
chat.post('/start', wrap(async (req, res) => {
  const { name, email, message } = req.body || {};
  if (!email || !message) return res.status(400).json({ error: 'Email and message are required' });
  const token = crypto.randomUUID();
  const id = ingest({ channel: 'chat', from: { name, email }, subject: message.slice(0, 80), body: message, chatToken: token });
  processTicket(id).catch(e => logActivity(id, `AI failed: ${e.message}`));
  res.json(chatView(token));
}));
chat.post('/:token', wrap(async (req, res) => {
  const v = chatView(req.params.token); if (!v) return res.status(404).json({ error: 'Chat not found' });
  const t = db.prepare('SELECT * FROM tickets WHERE chat_token = ?').get(req.params.token);
  const cust = db.prepare('SELECT * FROM customers WHERE id = ?').get(t.customer_id);
  const id = ingest({ channel: 'chat', from: { email: cust.email, name: cust.name }, body: req.body.message, chatToken: req.params.token });
  processTicket(id).catch(e => logActivity(id, `AI failed: ${e.message}`));
  res.json(chatView(req.params.token));
}));
chat.get('/:token', (req, res) => { const v = chatView(req.params.token); v ? res.json(v) : res.status(404).json({ error: 'Chat not found' }); });
app.use('/chat', chat);
app.get('/widget.js', (req, res) => { res.type('application/javascript'); res.send(fs.readFileSync(path.join(here, 'widget.js'), 'utf8').replace('__DESK_URL__', process.env.APP_URL || `http://localhost:${PORT}`)); });

// ---------- Web app ----------
const dist = path.join(here, '..', 'dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get(/^\/(?!api|chat|oauth).*/, (req, res) => res.sendFile(path.join(dist, 'index.html')));
}

const PORT = Number(process.env.PORT || 3000);
if (process.env.NODE_ENV !== 'test') {
  if (process.env.DEMO !== '0') seedDemos();
  app.listen(PORT, () => {
    console.log(`Blomar Desk on http://localhost:${PORT}${process.env.ADMIN_PASSWORD ? '' : '  (no ADMIN_PASSWORD set: open to anyone who can reach it)'}`);
  });
  setInterval(() => syncGmail().catch(e => console.error('Gmail sync:', e.message)), 2 * 60 * 1000);
}
export default app;
