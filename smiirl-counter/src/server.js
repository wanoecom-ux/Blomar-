import express from 'express';
import { config } from './config.js';
import { NumberStore } from './store.js';
import { createProvider } from './providers/index.js';

const store = new NumberStore(config.statePath, config.initialNumber);
await store.load();

const provider = createProvider(config);

// --- Background refresh for providers that pull from an external source ---
async function refreshOnce() {
  if (!provider.needsRefresh) return;
  try {
    const n = await provider.fetchNumber();
    if (n != null && Number.isFinite(Number(n))) {
      await store.set(Number(n));
      console.log(`[provider:${provider.name}] number = ${store.get()}`);
    }
  } catch (e) {
    console.error(`[provider:${provider.name}] refresh failed: ${e.message}`);
  }
}
if (provider.needsRefresh) {
  await refreshOnce();
  setInterval(refreshOnce, config.refreshIntervalMs);
}

const app = express();
app.disable('x-powered-by');
app.use(express.json());

// --- Access log / sniffer ---------------------------------------------------
// Every request the counter makes is logged: method, path, source IP and
// User-Agent. This is how you identify your counter's firmware generation —
// point the counter here, power-cycle it, and watch which routes it hits.
// Set ACCESS_LOG=false to silence it once things work.
if ((process.env.ACCESS_LOG ?? 'true') !== 'false') {
  app.use((req, res, next) => {
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    const ua = req.get('user-agent') || '-';
    const known = ['/number', '/'].includes(req.path) ||
      /^\/v1\.0\//.test(req.path) || /\/number$/.test(req.path) ||
      req.path.startsWith('/admin') || req.path === '/healthz';
    console.log(
      `[req] ${new Date().toISOString()} ${req.method} ${req.originalUrl} ` +
        `from=${ip} ua="${ua}"${known ? '' : '  <-- UNKNOWN ROUTE (firmware may differ)'}`,
    );
    next();
  });
}

function send(res, body) {
  res.set('Cache-Control', 'no-store, no-cache, must-revalidate');
  res.type('application/json');
  res.json(body);
}

// =====================================================================
// Admin API  (NOT part of the Smiirl protocol — your own control plane)
// Registered first so its literal paths win over the /:mac routes below.
// =====================================================================
function requireAdmin(req, res, next) {
  if (!config.adminToken) return next(); // open on a trusted LAN when no token set
  const tok = req.get('X-Admin-Token') || req.query.token;
  if (tok === config.adminToken) return next();
  return res.status(401).json({ error: 'unauthorized' });
}

app.get('/healthz', (req, res) =>
  send(res, { ok: true, number: store.get(), provider: provider.name, updatedAt: store.updatedAt }),
);

app.get('/admin/number', requireAdmin, (req, res) => send(res, { number: store.get() }));

app.post('/admin/number', requireAdmin, async (req, res) => {
  const n = req.body?.number ?? req.query.number;
  if (n == null) return res.status(400).json({ error: 'number required' });
  try {
    send(res, { number: await store.set(n) });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.post('/admin/increment', requireAdmin, async (req, res) => {
  const by = Number(req.body?.by ?? req.query.by ?? 1);
  send(res, { number: await store.set(store.get() + (Number.isFinite(by) ? by : 1)) });
});

// =====================================================================
// Smiirl protocol  (mimics api.smiirl.com so the counter talks to us)
// =====================================================================

// 1. Connectivity check — right after Wi-Fi join the counter GETs /number and
//    must receive {"number":1}, or it reports "no internet" and drops to setup.
app.get('/number', (req, res) => send(res, { number: 1 }));

// 2. Bootstrap — counter asks what attribute to show and where to poll it.
//    The poll URL is built from the host it reached us on.
app.get('/v1.0/:mac/:key', (req, res) =>
  send(res, {
    result: true,
    v: config.firmware,
    attribute: 'number',
    url: `http://${config.apiHost}/${req.params.mac}/number`,
    interval: config.pollInterval,
    code: 200,
  }),
);

// 3. Status ack — counter POSTs its status; the cloud just acknowledges.
const statusAck = (req, res) => send(res, { result: true, code: 200 });
app.post('/v1.0/:mac/:key/status', statusAck);
app.get('/v1.0/:mac/:key/status', statusAck);

// 4. The real poll — counter GETs /<mac>/number and flips to {"number": N}.
//    Optional long-poll: hold the response until the value changes.
app.get('/:mac/number', async (req, res) => {
  if (config.longPoll) {
    const clientHas = req.query.current != null ? Number(req.query.current) : null;
    if (clientHas != null && clientHas === store.get()) {
      return send(res, { number: await store.waitForChange(config.longPollTimeoutMs) });
    }
  }
  send(res, { number: store.get() });
});

// Root — the cloud returns a small marker here.
app.get('/', (req, res) => send(res, { smiirl: 'api' }));

// Fallback — mirror the cloud's generic 200 for anything else the firmware probes.
app.use((req, res) => {
  res.status(200);
  send(res, { api: 'front' });
});

app.listen(config.port, config.host, () => {
  console.log(
    `Smiirl counter server listening on http://${config.host}:${config.port}` +
      `  (provider=${provider.name}, number=${store.get()})`,
  );
  console.log(`Counter should resolve "${config.apiHost}" to this machine's LAN IP.`);
  if (config.port === 80) console.log('Bound to port 80 — good, that is what the counter expects.');
});
