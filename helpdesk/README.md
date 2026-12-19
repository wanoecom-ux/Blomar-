# Blomar Desk

An AI helpdesk for the Blomar Shopify store, modelled on Aigento's layout: one inbox for email and live chat, each ticket matched to its Shopify order, AI-drafted replies, and order actions that wait for your approval.

## What it does

- **Inbox** with shared views (All, My tickets, Following, Unassigned, New & Open, Snoozed, Closed, Spam), private saved views, search, filters, bulk actions and a setup checklist.
- **Tickets** show the conversation, the matched Shopify order (status, tracking, items, address) and the customer's other orders. Reply, add internal notes, assign, follow, snooze, tag, close.
- **AI (Claude)** sorts each new message (category, mood, language), drafts a reply grounded in your knowledge base and the order, and proposes order actions.
- **Review Queue** (Replies / Actions / Notices): approve, edit or reject anything the AI drafted or wants to do.
- **Order actions** from inside a ticket: refund, partial refund, cancel, change address, free replacement, discount code, order note and tag.
- **Approval rules**: per action "wait for my approval" or "do it automatically", a per-ticket refund cap, and **sandbox mode** (on by default) that records everything but sends no email and changes nothing in Shopify.
- **Knowledge base**: imports your Shopify policies, plus your own articles; shows questions customers ask that have no article.
- **Automations**: if category/channel/mood/subject matches, add a tag, assign or set a status.
- **Live chat widget** for the storefront; simple questions can be answered by the AI straight away.
- **Gmail**: sign in with Google; new mail is imported every 2 minutes and replies go out in the same thread.
- **Customers**, team list, demo tickets, "Run a simulation", and full data export.

## Run it locally

```bash
cd helpdesk
npm install
npm run build        # builds the web app into dist/
npm start            # http://localhost:3000
npm test             # pipeline tests (no network needed)
```

Without any keys it runs in demo mode: rules instead of AI, no Shopify, no Gmail.

## Connect it

Copy `.env.example` to `.env` (or set the variables on your host), then restart.

| What | How |
|---|---|
| Claude | Create an API key at console.anthropic.com and set `ANTHROPIC_API_KEY`. |
| Shopify | Shopify admin → your store name → View Dev Dashboard → create "Blomar Desk", select the scopes listed in Settings on its version, install it on the store, and set `SHOPIFY_CLIENT_ID` and `SHOPIFY_CLIENT_SECRET` from the app's Settings. The server swaps them for a 24-hour token and renews it itself. |
| Gmail | Google Cloud → enable the Gmail API → OAuth client (Web application) with redirect `APP_URL/oauth/gmail/callback`; set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`, then click **Connect Gmail** in Settings. |
| Chat widget | Settings → Live chat: paste the script tag into `layout/theme.liquid` before `</body>`. |
| Go live | Set `ADMIN_PASSWORD`, then turn off **Sandbox mode** in Settings → Approval rules. |

## Hosting on Render

The repo root has a `render.yaml` Blueprint: one web service on the cheapest paid plan with a 1 GB disk for the database (about US$7/month + US$0.25/month).

1. Sign up at render.com with GitHub and give it access to this repository.
2. Render Dashboard → **New → Blueprint** → **Connect** this repo → choose the branch that has `render.yaml`.
3. Fill in the secrets it asks for (`ADMIN_PASSWORD` is required; the others can stay empty and be added later under the service's **Environment** tab).
4. **Deploy Blueprint**. The app is then at `https://blomar-desk.onrender.com` (or similar). Render passes that address to the app automatically.

Redeploys take the app offline for a few seconds (a disk prevents zero-downtime deploys). Render snapshots the disk daily and keeps 7 days.
