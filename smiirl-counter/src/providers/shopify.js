/**
 * Shopify provider: pulls a live number from the Shopify Admin API.
 *
 * metric:
 *   - orders_count  -> number of orders (status configurable)
 *   - sales_total   -> summed total_price of orders (rounded down to whole units)
 *
 * Requires a custom app Admin API access token with read_orders scope.
 * For a high-volume store, a webhook-driven counter is gentler on rate limits,
 * but this polling approach is simple and fine for most shops.
 */
export function shopifyProvider(cfg) {
  if (!cfg.shop || !cfg.token) {
    throw new Error('Shopify provider needs SHOPIFY_SHOP and SHOPIFY_ACCESS_TOKEN');
  }
  const base = `https://${cfg.shop}/admin/api/${cfg.apiVersion}`;
  const headers = {
    'X-Shopify-Access-Token': cfg.token,
    Accept: 'application/json',
  };

  async function ordersCount() {
    const url = `${base}/orders/count.json?status=${encodeURIComponent(cfg.ordersStatus)}`;
    const res = await fetch(url, { headers });
    if (!res.ok) throw new Error(`Shopify ${res.status}: ${await res.text()}`);
    const data = await res.json();
    return data.count;
  }

  async function salesTotal() {
    // Walk orders pages summing total_price. Capped so a runaway store can't spin forever.
    let total = 0;
    let pageInfo = null;
    let pages = 0;
    const MAX_PAGES = 50;
    do {
      const qs = new URLSearchParams({
        status: cfg.ordersStatus,
        limit: '250',
        fields: 'total_price',
        financial_status: 'paid',
      });
      if (pageInfo) qs.set('page_info', pageInfo);
      const res = await fetch(`${base}/orders.json?${qs}`, { headers });
      if (!res.ok) throw new Error(`Shopify ${res.status}: ${await res.text()}`);
      const data = await res.json();
      for (const o of data.orders ?? []) total += parseFloat(o.total_price || '0');
      pageInfo = parseNextPageInfo(res.headers.get('link'));
      pages += 1;
    } while (pageInfo && pages < MAX_PAGES);
    return Math.floor(total);
  }

  return {
    name: 'shopify',
    needsRefresh: true,
    async fetchNumber() {
      const raw = cfg.metric === 'sales_total' ? await salesTotal() : await ordersCount();
      return (cfg.baseline || 0) + Number(raw);
    },
  };
}

function parseNextPageInfo(linkHeader) {
  if (!linkHeader) return null;
  const match = linkHeader.split(',').find((p) => p.includes('rel="next"'));
  if (!match) return null;
  const url = match.match(/<([^>]+)>/)?.[1];
  if (!url) return null;
  return new URL(url).searchParams.get('page_info');
}
