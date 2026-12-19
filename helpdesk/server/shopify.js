// Shopify Admin GraphQL. Connects with a custom app's Admin API access token
// (Shopify admin → Settings → Apps → Develop apps). Reads orders/customers/policies and
// performs the order actions the approval policy allows.
const API_VERSION = process.env.SHOPIFY_API_VERSION || '2026-10';

export function shopifyConfigured() { return Boolean(process.env.SHOPIFY_STORE_DOMAIN && process.env.SHOPIFY_ADMIN_TOKEN); }

export async function gql(query, variables = {}) {
  if (!shopifyConfigured()) throw new Error('Shopify is not connected');
  const res = await fetch(`https://${process.env.SHOPIFY_STORE_DOMAIN}/admin/api/${API_VERSION}/graphql.json`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Shopify-Access-Token': process.env.SHOPIFY_ADMIN_TOKEN },
    body: JSON.stringify({ query, variables }),
  });
  const json = await res.json();
  if (!res.ok || json.errors) throw new Error(`Shopify: ${JSON.stringify(json.errors || json).slice(0, 300)}`);
  return json.data;
}

const ORDER_FIELDS = `id name email createdAt displayFinancialStatus displayFulfillmentStatus cancelledAt
  currentTotalPriceSet { shopMoney { amount currencyCode } }
  customer { id firstName lastName defaultEmailAddress { emailAddress } }
  shippingAddress { name address1 address2 city province provinceCode zip country countryCodeV2 }
  shippingLine { title }
  discountCodes
  lineItems(first: 20) { nodes { id title quantity sku variant { id } originalUnitPriceSet { shopMoney { amount } } } }
  fulfillments(first: 5) { trackingInfo { number url company } }
  transactions(first: 10) { id kind status gateway amountSet { shopMoney { amount } } }`;

// A compact, readable order object for the UI and the AI.
export function shapeOrder(o) {
  if (!o) return null;
  return {
    id: o.id, name: o.name, created_at: o.createdAt, cancelled: Boolean(o.cancelledAt),
    financial_status: o.displayFinancialStatus, fulfillment_status: o.displayFulfillmentStatus,
    total: o.currentTotalPriceSet?.shopMoney?.amount, currency: o.currentTotalPriceSet?.shopMoney?.currencyCode,
    customer_email: o.email || o.customer?.defaultEmailAddress?.emailAddress, customer_id: o.customer?.id,
    customer_name: [o.customer?.firstName, o.customer?.lastName].filter(Boolean).join(' '),
    shipping_address: o.shippingAddress, shipping_method: o.shippingLine?.title, discount_codes: o.discountCodes,
    items: (o.lineItems?.nodes || []).map(l => ({ id: l.id, title: l.title, quantity: l.quantity, sku: l.sku, variant_id: l.variant?.id, price: l.originalUnitPriceSet?.shopMoney?.amount })),
    tracking: (o.fulfillments || []).flatMap(f => f.trackingInfo || []),
    transactions: (o.transactions || []).map(t => ({ id: t.id, kind: t.kind, status: t.status, gateway: t.gateway, amount: t.amountSet?.shopMoney?.amount })),
  };
}

export async function ordersForEmail(email, first = 5) {
  const d = await gql(`query($q: String!, $n: Int!) { orders(first: $n, query: $q, sortKey: CREATED_AT, reverse: true) { nodes { ${ORDER_FIELDS} } } }`, { q: `email:${email}`, n: first });
  return d.orders.nodes.map(shapeOrder);
}
export async function orderByName(name) {
  const d = await gql(`query($q: String!) { orders(first: 1, query: $q) { nodes { ${ORDER_FIELDS} } } }`, { q: `name:${name.replace(/^#?/, '#')}` });
  return shapeOrder(d.orders.nodes[0]);
}
export async function getOrder(id) {
  const d = await gql(`query($id: ID!) { order(id: $id) { ${ORDER_FIELDS} } }`, { id });
  return shapeOrder(d.order);
}

// Match a ticket to an order: an order number in the text wins, else the customer's latest order.
export async function matchOrder(email, text) {
  const num = (text || '').match(/#\s?(\d{3,7})/);
  if (num) { const o = await orderByName(num[1]).catch(() => null); if (o) return { order: o, confidence: 0.95 }; }
  if (!email) return { order: null, confidence: 0 };
  const orders = await ordersForEmail(email);
  if (!orders.length) return { order: null, confidence: 0 };
  return { order: orders[0], confidence: orders.length === 1 ? 0.85 : 0.6 };
}

export async function shopPolicies() {
  const d = await gql('{ shop { name shopPolicies { type title body } } }');
  return d.shop.shopPolicies;
}

// Shopify wants ISO codes: country_code like "US", province_code like "CA".
function toMailing(a) {
  return { address1: a.address1, address2: a.address2 || '', city: a.city, zip: a.zip,
    countryCode: a.country_code || a.countryCodeV2, provinceCode: a.province_code || a.provinceCode || undefined };
}

function check(payload, key) {
  const errs = payload?.[key]?.userErrors;
  if (errs?.length) throw new Error(errs.map(e => e.message).join('; '));
  return payload[key];
}

// ---- Actions (only called after the approval policy allows them) ----
export async function refund(order, amount, note) {
  const sale = order.transactions.find(t => (t.kind === 'SALE' || t.kind === 'CAPTURE') && t.status === 'SUCCESS');
  if (!sale) throw new Error('No captured payment to refund on this order');
  const d = await gql(`mutation($input: RefundInput!) { refundCreate(input: $input) { refund { id } userErrors { field message } } }`, {
    input: { orderId: order.id, note, notify: true, transactions: [{ orderId: order.id, parentId: sale.id, gateway: sale.gateway, kind: 'REFUND', amount: String(amount) }] },
  });
  return check(d, 'refundCreate').refund;
}
export async function cancelOrder(order, reason = 'CUSTOMER') {
  const d = await gql(`mutation($id: ID!, $reason: OrderCancelReason!) { orderCancel(orderId: $id, reason: $reason, refundMethod: { originalPaymentMethodsRefund: true }, restock: true, notifyCustomer: true, staffNote: "Cancelled from Blomar Desk") { job { id } orderCancelUserErrors { field message } } }`, { id: order.id, reason });
  const errs = d.orderCancel.orderCancelUserErrors; if (errs?.length) throw new Error(errs.map(e => e.message).join('; '));
  return d.orderCancel.job;
}
export async function updateAddress(order, a) {
  const d = await gql(`mutation($input: OrderInput!) { orderUpdate(input: $input) { order { id } userErrors { field message } } }`, {
    input: { id: order.id, shippingAddress: toMailing(a) },
  });
  return check(d, 'orderUpdate').order;
}
export async function addNote(order, text) {
  const d = await gql(`mutation($input: OrderInput!) { orderUpdate(input: $input) { order { id } userErrors { field message } } }`, { input: { id: order.id, note: text } });
  return check(d, 'orderUpdate').order;
}
export async function addTag(id, tag) {
  const d = await gql(`mutation($id: ID!, $tags: [String!]!) { tagsAdd(id: $id, tags: $tags) { userErrors { field message } } }`, { id, tags: [tag] });
  return check(d, 'tagsAdd');
}
export async function createDiscount(percent, title) {
  const code = `SORRY${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  const d = await gql(`mutation($d: DiscountCodeBasicInput!) { discountCodeBasicCreate(basicCodeDiscount: $d) { codeDiscountNode { id } userErrors { field message } } }`, {
    d: { title, code, startsAt: new Date().toISOString(), usageLimit: 1, appliesOncePerCustomer: true, context: { all: 'ALL' },
      customerGets: { value: { percentage: percent / 100 }, items: { all: true } } },
  });
  check(d, 'discountCodeBasicCreate');
  return { code };
}
export async function sendReplacement(order) {
  const d = await gql(`mutation($input: DraftOrderInput!) { draftOrderCreate(input: $input) { draftOrder { id } userErrors { field message } } }`, {
    input: {
      email: order.customer_email, note: `Replacement for ${order.name}`, tags: ['replacement'],
      shippingAddress: order.shipping_address && toMailing(order.shipping_address),
      lineItems: order.items.filter(i => i.variant_id).map(i => ({ variantId: i.variant_id, quantity: i.quantity })),
      appliedDiscount: { value: 100, valueType: 'PERCENTAGE', title: 'Replacement' },
    },
  });
  const draft = check(d, 'draftOrderCreate').draftOrder;
  const c = await gql(`mutation($id: ID!) { draftOrderComplete(id: $id) { draftOrder { order { name } } userErrors { field message } } }`, { id: draft.id });
  return check(c, 'draftOrderComplete').draftOrder.order;
}
