import process from 'node:process';

const int = (v, d) => {
  const n = parseInt(v ?? '', 10);
  return Number.isFinite(n) ? n : d;
};
const bool = (v, d = false) => (v == null ? d : v === 'true' || v === '1');

export const config = {
  // --- Network ---
  // The counter hits HTTP on port 80. If you can't bind 80 directly, run behind
  // Docker (80:8080) or a reverse proxy, or grant the capability (see README).
  port: int(process.env.PORT, 80),
  host: process.env.BIND_HOST ?? '0.0.0.0',

  // Hostname the counter believes it is talking to. Used to build the poll URL in
  // the bootstrap reply. Keep it as api.smiirl.com unless you redirect a different host.
  apiHost: process.env.API_HOST ?? 'api.smiirl.com',

  // --- Smiirl protocol knobs ---
  firmware: process.env.FIRMWARE_VERSION ?? 'smiirl_2.0.7-1',
  pollInterval: int(process.env.POLL_INTERVAL, 20), // seconds the counter waits between polls
  longPoll: bool(process.env.LONG_POLL, false),
  longPollTimeoutMs: int(process.env.LONG_POLL_TIMEOUT_MS, 25000),

  // --- Number source ---
  provider: process.env.PROVIDER ?? 'manual', // manual | shopify | http
  refreshIntervalMs: int(process.env.REFRESH_INTERVAL_MS, 60000),
  initialNumber: int(process.env.INITIAL_NUMBER, 0),
  statePath: process.env.STATE_PATH ?? './data/number.json',

  // --- Admin API auth (optional; blank = open on your trusted LAN) ---
  adminToken: process.env.ADMIN_TOKEN ?? '',

  // --- Shopify provider ---
  shopify: {
    shop: process.env.SHOPIFY_SHOP ?? '', // e.g. blomar.myshopify.com
    token: process.env.SHOPIFY_ACCESS_TOKEN ?? '',
    apiVersion: process.env.SHOPIFY_API_VERSION ?? '2024-07',
    metric: process.env.SHOPIFY_METRIC ?? 'orders_count', // orders_count | sales_total
    ordersStatus: process.env.SHOPIFY_ORDERS_STATUS ?? 'any', // any | open | closed | cancelled
    // Optional floor so the sign starts from a baseline (e.g. lifetime orders before you self-hosted)
    baseline: int(process.env.SHOPIFY_BASELINE, 0),
  },

  // --- Generic HTTP/JSON provider ---
  httpUrl: process.env.HTTP_URL ?? '',
  httpField: process.env.HTTP_FIELD ?? 'number', // dot-path into the JSON, e.g. data.count
};
