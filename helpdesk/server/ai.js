// AI triage and reply drafting. One structured-output call per ticket: Claude reads the
// conversation, the matched Shopify order and the relevant knowledge articles, and returns
// a category, a draft reply and any order actions it proposes. Actions are never run here:
// the approval policy in actions.js decides whether they run or wait for a person.
import Anthropic from '@anthropic-ai/sdk';
import { z } from 'zod';
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod';

export const MODEL = process.env.AI_MODEL || 'claude-opus-5-5';

export const CATEGORIES = ['where_is_my_order', 'refund_return', 'damaged_item', 'address_change', 'cancel_order',
  'product_question', 'shipping_question', 'discount', 'other'];
export const ACTION_TYPES = ['refund', 'partial_refund', 'cancel_order', 'update_address', 'create_discount',
  'send_replacement', 'add_note', 'add_tag'];

const Address = z.object({
  address1: z.string(), address2: z.string().nullable(), city: z.string(),
  province_code: z.string().nullable().describe('State/province code, e.g. "CA"'), zip: z.string(),
  country_code: z.string().describe('ISO 3166-1 alpha-2, e.g. "US"'),
});
const Action = z.object({
  type: z.enum(ACTION_TYPES),
  reason: z.string().describe('One sentence the reviewer sees, saying why'),
  amount: z.number().nullable().describe('Refund amount in the order currency, for refund/partial_refund only'),
  discount_percent: z.number().nullable().describe('For create_discount only'),
  address: Address.nullable().describe('New shipping address, for update_address only'),
  text: z.string().nullable().describe('Note or tag text, for add_note/add_tag only'),
});
export const Analysis = z.object({
  category: z.enum(CATEGORIES),
  sentiment: z.enum(['positive', 'neutral', 'negative', 'angry']),
  language: z.string().describe('ISO 639-1 code of the customer\'s language'),
  summary: z.string().describe('One line for the inbox list, under 90 characters'),
  reply: z.string().describe('The email or chat reply to the customer, in their language, signed off with the signature'),
  proposed_actions: z.array(Action),
  needs_human: z.boolean().describe('True when policy, money, an angry customer or missing facts mean a person should decide'),
  confidence: z.number().describe('0 to 1: how sure you are the reply is correct and complete'),
});

const SYSTEM = `You are the customer support agent for an online store. You read one support conversation and return a triage and a draft reply.

Rules:
- Ground every fact in the order data and knowledge articles you are given. If the answer is not there, say you will check and set needs_human to true. Never invent tracking numbers, dates, policies or prices.
- Match the customer's language and keep replies short, warm and plain: two to five sentences.
- Propose an action only when the customer asked for something the order data supports (for example a refund on a paid, matched order). Put the money amount on refunds. Leave proposed_actions empty when no store change is needed.
- Anything involving money, cancellations, an angry customer, a chargeback, a legal threat or a medical complaint sets needs_human to true.
- The reply must not claim an action is done: actions may still need approval. Say what you are doing ("I've asked for a replacement to be sent") only when you propose it.`;

let client = null;
export function aiEnabled() { return Boolean(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN || process.env.AI_ENABLED === '1'); }
function getClient() { return client ??= new Anthropic(); }

function renderContext({ ticket, messages, order, articles, settings }) {
  const thread = messages.filter(m => m.direction !== 'note')
    .map(m => `[${m.direction === 'in' ? 'Customer' : 'Store'} ${m.created_at}]\n${m.body}`).join('\n\n');
  const orderText = order ? JSON.stringify(order, null, 1) : 'No order matched to this customer.';
  const kb = articles.length ? articles.map(a => `## ${a.title}\n${a.body}`).join('\n\n') : 'No matching articles.';
  return `Store signature: ${settings.signature}\nChannel: ${ticket.channel}\nSubject: ${ticket.subject}\n\n<knowledge>\n${kb}\n</knowledge>\n\n<order>\n${orderText}\n</order>\n\n<conversation>\n${thread}\n</conversation>`;
}

export async function analyzeTicket(ctx) {
  if (!aiEnabled()) return { ...heuristic(ctx), mock: true };
  const response = await getClient().messages.parse({
    model: MODEL,
    max_tokens: 16000,
    output_config: { effort: 'medium', format: zodOutputFormat(Analysis) },
    system: [{ type: 'text', text: SYSTEM, cache_control: { type: 'ephemeral' } }],
    messages: [{ role: 'user', content: renderContext(ctx) }],
  });
  if (response.stop_reason === 'refusal' || !response.parsed_output) {
    return { ...heuristic(ctx), needs_human: true, summary: 'AI could not draft this one; needs a person', mock: true };
  }
  return response.parsed_output;
}

// Offline fallback so the app works (and can be tested) without an API key.
export function heuristic({ ticket, messages, order, articles, settings }) {
  const text = messages.filter(m => m.direction === 'in').map(m => m.body).join(' ').toLowerCase();
  const has = (...w) => w.some(x => text.includes(x));
  let category = 'other';
  if (has('where is', 'tracking', "hasn't arrived", 'not arrived', 'delivery', 'parcel')) category = 'where_is_my_order';
  if (has('refund', 'money back', 'return')) category = 'refund_return';
  if (has('broken', 'cracked', 'damaged', 'faulty')) category = 'damaged_item';
  if (has('address', 'house number', 'wrong street')) category = 'address_change';
  if (has('cancel')) category = 'cancel_order';
  if (has('ship to', 'deliver to', 'shipping cost')) category = 'shipping_question';
  const angry = has('ridiculous', 'scam', 'worst', 'chargeback', 'lawyer');
  const name = (messages.find(m => m.direction === 'in')?.author || '').split(/[ @<]/)[0] || 'there';
  const kb = articles[0];
  let reply = `Hi ${name},\n\nThanks for getting in touch. `;
  if (order && category === 'where_is_my_order') reply += `Your order ${order.name} is ${String(order.fulfillment_status || 'being prepared').toLowerCase()}.${order.tracking?.[0]?.number ? ` Tracking: ${order.tracking[0].number}${order.tracking[0].url ? ` (${order.tracking[0].url})` : ''}.` : ''} `;
  else if (kb) reply += `${kb.body.split('\n')[0]} `;
  else reply += 'I\'m looking into this for you and will get back to you shortly. ';
  reply += `\n\nBest,\n${settings.signature}`;
  const proposed_actions = [];
  if (order && category === 'damaged_item') proposed_actions.push({ type: 'send_replacement', reason: 'Item arrived damaged', amount: null, discount_percent: null, address: null, text: null });
  if (order && category === 'cancel_order') proposed_actions.push({ type: 'cancel_order', reason: 'Customer asked to cancel', amount: null, discount_percent: null, address: null, text: null });
  return {
    category, sentiment: angry ? 'angry' : 'neutral', language: 'en',
    summary: (ticket.subject || '').slice(0, 88), reply, proposed_actions,
    needs_human: angry || proposed_actions.length > 0 || !kb && !order, confidence: kb || order ? 0.6 : 0.3,
  };
}
