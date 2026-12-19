// Approval policy and execution. Every AI proposal goes through decide(): it either runs now
// (policy 'auto', within the spend cap, sandbox off) or becomes a Review Queue item for a person.
import { db, getSettings, logActivity, parseJSON, touch } from './db.js';
import * as shopify from './shopify.js';
import * as gmail from './gmail.js';

const MONEY = new Set(['refund', 'partial_refund']);

export function spentOnTicket(ticketId) {
  return db.prepare("SELECT payload FROM review_items WHERE ticket_id = ? AND kind = 'action' AND status = 'executed'").all(ticketId)
    .reduce((s, r) => s + (Number(parseJSON(r.payload, {}).amount) || 0), 0);
}

export function describeAction(a) {
  switch (a.type) {
    case 'refund': case 'partial_refund': return `Refund ${a.amount} on the order`;
    case 'cancel_order': return 'Cancel the order (refund to original payment, restock)';
    case 'update_address': return `Change shipping address to ${[a.address?.address1, a.address?.city, a.address?.zip].filter(Boolean).join(', ')}`;
    case 'create_discount': return `Create a ${a.discount_percent}% one-time discount code`;
    case 'send_replacement': return 'Send a free replacement order';
    case 'add_note': return `Add order note: ${a.text}`;
    case 'add_tag': return `Tag the order: ${a.text}`;
    default: return a.type;
  }
}

// Returns 'executed' | 'queued'
export async function decide(ticket, action, order) {
  const s = getSettings();
  const policy = s.actions[action.type] || 'approve';
  const overCap = MONEY.has(action.type) && spentOnTicket(ticket.id) + (Number(action.amount) || 0) > s.spend_cap_per_ticket;
  const id = Number(db.prepare("INSERT INTO review_items (ticket_id, kind, payload, reason) VALUES (?, 'action', ?, ?)")
    .run(ticket.id, JSON.stringify({ ...action, order_id: order?.id, order_name: order?.name, label: describeAction(action) }), action.reason).lastInsertRowid);
  if (policy === 'auto' && !overCap && !s.sandbox && order) {
    await approveItem(id, AUTO);
    return 'executed';
  }
  return 'queued';
}

export async function runAction(a, orderId) {
  const order = await shopify.getOrder(orderId);
  switch (a.type) {
    case 'refund': return shopify.refund(order, a.amount ?? order.total, a.reason);
    case 'partial_refund': return shopify.refund(order, a.amount, a.reason);
    case 'cancel_order': return shopify.cancelOrder(order);
    case 'update_address': return shopify.updateAddress(order, a.address);
    case 'create_discount': return shopify.createDiscount(a.discount_percent || 10, `Apology ${order.name}`);
    case 'send_replacement': return shopify.sendReplacement(order);
    case 'add_note': return shopify.addNote(order, a.text);
    case 'add_tag': return shopify.addTag(order.id, a.text);
    default: throw new Error(`Unknown action ${a.type}`);
  }
}

// Approve a review item: send the reply or run the action. Sandbox mode records it without sending.
export async function approveItem(itemId, who = 'You', edited) {
  const item = db.prepare('SELECT * FROM review_items WHERE id = ?').get(itemId);
  if (!item || item.status !== 'pending') throw new Error('This item was already handled');
  const payload = { ...parseJSON(item.payload, {}), ...(edited || {}) };
  const ticket = db.prepare('SELECT * FROM tickets WHERE id = ?').get(item.ticket_id);
  const s = getSettings();
  let result = null, status = 'executed';
  try {
    if (item.kind === 'reply') {
      result = await sendOutbound(ticket, payload.body, payload.sent_by || 'ai');
    } else if (item.kind === 'action') {
      if (s.sandbox) result = { sandbox: true };
      else if (!payload.order_id) throw new Error('No order linked to this ticket');
      else result = await runAction(payload, payload.order_id);
      logActivity(ticket.id, `${who} approved: ${payload.label}${s.sandbox ? ' (sandbox: not sent to Shopify)' : ''}`);
    } else status = 'approved';
  } catch (e) { status = 'failed'; result = { error: e.message }; logActivity(ticket.id, `Action failed: ${e.message}`); }
  db.prepare("UPDATE review_items SET status = ?, payload = ?, result = ?, decided_by = ?, decided_at = datetime('now') WHERE id = ?")
    .run(status, JSON.stringify(payload), JSON.stringify(result), who, itemId);
  refreshSignal(ticket.id);
  return { status, result };
}

export function rejectItem(itemId, who = 'You') {
  const item = db.prepare('SELECT * FROM review_items WHERE id = ?').get(itemId);
  if (!item || item.status !== 'pending') throw new Error('This item was already handled');
  db.prepare("UPDATE review_items SET status = 'rejected', decided_by = ?, decided_at = datetime('now') WHERE id = ?").run(who, itemId);
  logActivity(item.ticket_id, `${who} rejected the AI's ${item.kind}`);
  refreshSignal(item.ticket_id);
}

// Store and send an outbound message. Email goes through Gmail unless sandbox is on.
export async function sendOutbound(ticket, body, sentBy = 'human') {
  const s = getSettings();
  let gmailId = null;
  if (ticket.channel === 'email' && !ticket.is_demo && !s.sandbox && gmail.gmailConnected()) {
    const cust = db.prepare('SELECT * FROM customers WHERE id = ?').get(ticket.customer_id);
    const last = db.prepare("SELECT rfc_message_id FROM messages WHERE ticket_id = ? AND direction = 'in' ORDER BY id DESC LIMIT 1").get(ticket.id);
    gmailId = await gmail.sendReply({ to: cust.email, subject: ticket.subject, body, threadId: ticket.gmail_thread_id, inReplyTo: last?.rfc_message_id });
  }
  db.prepare("INSERT INTO messages (ticket_id, direction, author, body, sent_by, gmail_message_id) VALUES (?, 'out', ?, ?, ?, ?)")
    .run(ticket.id, s.signature, body, sentBy, gmailId);
  db.prepare("UPDATE tickets SET status = CASE WHEN status IN ('new','open') THEN 'pending' ELSE status END WHERE id = ?").run(ticket.id);
  touch(ticket.id);
  return { sent: Boolean(gmailId) || ticket.channel === 'chat', sandbox: s.sandbox && ticket.channel === 'email' };
}

// Inbox "Signals" column: needs approval / solved with your help / solved by AI alone.
export const AUTO = 'Aigent (auto policy)';
export function refreshSignal(ticketId) {
  const items = db.prepare('SELECT status, decided_by FROM review_items WHERE ticket_id = ?').all(ticketId);
  const done = items.filter(i => i.status === 'executed' || i.status === 'approved');
  let signal = null;
  if (items.some(i => i.status === 'pending')) signal = 'needs_approval';
  else if (done.some(i => i.decided_by !== AUTO)) signal = 'solved_with_help';
  else if (done.length) signal = 'solved_by_ai';
  db.prepare('UPDATE tickets SET signal = ? WHERE id = ?').run(signal, ticketId);
}
