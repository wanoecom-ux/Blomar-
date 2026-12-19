// SQLite storage (Node's built-in node:sqlite, so there is nothing native to compile).
import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';

const file = process.env.DB_FILE || path.resolve('data/desk.db');
if (file !== ':memory:') fs.mkdirSync(path.dirname(file), { recursive: true });
export const db = new DatabaseSync(file);
db.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');

db.exec(`
CREATE TABLE IF NOT EXISTS customers (
  id INTEGER PRIMARY KEY, email TEXT UNIQUE, name TEXT, phone TEXT,
  shopify_customer_id TEXT, created_at TEXT DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS tickets (
  id INTEGER PRIMARY KEY, subject TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'new',
  channel TEXT NOT NULL DEFAULT 'email', customer_id INTEGER REFERENCES customers(id),
  assignee TEXT, category TEXT, sentiment TEXT, language TEXT, signal TEXT, summary TEXT,
  tags TEXT DEFAULT '[]', is_demo INTEGER DEFAULT 0, gmail_thread_id TEXT UNIQUE, chat_token TEXT UNIQUE,
  order_id TEXT, order_name TEXT, order_link TEXT, order_confidence REAL, snoozed_until TEXT,
  unread INTEGER DEFAULT 1, followed INTEGER DEFAULT 0, created_at TEXT DEFAULT (datetime('now')), last_activity_at TEXT DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY, ticket_id INTEGER NOT NULL REFERENCES tickets(id) ON DELETE CASCADE,
  direction TEXT NOT NULL, author TEXT, body TEXT NOT NULL, sent_by TEXT,
  gmail_message_id TEXT UNIQUE, rfc_message_id TEXT, created_at TEXT DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS review_items (
  id INTEGER PRIMARY KEY, ticket_id INTEGER NOT NULL REFERENCES tickets(id) ON DELETE CASCADE,
  kind TEXT NOT NULL, payload TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending', reason TEXT,
  result TEXT, decided_by TEXT, created_at TEXT DEFAULT (datetime('now')), decided_at TEXT
);
CREATE TABLE IF NOT EXISTS knowledge (
  id INTEGER PRIMARY KEY, title TEXT NOT NULL, body TEXT NOT NULL, tags TEXT DEFAULT '[]',
  source TEXT DEFAULT 'manual', created_at TEXT DEFAULT (datetime('now')), updated_at TEXT DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS views (
  id INTEGER PRIMARY KEY, name TEXT NOT NULL, filter TEXT NOT NULL, private INTEGER DEFAULT 1
);
CREATE TABLE IF NOT EXISTS automations (
  id INTEGER PRIMARY KEY, name TEXT NOT NULL, conditions TEXT NOT NULL, actions TEXT NOT NULL, enabled INTEGER DEFAULT 1
);
CREATE TABLE IF NOT EXISTS activity (
  id INTEGER PRIMARY KEY, ticket_id INTEGER REFERENCES tickets(id) ON DELETE CASCADE, text TEXT NOT NULL,
  created_at TEXT DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS team (id INTEGER PRIMARY KEY, name TEXT, email TEXT UNIQUE, role TEXT DEFAULT 'agent', invited_at TEXT DEFAULT (datetime('now')));
`);

export const DEFAULT_SETTINGS = {
  workspace_name: 'Blomar',
  // Sandbox blocks every outbound email and every Shopify write until you turn it off.
  sandbox: true,
  auto_send_replies: false,          // AI replies go to the Review Queue unless this is on
  auto_answer_chat: true,            // simple chat questions answered straight away
  auto_answer_min_confidence: 0.85,
  spend_cap_per_ticket: 50,          // max money one ticket's actions may move without a person
  undo_seconds: 10,                  // outbound email delay window
  actions: {                         // 'auto' runs without a person, 'approve' waits in the Review Queue
    refund: 'approve', partial_refund: 'approve', cancel_order: 'approve', update_address: 'approve',
    create_discount: 'approve', send_replacement: 'approve', add_note: 'auto', add_tag: 'auto',
  },
  setup: { history: false, channels: false, team: false, test: false },
  signature: 'Blomar Support',
};

export function getSettings() {
  const out = structuredClone(DEFAULT_SETTINGS);
  for (const r of db.prepare('SELECT key, value FROM settings').all()) out[r.key] = JSON.parse(r.value);
  return out;
}
export function setSetting(key, value) {
  db.prepare('INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value').run(key, JSON.stringify(value));
}

export const now = () => new Date().toISOString().replace('T', ' ').slice(0, 19);
export const parseJSON = (s, d) => { try { return JSON.parse(s); } catch { return d; } };

export function logActivity(ticketId, text) {
  db.prepare('INSERT INTO activity (ticket_id, text) VALUES (?, ?)').run(ticketId, text);
}

export function upsertCustomer({ email, name }) {
  if (!email) return null;
  const e = email.trim().toLowerCase();
  const found = db.prepare('SELECT * FROM customers WHERE email = ?').get(e);
  if (found) { if (name && !found.name) db.prepare('UPDATE customers SET name = ? WHERE id = ?').run(name, found.id); return found.id; }
  return Number(db.prepare('INSERT INTO customers (email, name) VALUES (?, ?)').run(e, name || null).lastInsertRowid);
}

export function touch(ticketId) {
  db.prepare("UPDATE tickets SET last_activity_at = datetime('now') WHERE id = ?").run(ticketId);
}
