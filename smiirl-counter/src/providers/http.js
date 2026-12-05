/**
 * Generic HTTP/JSON provider: fetch any URL that returns JSON and read the
 * number out of it by dot-path. Handy for TrueProfit, an internal metrics
 * endpoint, a Google Sheet published as JSON, etc.
 *
 *   HTTP_URL=https://example.com/metrics.json
 *   HTTP_FIELD=data.totals.orders
 */
export function httpProvider(cfg) {
  if (!cfg.httpUrl) throw new Error('HTTP provider needs HTTP_URL');
  const path = cfg.httpField.split('.').filter(Boolean);

  return {
    name: 'http',
    needsRefresh: true,
    async fetchNumber() {
      const res = await fetch(cfg.httpUrl, { headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(`upstream ${res.status}: ${await res.text()}`);
      const data = await res.json();
      const val = path.reduce((o, k) => (o == null ? o : o[k]), data);
      if (val == null) throw new Error(`field "${cfg.httpField}" not found in response`);
      return Number(val);
    },
  };
}
