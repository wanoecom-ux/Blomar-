# Bring-your-own-network setup

Instead of editing your home router's DNS, run your own small network that the
Smiirl counter joins. You control the DNS on it, so `api.smiirl.com` points at
your server — no dependence on what your ISP router can or can't do.

```
[Home internet] --uplink--> [Your box] --its own WiFi--> [Smiirl counter]
                               |
                               +-- counter server (this project)
                               +-- DNS: api.smiirl.com -> the server
```

The box gives the counter real internet (so its clock still syncs) but
intercepts only `api.smiirl.com`.

---

## Path A — one Raspberry Pi does everything

A Raspberry Pi (3/4/5 or a Zero 2 W) acts as the access point, the DNS server,
and the counter server all at once.

1. **Uplink + AP.** Give the Pi internet (ethernet, or a second Wi-Fi adapter)
   and make its built-in Wi-Fi an access point. The easy button is
   [RaspAP](https://raspap.com) — one install script, web GUI for the AP.
   Pick a network name/password for the counter to join; note the Pi's AP IP
   (RaspAP defaults to `10.3.141.1`).

2. **DNS override.** RaspAP uses dnsmasq under the hood. Drop
   [`dnsmasq-smiirl.conf`](./dnsmasq-smiirl.conf) into `/etc/dnsmasq.d/`, set the
   `address=` line to the Pi's AP IP, and restart dnsmasq
   (`sudo systemctl restart dnsmasq`).

3. **Counter server.** Run this project on the Pi on port 80
   (Docker, or the included systemd unit). `API_HOST` stays `api.smiirl.com`.

4. **Join the counter** to the Pi's Wi-Fi during its setup flow, then
   power-cycle it. Watch the server log (`ACCESS_LOG` is on by default) to
   confirm it's checking in.

## Path B — travel router + any computer (least terminal work)

1. **Travel router.** A [GL.iNet](https://www.gl-inet.com) travel router (~$30,
   e.g. Beryl/Mango) connects to your home Wi-Fi as its uplink ("repeater"
   mode) and broadcasts its own network.

2. **DNS override in the GUI.** In the GL.iNet admin page, under
   *Network -> DNS* (or *Custom DNS Rules*), add a rule:
   `api.smiirl.com` -> the LAN IP of the machine running the server.
   (GL.iNet runs dnsmasq too, so [`dnsmasq-smiirl.conf`](./dnsmasq-smiirl.conf)
   is a drop-in if you prefer SSH.)

3. **Counter server.** Run this project on any always-on computer joined to the
   travel router's network, on port 80. Note its LAN IP and use it in step 2.

4. **Join the counter** to the travel router's Wi-Fi, power-cycle, watch the log.

---

## Do I even need the uplink?

The counter decides it has internet when `api.smiirl.com/number` answers
`{"number":1}` — which your server does. So it will believe it's online even
with no real internet. The only thing a real uplink buys you is NTP time sync
(`pool.ntp.org`), which a number display doesn't strictly need. Giving it
internet is tidier, but a fully offline island works for just showing a number.

## Verifying

From a phone/laptop joined to the same network:

```bash
nslookup api.smiirl.com        # should return your server's IP
curl http://api.smiirl.com/number   # should return {"number":1}
```

If both look right, the counter will too.
