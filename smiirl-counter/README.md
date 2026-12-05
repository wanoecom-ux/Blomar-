# Smiirl counter server

A small, self-hosted stand-in for `api.smiirl.com`. Your Smiirl flip counter
polls it over your own Wi-Fi and shows whatever number you tell it to — no
Smiirl cloud account, no dependence on who "owns" the counter in Smiirl's system.

It's your hardware on your network. This points it at a server you control.

---

## Why this exists

A Smiirl counter normally works like this:

1. It joins your Wi-Fi.
2. It checks in with `api.smiirl.com` over plain HTTP.
3. Smiirl's server tells it which number to display, based on the account that
   claimed the counter's ID.

If the counter is still claimed by a previous owner, step 3 is out of your
hands. This project removes that dependency: you redirect `api.smiirl.com` to a
machine on your own LAN, and **that** machine answers the counter. The counter
can't tell the difference, so ownership in Smiirl's system stops mattering.

> If you'd rather use Smiirl's cloud the normal way, get the counter transferred
> to your account (ask the seller to remove it, or email support@smiirl.com with
> the Counter ID + proof of purchase) and use their Shopify app or push API. This
> server is for when you want to run it entirely yourself.

---

## How it works

The firmware (observed on `smiirl_2.0.7-1`, ESP32) makes these plain-HTTP calls.
This server answers all of them:

| Request | What the counter expects | What we return |
| --- | --- | --- |
| `GET /number` | connectivity check | `{"number":1}` |
| `GET /v1.0/<mac>/<key>` | bootstrap: where to poll + how often | `{"result":true,"v":"smiirl_2.0.7-1","attribute":"number","url":"http://api.smiirl.com/<mac>/number","interval":20,"code":200}` |
| `POST /v1.0/<mac>/<key>/status` | status report | `{"result":true,"code":200}` |
| `GET /<mac>/number` | **the number to display** | `{"number":<your number>}` |
| anything else | — | `{"api":"front"}` / `{"smiirl":"api"}` |

Everything is HTTP on port **80** — no TLS, so there's no certificate to fake.

---

## Setup

### 1. Run the server on an always-on machine

A Raspberry Pi, NAS, mini-PC, or any box that stays on and sits on the same LAN
as the counter. It needs a **static/reserved LAN IP** (set a DHCP reservation in
your router). Examples below assume `192.168.1.50`.

**With Docker (recommended):**

```bash
cp .env.example .env     # edit if you want
docker compose up -d --build
```

**With Node (v18+):**

```bash
npm install
cp .env.example .env
sudo PORT=80 node src/server.js      # port 80 needs privilege; see note below
```

Port 80 is below 1024, so it needs elevation. Options:
- Docker maps `80:8080`, so the container itself runs unprivileged.
- `sudo setcap 'cap_net_bind_service=+ep' $(which node)` lets Node bind 80 as a normal user.
- Run behind the included systemd unit (`deploy/smiirl-counter.service`), which grants `CAP_NET_BIND_SERVICE`.

Check it's up: `curl http://localhost/healthz`

### 2. Point `api.smiirl.com` at that machine

This is the one piece that must happen at the **network** level — editing a
laptop's `/etc/hosts` won't reach the counter. Pick whichever you have:

- **Router with custom DNS / DNS rewrites** (many do, e.g. OpenWrt, pfSense,
  AdGuard-based routers): add a record resolving `api.smiirl.com` → `192.168.1.50`.
- **Pi-hole / AdGuard Home:** add a "DNS record" / "local DNS" entry
  `api.smiirl.com` → `192.168.1.50`, and make sure the counter uses it as DNS
  (router hands it out via DHCP).
- **dnsmasq:** `address=/api.smiirl.com/192.168.1.50`

Leave `pool.ntp.org` alone — the counter also fetches the time from it and that's fine.

### 3. Power-cycle the counter

So it re-resolves the hostname and re-runs the bootstrap. It should stop showing
a "no internet" message and start displaying your number.

---

## Choosing what number to show

Set `PROVIDER` in `.env`.

### `manual` (default)

You set the number yourself. The server never changes it on its own.

```bash
curl -X POST http://192.168.1.50/admin/number \
  -H 'Content-Type: application/json' -d '{"number": 1234}'

# or the helper:
SERVER=http://192.168.1.50 ./scripts/set-number.sh 1234
```

Other admin endpoints: `GET /admin/number`, `POST /admin/increment` (`{"by":5}`).

### `shopify`

Live number from your Shopify store. Create a custom app in your Shopify admin
with the Admin API scope `read_orders`, then:

```
PROVIDER=shopify
SHOPIFY_SHOP=blomar.myshopify.com
SHOPIFY_ACCESS_TOKEN=shpat_xxx
SHOPIFY_METRIC=orders_count       # orders_count | sales_total
SHOPIFY_BASELINE=0                # add a starting offset if you like
```

`orders_count` = number of orders. `sales_total` = summed paid order totals,
rounded down. The server refreshes every `REFRESH_INTERVAL_MS` (default 60s).

### `http`

Read a number out of any JSON endpoint — TrueProfit, an internal dashboard, a
published Google Sheet, etc.

```
PROVIDER=http
HTTP_URL=https://example.com/metrics.json
HTTP_FIELD=data.totals.orders      # dot-path into the JSON
```

---

## Configuration reference

See `.env.example`. Key ones:

| Var | Default | Meaning |
| --- | --- | --- |
| `PORT` | `80` | Port to listen on (counter expects 80). |
| `API_HOST` | `api.smiirl.com` | Host used in the bootstrap poll URL; match your DNS redirect. |
| `PROVIDER` | `manual` | `manual` \| `shopify` \| `http`. |
| `INITIAL_NUMBER` | `0` | Starting value before any update. |
| `REFRESH_INTERVAL_MS` | `60000` | How often `shopify`/`http` providers re-fetch. |
| `POLL_INTERVAL` | `20` | Seconds the counter waits between polls (sent in bootstrap). |
| `LONG_POLL` | `false` | Hold the poll open until the number changes. |
| `ADMIN_TOKEN` | _(blank)_ | If set, admin endpoints require `X-Admin-Token`. |
| `STATE_PATH` | `./data/number.json` | Where the current number is persisted. |

---

## Troubleshooting

- **Counter still says "no internet".** DNS isn't reaching it. Confirm the
  counter's DNS server (from your router's DHCP) resolves `api.smiirl.com` to
  your box: `nslookup api.smiirl.com` from a device on the same Wi-Fi should
  return your LAN IP. Confirm `curl http://<your-ip>/number` returns `{"number":1}`.
- **Number won't change.** DNS can be cached hard — some setups cache for hours.
  Power-cycle the counter to force a fresh lookup.
- **Port 80 in use / permission denied.** Something else holds 80, or you need
  the capability/privilege — see the port-80 note above.
- **Firmware differs.** These routes were observed on `smiirl_2.0.7-1`. A very
  different firmware generation (older OpenWrt-based units) may differ; if so,
  capture the counter's requests (point its DNS here and watch the server log —
  every unknown path still returns 200 and is logged by the access pattern).

## Project layout

```
src/
  server.js            # HTTP server: Smiirl routes + admin API
  config.js            # env-driven config
  store.js             # current number, disk persistence, long-poll waiters
  providers/
    manual.js          # number set by hand via admin API
    shopify.js         # Shopify Admin API (orders count / sales total)
    http.js            # any JSON endpoint, read by dot-path
scripts/set-number.sh  # curl helper for manual mode
deploy/                # systemd unit
Dockerfile, docker-compose.yml
```
