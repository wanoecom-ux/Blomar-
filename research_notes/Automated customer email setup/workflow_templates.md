# Ready-to-import workflow templates that answer customer emails for a Shopify store

Checked 30 December 2026. Read-only: nothing was signed up for, installed or run.

How n8n templates were checked: I opened the public page, and also read the template file that n8n's public template service returns (the same nodes and code you get when you import). Statements like "the code does X" come from reading that file. View counts are not shown on n8n's pages; the numbers here come from n8n's public template data (`totalViews`) and may be rounded or lag.

## Which n8n templates do: new email, AI sorts it, Shopify lookup, reply, hand risky ones to a person?

### Takeaway
Only two free n8n templates do the whole job: **20178 (Amplence)** and **22910 (Nasar Hayat)**. 20178 is the best fit: it is the only free one that checks the sender against the order and gets its own Shopify token the new way. Both are very new and almost unused (47 and 31 views), so neither has a public track record.

### Cited Findings

**A. n8n 20178, "Answer Shopify support emails with Gmail, Shopify, Claude and Slack", by Amplence (an n8n agency)**
- Free. Created 29 Sept 2026; page says last updated about a month ago; 47 views. — [n8n page](https://n8n.io/workflows/20178-answer-shopify-support-emails-with-gmail-shopify-claude-and-slack/), [template data](https://api.n8n.io/api/templates/workflows/20178)
- Steps, in order: Gmail trigger (unread inbox mail, every minute) → Settings → tidy up the email → find an order number like #1042, or fall back to the sender's email → get a Shopify token → look up the order, tracking and delivery estimate → Claude sorts the email and writes a reply → a code step picks the route → Send, Draft, Escalate or Skip. 15 working nodes: gmailTrigger, 2 Set, 3 Code, 3 HTTP Request, Switch, 2 Gmail, 2 Slack, NoOp. — [template data](https://api.n8n.io/api/templates/workflows/20178)
- **Sends or drafts: both.** By default it sends by itself for four topics (order status, shipping policy, return policy question, product question) at 0.8 confidence or higher. Everything else is a Gmail draft plus a Slack note, or a Slack alert. — [template data](https://api.n8n.io/api/templates/workflows/20178)
- Refunds, credits, cancellations and address changes are "always drafted for a person, never sent". The model never picks the route. — [n8n page](https://n8n.io/workflows/20178-answer-shopify-support-emails-with-gmail-shopify-claude-and-slack/)
- Owner check: if an order is found and its email does not match the sender, it goes to a person. — [template data](https://api.n8n.io/api/templates/workflows/20178)
- Loop protection is partial: any reply inside an existing thread is drafted, never sent, so it only auto-sends the first answer. There is no check for auto-reply headers or "noreply" senders. — [template data](https://api.n8n.io/api/templates/workflows/20178)
- Adds a line telling the customer the reply was written by an automated assistant. — [template data](https://api.n8n.io/api/templates/workflows/20178)
- The author's own testing: code steps checked against 29 cases, and a full run against stand-in services. The author says this proves it "does what this page says", not that it answers customers well. — [Amplence article, Sept 2026](https://amplence.com/blog/n8n-shopify-customer-support-workflow)
- Default model is Claude Opus 5, about 1,900 tokens in and 420 out, $0.020 per email. — [Amplence article](https://amplence.com/blog/n8n-shopify-customer-support-workflow)

**B. n8n 22910, "Triage and reply to support emails with Gmail, Gemini and Shopify", by Nasar Hayat**
- Free. Created 16 Nov 2026; updated about 12 days before I checked; 31 views. — [n8n page](https://n8n.io/workflows/22910), [template data](https://api.n8n.io/api/templates/workflows/22910)
- Steps: new email (IMAP) or form → drop auto-replies, bounces, newsletters and duplicates → customer history → Gemini sorts it → Shopify order lookup if an order number is given → Gemini picks "claims" from a fixed list → a code guard checks every claim against the order and your policy text → send, or email you → log. Also an hourly late-reply check and a daily report. 37 working nodes (IMAP, form, schedules, code, Gemini, HTTP, data tables, SMTP, optional Telegram). — [template data](https://api.n8n.io/api/templates/workflows/22910)
- **Sends or drafts: safe by default.** `autoSendEnabled` is false, so replies go to your own address as drafts until you flip it. Order lookup is set to fake demo data until changed. — [template data](https://api.n8n.io/api/templates/workflows/22910)
- Best safety text of any template: the AI cannot write free text to a customer. The email is built from checked facts, and policy lines must match your policy text word for word. — [template data](https://api.n8n.io/api/templates/workflows/22910)
- Goes to a person if: topic not on the list, low confidence, angry, urgent, or third contact in a week. — [template data](https://api.n8n.io/api/templates/workflows/22910)
- **No owner check.** It looks up the order by number only and never compares the order's email with the sender. — [template data](https://api.n8n.io/api/templates/workflows/22910)
- Uses a fixed Shopify token in a header, and Shopify API version 2025-01. — [template data](https://api.n8n.io/api/templates/workflows/22910)

**C. n8n 9705, "Auto-reply to 'Where Is My Order?' Emails with Shopify, Gmail and OpenRouter AI", by uzman**
- Free. 15 Oct 2025; page says last updated 10 months ago; 353 views. — [n8n page](https://n8n.io/workflows/9705), [template data](https://api.n8n.io/api/templates/workflows/9705)
- 7 working nodes: Gmail trigger → text classifier (order question or other) → AI agent (GPT-5 nano via OpenRouter) with a Shopify "get all orders" tool → Gmail reply. Other emails are ignored. — [template data](https://api.n8n.io/api/templates/workflows/9705)
- **Sends every time. No draft, no person, no owner check, no log.** The tool returns all orders in the store to the AI, for any sender. — [template data](https://api.n8n.io/api/templates/workflows/9705)

**D. Paid n8n templates (could not see inside)**
- 25178, "Triage Shopify WISMO tickets and refund abuse", by ClarityGrid: **$19**. Created 14 Dec 2026, 3 views, 77 nodes. Sends order-status updates; refunds are drafts; high-risk ones need the owner's approval by email. Needs Shopify, Gmail, Google Sheets, Slack and OpenAI. The public file has its settings stripped, so I could not check the code. — [n8n page](https://n8n.io/workflows/25178), [template data](https://api.n8n.io/api/templates/workflows/25178)
- 20389, "Process Shopify email return refunds", by Amplence: **$49**. 3 Oct 2026, 5 views. Returns only. Checks that the sender is genuine (DMARC) and owns the order, asks for approval in Slack, then issues the refund and logs it. — [n8n page](https://n8n.io/workflows/20389-process-shopify-email-return-refunds-with-gmail-claude-slack-and-google-sheets/), [template data](https://api.n8n.io/api/templates/workflows/20389)

**E. Useful partial template, no Shopify lookup**
- 14038, "Draft and send AI customer support email replies with Gmail and Google Sheets": free, 14 Mar 2026, 342 views. AI drafts every reply into a Google Sheet; the owner types "send" to approve; the row is marked "Replied" so it is not sent twice. Filters noreply and out-of-office mail. No order lookup. — [n8n page](https://n8n.io/workflows/14038-draft-and-send-ai-customer-support-email-replies-with-gmail-and-google-sheets/), [template data](https://api.n8n.io/api/templates/workflows/14038)

**F. Avoid**
- 14524, "Process refund requests from Gmail": emails the customer "your refund has been approved" when a status field says Delivered. No owner check, no amount limit, and no step that makes the refund. 127 views. — [n8n page](https://n8n.io/workflows/14524-process-refund-requests-from-gmail-using-shopify-and-google-sheets/), [template data](https://api.n8n.io/api/templates/workflows/14524)
- 13594, "Handle e-commerce support, orders and inventory with Claude": the step named "AI agent" is a keyword match, not AI, and a refund step posts straight to Shopify. Starts from a webhook, not an inbox. 333 views. — [n8n page](https://n8n.io/workflows/13594-handle-e-commerce-support-orders-and-inventory-with-claude-shopify-and-slack/), [template data](https://api.n8n.io/api/templates/workflows/13594)

### Inferences
- 22910 would tell anyone who types an order number that order's status and tracking once auto-send is on. Add an email match first.
- 9705 could leak one customer's order details to another. Do not use it as is.
- 22910 sends through SMTP with no reply-thread setting, so replies may arrive as separate emails.

### Gaps
- No template has public reviews or proof of real use. View counts are not run counts.
- 25362 (returns through a form, Claude on AWS Bedrock) was seen in the data but not studied: it starts from a form, not email.

## Make, Zapier, Zapier Agents, Lindy, Relay, Gumloop, Activepieces, Pipedream: which have a Shopify lookup plus a Gmail reply?

### Takeaway
Only Zapier does, with two templates, and both only write drafts. Relay.app has closed. I found no matching template on Make, Lindy, Gumloop, Activepieces or Pipedream.

### Cited Findings
- **Zapier 1, "Create personalized order reply drafts from customer emails":** new Gmail email → Shopify Find Order by sender's email → Zapier Chatbots writes a reply → Gmail draft in the same thread. Drafts only. Uses the first match if several orders exist. No sorting and no hand-over step (both listed as optional extras). — [Zapier page](https://zapier.com/automations/customer-service-success/conversational-support/ai-customer-support/create-personalized-order-reply-drafts-from-customer-emails)
- **Zapier 2, "Draft replies to unread customer emails with order context":** Gmail email with a label you choose → filter → Shopify Find Order by customer email → AI by Zapier writes the reply → Gmail draft in the thread. Drafts only. — [Zapier page](https://zapier.com/automations/personal-productivity/email-management/responding-to-emails/draft-replies-to-unread-customer-emails-with-order-context)
- Zapier 3, "Draft replies and route unsure": Gmail, AI, draft, plus a Slack message for unsure ones. No Shopify lookup. — [Zapier page](https://zapier.com/automations/customer-service-success/conversational-support/ai-customer-support/draft-replies-for-customer-emails-and-route-unsure)
- **Zapier Agents:** the template page loaded without its list, so I cannot name one. — [Zapier Agents templates](https://zapier.com/agents/templates)
- **Make:** the Gmail + Shopify page has three templates, all outgoing (new order email, invoice, barcode). None answers incoming mail. — [Make](https://www.make.com/en/integrations/google-email/shopify). Its support-reply template 13746 makes Gmail drafts through a separate browser tool (HARPA) and has no Shopify step. — [Make 13746](https://www.make.com/en/templates/13746-template-based-support-email-response-generator)
- A forum post titled "10 e-commerce Make.com blueprints ready to import" is an advert for paid work, with no blueprints. — [Make community, June 2026](https://community.make.com/t/10-e-commerce-make-com-blueprints-ready-to-import-shopify-woocommerce/111039)
- **Relay.app:** shut down in September 2026; all accounts and workflows deleted. — [relay.app](https://relay.app/)
- **Lindy:** has Shopify actions, including Search For Orders and Refund Order, but no Gmail plus Shopify support template on that page. — [Lindy Shopify](https://www.lindy.ai/integrations/shopify). Its templates page listed only a "Customer Service Rep" role, with no Shopify mention. — [Lindy templates](https://www.lindy.ai/templates)
- **Activepieces:** of 420 public templates, the two that use Shopify only send Slack alerts. — [template list](https://cloud.activepieces.com/api/v1/templates). "Generate Customer Service Replies Automatically" is Gmail → AI → Gmail draft, no Shopify. — [template list](https://cloud.activepieces.com/api/v1/templates)
- **Gumloop:** its Shopify page showed no ready template for this. — [Gumloop](https://www.gumloop.com/use-cases/shopify)

### Inferences
- The Zapier templates look the order up by the sender's own address, so they only show a person their own orders. That is a built-in owner check, but it fails when someone writes from a different address than they ordered with.
- The two Zapier pages read like build instructions (a "spec") as much as a one-click template, so expect some setup by hand.

### Gaps
- Gumloop's templates and pricing pages loaded without content. Zapier Agents' list did not load. Pipedream: one search found only order-to-email flows; I did not open its library.

## What does each need: accounts, keys, Shopify custom app, hosting?

### Takeaway
n8n needs a Shopify app you create yourself in Shopify's Dev Dashboard, plus an AI key. Zapier needs neither. Two 2026 Shopify changes break the setup steps in most older templates.

### Cited Findings
- **Shopify change 1:** you can no longer create custom apps in the Shopify admin. New ones are made in the Dev Dashboard. Existing ones keep working. — [Shopify](https://shopify.dev/docs/apps/build/authentication-authorization/legacy/admin-custom-apps). This began 1 January 2026. — [Shopify developer forum](https://community.shopify.dev/t/starting-january-1-2026-you-will-not-be-able-to-create-new-legacy-custom-apps-this-will-not-impact-any-existing-apps/26798)
- New apps give a client ID and secret, not a permanent token. You swap them for a token that lasts 24 hours. The app must be installed, and the app and store must be in the same organization. — [Shopify](https://shopify.dev/docs/apps/build/authentication-authorization/access-tokens/client-credentials-grant)
- **Shopify change 2:** custom apps created on or after 10 December 2026 must also switch on "protected customer data" access: level 1 for orders and customers, level 2 for name, email, phone and address. Without it, the lookup returns an error. For custom apps it is granted at once, with no review. — [Shopify changelog](https://shopify.dev/changelog/posts/new-custom-apps-must-enable-access-to-protected-customer-data)
- Basic plan: custom apps created in the store's admin can read level 2 data (such as email) only on plans that include it. — [Shopify](https://shopify.dev/docs/apps/launch/protected-customer-data). Whether that limit touches a Dev Dashboard app is unclear: forum users say such apps work on any plan. — [Shopify developer forum](https://community.shopify.dev/t/customer-name-missing-in-api/15665)
- `read_orders` covers only the last 60 days. Older orders need `read_all_orders` too, which a store's own Dev Dashboard app can add without approval. — [Shopify](https://shopify.dev/docs/api/usage/access-scopes)
- n8n's own Shopify help still describes the old admin route with a fixed token. — [n8n docs](https://docs.n8n.io/integrations/builtin/credentials/shopify/). Users hit this wall on [n8n, March 2026](https://community.n8n.io/t/shopify-oauth2-http-request-node-refreshtoken-is-required-error-2026-dev-dashboard-setup/279066) and [Make, June 2026](https://community.make.com/t/what-is-this-discussion-about-in-one-brief-sentence/110942); neither thread shows a confirmed fix.
- Zapier connects by logging in to Shopify and approving it. Any Shopify plan works, including Basic, but Shopify is a premium app, so a paid Zapier plan is needed. — [Zapier help, updated 11 Dec 2026](https://help.zapier.com/hc/en-us/articles/8495935490957-How-to-Get-Started-with-Shopify)
- Gmail on n8n Cloud: a "Sign in with Google" button, no Google project needed. Self-hosted n8n: you must build your own Google project. — [n8n docs](https://docs.n8n.io/integrations/builtin/credentials/google/oauth-single-service/)

| Template | Accounts | Keys and apps | Hosting |
|---|---|---|---|
| n8n 20178 | n8n, Gmail, Slack, Anthropic | Shopify Dev Dashboard app (`read_orders`), Anthropic key | n8n Cloud, or your own server |
| n8n 22910 | n8n, mailbox with IMAP and SMTP, Google Gemini | Gemini key, Shopify token | Same |
| n8n 9705 | n8n, Gmail, OpenRouter | OpenRouter key, Shopify token | Same |
| Zapier 1 and 2 | Zapier (paid), Gmail, Shopify | None | None |

### Inferences
- **20178's written steps are missing one thing.** They predate 10 December and do not mention protected customer data. A new app made now needs level 1 and level 2 (email) switched on, or every lookup fails. If a lookup fails, order questions become drafts, but shipping and return policy answers can still send.
- 22910 and 9705 expect a fixed token. With a new app that token dies after 24 hours, so both need 20178's token step added first.
- 20178 should also get `read_all_orders`, or questions about orders older than 60 days find nothing.

### Gaps
- Not confirmed: that a Dev Dashboard app on a Basic store returns the order's email. Test this first; it decides whether the owner check works.
- Not confirmed: whether Zapier's Shopify connection returns customer details on Basic. Zapier's help page does not say.

## What does it cost a month at 50, 100 and 300 emails?

### Takeaway
About $20 to $35 a month for either route. The platform is nearly all of it; AI is $1 to $6 at most.

### Cited Findings
- n8n Cloud Starter: €20 a month billed yearly, 2,500 runs, capped with no overage. — [n8n pricing](https://n8n.io/pricing/). The pricing data in the same page shows €24 on monthly billing.
- n8n's rule: a check that finds no new mail does not count as a run. — [n8n docs](https://docs.n8n.io/build/understand-workflows/understand-executions.md). **Conflict:** in May 2026 a Cloud user reported empty Gmail checks being counted. No staff reply. — [n8n community](https://community.n8n.io/t/gmail-trigger-error/295493)
- Claude prices per million tokens, in / out: Opus 5 $5 / $25; Sonnet 5.6 $2 / $10; Haiku 5.5 $0.10 / $0.50. No free tier; minimum purchase $5. — [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- Zapier Pro: 750 tasks for $29.99 monthly or $19.99 yearly billing; 1,500 tasks for $58.50 or $39. Triggers and filters do not use tasks. — [Zapier pricing](https://zapier.com/l/agents-pricing). A standard AI step is 1 task; advanced 3; premium 5. — [Zapier rates](https://zapier.com/pricing/rates)
- Make Core: $12 a month at 10,000 credits. — [Make pricing](https://www.make.com/en/pricing). Lindy Team: $49.99 per user, 5,000 credits. — [Lindy pricing](https://www.lindy.ai/pricing). Activepieces: free with 1,000 credits, Plus $20. — [Activepieces pricing](https://www.activepieces.com/pricing)

| My estimate, per month | 50 emails | 100 emails | 300 emails |
|---|---|---|---|
| n8n 20178, platform (monthly billing) | €24 | €24 | €24 |
| ...plus Claude Opus 5 (default, $0.02 each) | $1 | $2 | $6 |
| ...or Claude Sonnet 5.6 | $0.40 | $0.80 | $2.40 |
| Zapier 2, tasks used (3 per email) | 150 | 300 | 900 |
| Zapier 2, price (monthly billing) | $29.99 | $29.99 | $58.50 |

### Inferences
- The n8n AI rows use the author's token counts times current prices. The Zapier rows assume one Shopify step, one standard AI step and one draft per email.
- "Emails" means everything that reaches the trigger, including newsletters and spam. Use a separate support address or a Gmail label.
- To stay safe if empty checks do count, set 20178 to check every 30 minutes (about 1,440 checks a month) and not every minute (about 43,000, far over 2,500).
- 14038 runs a schedule every minute, about 43,000 runs a month. Slow it down before using it on n8n Cloud.

### Gaps
- The cost of the Zapier Chatbots step in Zapier 1 was not on the pages I opened. Zapier 2 avoids it.
- I did not price self-hosting, because it is a poor fit for a non-technical owner.

## What is missing or unsafe in each?

### Takeaway
None is complete. 20178 lacks auto-reply detection, double-send protection and a log. 22910 has all three but lacks the owner check.

### Cited Findings

| Check | 20178 | 22910 | 9705 | Zapier 1 and 2 |
|---|---|---|---|---|
| Sender owns the order | Yes | **No** | **No** | Looks up by sender's email |
| Stops loops and auto-replies | Partial (first message only) | Yes, by keywords and sender | **No** | Not needed for drafts |
| Not sending twice | **No** | Yes, 14-day memory | **No** | Not stated |
| Refund limits | Never refunds or promises | Refunds go to a person | None | None (draft only) |
| Hand-over to a person | Slack and Gmail draft | Email to you | **No** | Every reply is a draft |
| Log | **No** | Yes, n8n table | **No** | Not in the template |
| Alert if it breaks | **No** | **No** | **No** | Not stated |

Sources: [20178](https://api.n8n.io/api/templates/workflows/20178), [22910](https://api.n8n.io/api/templates/workflows/22910), [9705](https://api.n8n.io/api/templates/workflows/9705), [Zapier 1](https://zapier.com/automations/customer-service-success/conversational-support/ai-customer-support/create-personalized-order-reply-drafts-from-customer-emails), [Zapier 2](https://zapier.com/automations/personal-productivity/email-management/responding-to-emails/draft-replies-to-unread-customer-emails-with-order-context)

### Inferences
- 20178 trusts the From address. A faked sender address could pass the owner check. Amplence's paid 20389 checks for this; 20178 does not.
- An auto-reply that starts a new thread could get an answer from 20178. Low risk, but add a filter for "noreply", "out of office" and "automatic reply" (22910 has one to copy).
- 20178 can send a product answer from only two store facts: return window and shipping time. Add product facts, or take "product_question" off the send list.

### Gaps
- Nothing was run, so these come from reading the files, not from testing.

## How hard is it to set up and keep running, and what breaks?

### Takeaway
Zapier is realistic for a non-technical owner alone. n8n 20178 is possible with step-by-step help; the Shopify app is the hard part. The main ongoing risk is the Gmail connection stopping without anyone noticing.

### Cited Findings
- Self-hosted n8n: a Google project left in "Testing" loses its sign-in every 7 days. — [n8n docs](https://docs.n8n.io/integrations/builtin/credentials/google/oauth-single-service/). Setting it to "In production" fixed it for one user. — [n8n community, Nov 2025](https://community.n8n.io/t/google-oauth-re-authentication-issue-cloud-vs-self-hosted/215606)
- n8n Cloud is not immune: its built-in Google sign-in expired for a user in January 2026 with no known cause. Signing in again fixed it. — [n8n community](https://community.n8n.io/t/gmail-trigger-built-in-google-oauth-token-expired-revoked/245114)
- A self-hosted Gmail trigger stopped with no error in January 2026 and missed at least four emails. It later recovered; the cause was never found. — [n8n community](https://community.n8n.io/t/problems-with-gmail-trigger-not-activating/256340)
- Google does not require app verification for personal use or under 100 users; you see a warning screen. — [Google](https://support.google.com/cloud/answer/13464323)
- One builder's Shopify email agent (n8n, Claude, Outlook), after "a few weeks": about 70% handled by itself, about 30% flagged for a person. Sorting and writing in one AI step made sorting worse, so they split it. Self-reported. — [n8n community, May 2026](https://community.n8n.io/t/built-an-ai-email-support-agent-for-shopify-with-n8n-claude-outlook/296170)

### Inferences
- 20178 does sorting and writing in one AI step, which is what that builder moved away from. Watch for wrong sorting in the first weeks.
- Any n8n setup needs an error alert added, plus a weekly look at the inbox.

### Gaps
- A Shopify forum thread on automating support emails would not load (error 429, three tries). Make's Gmail help page also would not load, so its rule that personal Gmail needs your own Google project is from a search summary only.
- I found no first-hand report of anyone running 20178, 22910 or either Zapier template.

## Which 1 to 3 to start from?

### Takeaway
1. **n8n 20178** if the goal is replies that send by themselves.
2. **Zapier 2** if the owner wants the easiest setup and is happy to press send.
3. **n8n 22910** as a parts bin: copy its auto-reply filter, duplicate check and log into 20178.

### Cited Findings
- 20178 is the only free template opened that sends by itself, checks ownership, hands over to a person and uses Shopify's new token method. — [template data](https://api.n8n.io/api/templates/workflows/20178)
- Zapier 2 needs no Shopify app, no AI key and no hosting, and reads only mail with your label. — [Zapier page](https://zapier.com/automations/personal-productivity/email-management/responding-to-emails/draft-replies-to-unread-customer-emails-with-order-context), [Zapier help](https://help.zapier.com/hc/en-us/articles/8495935490957-How-to-Get-Started-with-Shopify)

### Inferences
Changes to make to 20178 before it answers a real customer:
1. In the Shopify app, switch on protected customer data level 1 and level 2 (email), and add `read_all_orders`.
2. Empty the auto-send list, so everything is a draft for the first two weeks. Then allow order status only.
3. Check mail every 30 minutes, not every minute.
4. Add the auto-reply filter, the duplicate check and a log from 22910.
5. Add an alert for when the workflow fails.
6. Add product and policy facts.
7. Optional: replace Slack with an email to the owner, who works alone.

### Gaps
- The inbox being Gmail is not confirmed. 20178 and the Zapier templates need Gmail; 22910 works with most mailboxes.
- Shopify helpdesk apps with ready-made AI replies were outside this task. At 5 to 100 emails a month they may be simpler than any template.
