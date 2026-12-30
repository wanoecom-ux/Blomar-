# Ready-made apps that answer a small Shopify store's emails automatically

All prices and pages seen 30 December 2026 unless noted. "Vendor claim" = said by the seller, not independently tested. Nothing was installed or tested. Ratings are from the live Shopify App Store listing.

## 1. Does the app SEND email replies by itself, or only draft?

### Takeaway
Commslayer, Aide, Tidio (Lyro), Gorgias, Supportify, Help Scout (Envoy) and Intercom Fin can all send without a person. For Commslayer, Aide, Tidio, Gorgias and Help Scout this is stated in their own help docs. Several apps marketed as "AI email support" only draft, or only auto-send order-status replies.

### Cited Findings
**Sends automatically, stated in the vendor's own docs**
- **Commslayer**: pick the email inbox, switch on "Enable AI agent". With "Require approval before AI actions" on, replies wait for a person. With it off, the AI sends. A second setting, "Only reply when a guidance rule matches", makes it answer only the topics you wrote rules for; other emails wait for you and the customer gets no AI message. — [Commslayer docs, enable AI agent](https://docs.commslayer.com/en/articles/1754638234-enable-ai-agent-without-blowing-up-your-support-inbox); [Why the AI agent didn't reply](https://docs.commslayer.com/en/articles/1791136026-why-the-ai-agent-didn-t-reply)
- Commslayer waits up to 3 minutes by default before answering an email; delay can be set up to 1 hour. It skips out-of-office and other auto-replies. — [same article](https://docs.commslayer.com/en/articles/1791136026-why-the-ai-agent-didn-t-reply)
- Commslayer looks up the order from the sender's email address on its own, and shares no order details until the email or phone matches. — [Commslayer FAQ](https://docs.commslayer.com/en/articles/1771000257-frequently-asked-questions)
- **Aide**: "Your AI agent can answer the support email you bring into Aide, not just draft replies for your team." A new address starts with "Reply to" = Everyone (it sends straight away); you can switch to "Watch only" (writes a private note, sends nothing) or "Test senders only". It acts only on orders placed with the address the email came from. — [Aide docs, email](https://aide.app/docs/aide-answers-email)
- **Tidio Lyro**: turn on the Email switch under Lyro AI Agent > Channels > Emails. Since 26 Oct 2026 it answers the first email and the customer's follow-ups in the same thread. If it doesn't know, it does not reply and assigns the email to a person. — [Tidio docs, follow-up emails](https://help.tidio.com/articles/lyro-follow-up-emails/)
- **Gorgias AI Agent**: runs on Email and Chat; its billing doc's own example is an emailed order question that AI Agent answers with a tracking link and closes with no person. — [Gorgias billing doc](https://docs.gorgias.com/en-US/how-youre-billed-for-using-gorgias-199385)
- **Help Scout Envoy/Scout**: "can reply to customers without a teammate reviewing each response first", in Beacon chat and email. Its separate "AI Drafts" feature only drafts. — [Help Scout docs](https://docs.helpscout.com/article/1796-introducing-scout)

**Sends automatically, stated on the vendor's website or listing (not checked in step-by-step docs)**
- **Supportify**: works on Gmail, Outlook or any custom address; resolves simple requests automatically; any channel can be put in "draft mode so a person approves every reply". — [Supportify FAQ](https://www.getsupportify.ai/faq); [Supportify home](https://www.getsupportify.ai/)
- **Intercom Fin**: Fin's service features cover email, but its "ecommerce role" currently works only in web chat on the Shopify storefront. — [Fin for ecommerce](https://fin.ai/learn/fin-for-ecommerce-ai-agent-shopify) (read through search summary)
- **Re:amaze**: vendor news says AI Agent also supports email and SMS. — [Re:amaze product news](https://push.reamaze.com/product_news) (search summary; page is a news feed)
- **eDesk**: charges per "reply sent or an action taken", which implies auto-send; not stated outright. — [eDesk pricing](https://www.edesk.com/pricing/)
- **Respondro**: "Routine questions like where is my order are sent automatically; anything unclear waits for you." Free plan auto-replies only for the first 30 days, then drafts. — [Respondro listing](https://apps.shopify.com/respondro)
- **Egentify**: "AI drafts or sends email replies". — [Egentify listing](https://apps.shopify.com/egentify)
- **HelpOMatic**: "Auto-reply to customer emails" on all plans including free. — [HelpOMatic listing](https://apps.shopify.com/helpomatic)

**Mostly draft**
- **LzyReply**: you send each reply with one click; optional autopilot only for "where is my order". — [LzyReply listing](https://apps.shopify.com/lzyreply)
- **InboxPilot**: drafts inside Gmail/Outlook; auto-reply "when you turn them on". — [InboxPilot listing](https://apps.shopify.com/inboxpilot-1)
- **DelightChat**: now sold mainly as a WhatsApp marketing app; its listing describes "AI drafts" in the shared inbox and does not claim automatic email replies. — [DelightChat listing](https://apps.shopify.com/delightchat-ecommerce-customer-service)
- **Repliva** and **Auxx.ai**: review each reply before it goes out. — [Repliva](https://apps.shopify.com/repliva); [Auxx.ai](https://apps.shopify.com/auxxai) (search summary)

### Inferences
- Tidio and Commslayer (in "only when a rule matches" mode) stay silent when unsure. That is safer than guessing, but the customer hears nothing until the owner looks. For customers aged 55+, a short "a person will reply" message on handover is worth switching on (Commslayer does this by default; Gorgias too).

### Gaps
- Freshdesk's Email AI Agent and Zendesk's email AI agents exist on their pricing pages, but I did not confirm in docs which small plan includes auto-send by email.
- Richpanel, Yuma and Siena: auto-send not checked in docs, because price rules them out here.

## 2. What does it cost at 50, 100 and 300 emails a month?

### Takeaway
Commslayer is free at 50 and usually at 100 emails, and $39 at 300. Aide is a flat $39 for all three. Supportify is $30 / $60 / $180 with no monthly fee. Gorgias starts at $40 but can pass $150 at 100 emails, because it charges a ticket fee and an AI fee on the same email.

### Cited Findings
**Cost table (my arithmetic from the cited prices; assumes the AI answers every email, which is the dearest case)**

| App | 50 emails | 100 emails | 300 emails | Price facts used |
|---|---|---|---|---|
| Commslayer | $0 | $0 | $39 | Free = 300 conversations + 300 AI messages; Plus $39 = 700 conversations + 1,400 AI messages. Vendor's own estimate is about 2 AI messages per solved email |
| Aide | $39 | $39 | $39 | 1,000 AI replies included; extra $0.15 each, extras capped at $110 a month |
| Supportify | $30 | $60 | $180 | $0.60 per conversation the AI answers; first 50 free once only |
| Tidio Lyro | $39 | $75 | not confirmed (Growth runs $75 to $700) | Starter 50 shared conversations; Growth 100 to 1,000 |
| Gorgias | about $70 | about $165 | about $360 to $495 | Starter $40 with AI (50 tickets, 30 AI answers); Basic $90 with AI (300 tickets, 30 AI answers); extra AI $1.50; extra ticket $0.40 |
| Re:amaze Basic | about $67 | about $110 | about $280 | $29 per user, 5 AI answers included, $0.85 each after |
| Help Scout Standard + Envoy | about $68 | about $105 | about $255 | $30 per user monthly + $0.75 per AI-solved email |
| Intercom Fin | $49 | about $99 | about $297 | $49 minimum includes 50, then $0.99; a helpdesk seat is extra |
| eDesk Essential | about $95 to $105 | about $144 to $154 | about $342 to $352 | $45 or $55 per seat + $0.99 per outcome |
| Zendesk Support Team | about $115 | about $215 | about $615 | $25 monthly, 5 included, $2.00 pay-as-you-go |
| Richpanel | $319 | $319 | $319 | $119 seat + $200 AI minimum (monthly); $299 on annual |
| Siena | about $795 | about $840 | about $1,020 | $750 + $0.90 per ticket (third-party figures), plus a helpdesk |
| Yuma | $1,200 | $1,200 | $1,200 | $14,400 a year paid upfront |

**Price sources**
- Commslayer: Free $0, 300 conversations, 300 AI agent messages, 300 AI drafts, no time limit; Plus $39 / $99 / $199; month to month; 14-day trial; no per-seat fee. An AI message = each reply sent plus each action that changes something; look-ups and handovers are free. — [Commslayer pricing explained](https://docs.commslayer.com/en/articles/1781796056-commslayer-pricing-explained); [App Store listing](https://apps.shopify.com/commslayer)
- On Commslayer Free the AI simply stops at 300 messages, and "no note is added". On paid plans extras cost $0.075 each and you can set a spending cap, including $0. — [Why the AI agent didn't reply](https://docs.commslayer.com/en/articles/1791136026-why-the-ai-agent-didn-t-reply)
- Aide: Starter $39 monthly or $372 a year; 7-day trial with 150 AI replies. Drafts count as replies. — [Aide pricing](https://aide.app/pricing); [App Store listing](https://apps.shopify.com/aide)
- Supportify: no monthly minimum, no contract; charged once per conversation when the AI first answers; monthly cap can be set (default $100 on Shopify). — [Supportify pricing](https://www.getsupportify.ai/pricing); [FAQ](https://www.getsupportify.ai/faq). An older cached listing showed $0.50, so the price has probably gone up.
- Tidio: monthly prices $39 (50) and from $75 (100 to 1,000) — [App Store listing](https://apps.shopify.com/tidio-chat). Yearly billing works out to $33 and $63 a month — [Tidio pricing](https://www.tidio.com/pricing/). Free plan has 50 Lyro answers once only.
- Gorgias: Starter $40 = $10 helpdesk + $30 AI (30 automated answers); Basic monthly $90 = $60 + $30; extra AI answers $1.50; 7-day trial — [Gorgias pricing](https://www.gorgias.com/pricing). $1.50 overage is also stated on its [blog](https://www.gorgias.com/blog/ai-agent-pricing). Ticket fee AND AI fee both apply when the AI solves an email alone; only the ticket fee applies if it hands over — [billing doc](https://docs.gorgias.com/en-US/how-youre-billed-for-using-gorgias-199385).
- Re:amaze: [pricing](https://www.reamaze.com/pricing). Help Scout: [pricing](https://www.helpscout.com/pricing/) (new accounts get 3 months of free Envoy answers). Fin: [pricing](https://fin.ai/pricing) (seat shown as $19 there, but $39 monthly on the [App Store](https://apps.shopify.com/intercom)). eDesk: [pricing](https://www.edesk.com/pricing/). Zendesk: [pricing](https://www.zendesk.com/pricing/). Richpanel: [pricing](https://www.richpanel.com/pricing). Yuma: [pricing](https://yuma.ai/pricing).
- Siena: $750 + $0.90 comes from competitors' write-ups, not Siena's own page (its price sits behind a form). — [eesel on Siena pricing](https://www.eesel.ai/blog/siena-ai-pricing)
- Freshdesk: Growth $19 per agent (yearly billing), 500 AI sessions free once, then $49 per 100. — [Freshdesk pricing](https://www.freshworks.com/freshdesk/pricing/)
- Newer small apps: Respondro Free / $29 (400 messages) / $79 (refunds and cancels) — [listing](https://apps.shopify.com/respondro). eesel $59 for 100 tickets, $299 for 500 — [listing](https://apps.shopify.com/eesel). Egentify free 50, $39 for 150, $149 for 500 — [listing](https://apps.shopify.com/egentify). Savena $49 + $0.99 per AI answer — [listing](https://apps.shopify.com/savena). LzyReply $29 — [listing](https://apps.shopify.com/lzyreply). InboxPilot from $50 — [listing](https://apps.shopify.com/inboxpilot-1). HelpOMatic free / $9 / $27 — [listing](https://apps.shopify.com/helpomatic).

### Inferences
- Commslayer Free covers roughly 150 AI-solved emails a month (300 messages at about 2 each). Long back-and-forth threads, and every action the AI takes, use it up faster. AI-added labels and notes count too.
- If the AI solves only 60% of emails, Gorgias falls to about $40 at 50 emails and about $105 at 100.

### Gaps
- Tidio's exact price for 300 conversations is behind a slider I could not read.
- Gorgias at 300 emails is a range: $360 if all 300 AI answers are pre-bought at $1.00, $495 if 270 of them are billed at the $1.50 overage. I could not confirm which AI bundle sizes are sold on the Basic plan.

## 3. What can the AI do in Shopify, and can the owner set limits?

### Takeaway
Commslayer and Aide have the clearest dollar limits for a nervous owner. Gorgias can do the most, but its full-refund action has no maximum. Tidio's AI cannot refund or cancel at all.

### Cited Findings
| App | Refund | Cancel | Address change | Subscription cancel | Limits |
|---|---|---|---|---|---|
| Commslayer | Yes, part or full | Yes, unshipped only, always full refund | Yes | Yes: Appstle, Kaching, Recharge, Loop, Skio, Stay AI | Max % and $ per refund, $ per day, number per day; one refund per order and per customer in 30 days |
| Aide | Yes | Yes | Yes | None found | $ per refund, % of order, $ per 24 hours |
| Supportify | Yes | Yes, unshipped | Yes | Appstle and Seal connect | Each action on/off; no $ limit found |
| Gorgias | Yes | Yes, unshipped | Yes | Recharge, Loop, Skio, Appstle | Max only on part-refunds |
| Tidio | No | No | Yes | None found | Conditions; confirmation step is chat-only |

- **Commslayer** refund limits: the product page example shows 50% max, $50 per refund, $200 a day, 5 a day. — [Commslayer AI agent page](https://www.commslayer.com/ai-support-agent-for-shopify). "The AI agent can never exceed these limits." Any single action can also be set to "Ask a human before running" while normal replies still go out alone. — [Commslayer actions doc](https://docs.commslayer.com/en/articles/1754635372-ai-agent-actions)
- Commslayer cancelling an order always refunds in full; the listed refund limits are described for the separate "Refund order" action. — [same doc](https://docs.commslayer.com/en/articles/1754635372-ai-agent-actions)
- **Subscription trap:** Commslayer says any app not on its list has no integration. Shopify's own free "Shopify Subscriptions" app is not on the list, and Seal is named as unsupported. — [Commslayer integrations](https://docs.commslayer.com/en/articles/1791164113-channels-and-integrations-commslayer-supports)
- **Aide**: every refund, including the one that comes with a cancellation, waits for you until you raise the limit (default $0, with a 250 per 24 hours setting). It cannot send free replacements. — [Aide order actions](https://aide.app/docs/aide-order-actions)
- **Supportify**: "You switch each action on or off"; also books returns and makes labels, through Shipmondo, Profrakt or ShipEngine. — [home](https://www.getsupportify.ai/); [FAQ](https://www.getsupportify.ai/faq)
- **Gorgias**: "Refund order" — "This Action has no maximum refund amount." Part-refunds need a maximum set first. — [Gorgias Shopify actions](https://docs.gorgias.com/en-US/ai-agent-actions-make-changes-to-shopify-orders-757792). Subscription cancel actions: [Recharge](https://docs.gorgias.com/en-US/ai-agent-actions-manage-recharge-subscriptions-757839), [Loop](https://docs.gorgias.com/en-US/ai-agent-actions-loop-subscriptions-943225), [Skio](https://docs.gorgias.com/en-US/ai-agent-actions-manage-skio-subscriptions-937624), [Appstle and others](https://updates.gorgias.com/publications/ai-agent-now-has-140-new-actions-across-your-existing-apps-and-15-new-ones) (search summary)
- **Tidio**: "There are no ready-made steps for canceling or refunding orders." It can change an address, but the customer-confirmation option works in live chat only, so not by email. — [Tidio Lyro Actions](https://help.tidio.com/articles/lyro-actions/)
- **Fin**: ready-made cancel and refund connectors ship without a confirmation step; you must add one yourself. — [Intercom help](https://www.intercom.com/help/en/articles/9909996-use-data-connector-templates) (search summary)
- **Respondro**: auto-refunds up to $50 and cancels only on the $79 plan; address changes only on $199. — [listing](https://apps.shopify.com/respondro)
- **Subscription apps**: Appstle is free up to $500 a month in subscription sales, then $10; 5.0 from 9,621 reviews — [listing](https://apps.shopify.com/subscriptions-by-appstle). Kaching from $9.99, 5.0 from 1,346 — [listing](https://apps.shopify.com/kaching-subscriptions). Shopify Subscriptions is free, 3.8 from 969 — [listing](https://apps.shopify.com/shopify-subscriptions).

### Inferences
- At $19.99 a month, Appstle's free tier covers about 25 subscribers ($500 / $19.99).
- Because the subscription is still only planned, choosing Appstle rather than Shopify Subscriptions is what makes "cancel my subscription" emails fully automatic in Commslayer. This is the most useful decision to make before launch.
- With $55 to $100 orders, Commslayer's 50% / $50 example means the AI could give a part-refund alone, but not a full one.

### Gaps
- Return labels: Commslayer and Aide docs do not list making a return label as an AI action (Aide can start a return). Supportify can, through three label providers; US/Canada carrier cover through ShipEngine was not checked.
- Whether Aide can cancel a subscription through a custom connector was not checked.

## 4. Handover to a person, phone use, normal inbox

### Takeaway
All of the main options need you to use their inbox, not Gmail, for handovers. Commslayer has an iPhone and Android app on every plan, including free. Aide can email you when something needs you.

### Cited Findings
- **Commslayer**: "Answer customers from the Commslayer app for iPhone and Android. It's the same inbox, and it's included in every plan." — [Commslayer helpdesk page](https://www.commslayer.com/helpdesk-for-shopify)
- Commslayer hands over when unsure and, by default, sends the customer a short message first. All email handovers can go to one named person, even when offline. — [Handover doc](https://docs.commslayer.com/en/articles/1791136053-how-the-ai-agent-hands-conversations-over-to-your-team)
- After you reply yourself, Commslayer's AI leaves that conversation and does not come back unless you reassign it. — [Why the AI agent didn't reply](https://docs.commslayer.com/en/articles/1791136026-why-the-ai-agent-didn-t-reply)
- **Aide**: customer gets one handoff email; you can get an email alert per event. — [email doc](https://aide.app/docs/aide-answers-email); [notifications](https://aide.app/docs/notifications)
- **Supportify**: makes a ticket with the full history and emails the customer a ticket number. — [FAQ](https://www.getsupportify.ai/faq)
- **Gorgias**: always hands over on anger, a request for a human, or legal threats; this can't be turned off. — [handover doc](https://docs.gorgias.com/en-US/customize-how-ai-agent-hands-over-to-your-team-6008591). A 2-star reviewer in October 2026 called the mobile app "glitchy". — [Gorgias reviews](https://apps.shopify.com/helpdesk/reviews)
- **InboxPilot** is the one that stays inside Gmail or Outlook, but it has 0 reviews. — [listing](https://apps.shopify.com/inboxpilot-1)

### Gaps
- No phone app was found or ruled out for Aide or Supportify.
- App quality on a phone was not tested for any app.

## 5. Trial, setup time, ratings and complaints

### Takeaway
Commslayer has the best mix of free plan, rating and review count. Aide and Supportify are well rated but thinly reviewed. Two apps that search engines still recommend (Support Hero, Taskra) are no longer in the App Store.

### Cited Findings
| App | Rating (reviews) | Free plan or trial | Common complaints |
|---|---|---|---|
| Commslayer | 4.9 (262) | Free plan; 14-day trial on paid | Setup and support: missed onboarding call (Aug 2026); email setup bug with undelivered emails (Apr 2026); unanswered support email (Nov 2025) |
| Tidio | 4.8 (1,367) | Free plan (50 AI answers once); 7-day trial | Wrong order information; pricing add-ons; slow support |
| Gorgias | 4.3 (709; 72 are 1-star) | 7-day trial | AI cost, charges after access was cut, weak support, slow app |
| Aide | 5.0 (6) | 7-day trial | Too few reviews to judge |
| Supportify | 5.0 (27) | 50 free answers once | None found; the reviews I read were from Norwegian stores |
| Re:amaze | 4.5 (179) | 14-day trial | Not reviewed in depth |
| DelightChat | 4.9 (220) | 14-day trial | Not reviewed in depth |
| Intercom | 3.7 (18) | 14-day trial | Store chat went missing after an update (Aug 2026) |
| Help Scout | 3.7 (19) | Free plan; 15-day trial | Not reviewed in depth |
| Zendesk | 3.2 (97) | 14-day trial | Shopify connection failed to install (Sep 2026) |
| eesel 5.0 (6), Egentify 5.0 (1), Savena 5.0 (1) | | | Too few reviews |
| Respondro, LzyReply, InboxPilot, HelpOMatic | 0 reviews | | Launched June to October 2026; unproven |

- Sources: listings linked above plus [Commslayer reviews](https://apps.shopify.com/commslayer/reviews), [Tidio reviews](https://apps.shopify.com/tidio-chat/reviews), [Gorgias reviews](https://apps.shopify.com/helpdesk/reviews), [Zendesk listing](https://apps.shopify.com/zendesk), [Re:amaze listing](https://apps.shopify.com/reamaze), [Help Scout listing](https://apps.shopify.com/help-scout).
- Commslayer's founder answered the April 2026 complaint, admitting "a real bug preventing DNS records from displaying". — [Commslayer reviews](https://apps.shopify.com/commslayer/reviews)
- Real AI mistake: a Tidio user (31 Oct 2026) lost a customer on a $400+ order. Tidio replied that Lyro passed on "delivered" from Shopify, but the parcel had gone elsewhere. — [Tidio reviews](https://apps.shopify.com/tidio-chat/reviews)
- A Gorgias user (31 Jul 2026) refused to switch the AI on at "1.50 USD per AI conversation". — [Gorgias reviews](https://apps.shopify.com/helpdesk/reviews)
- Support Hero and Taskra: "This app is not currently available on the Shopify App Store." — [Support Hero](https://apps.shopify.com/support-hero-1); [Taskra](https://apps.shopify.com/taskra-ai)
- Commslayer setup: email connection takes "about 10 minutes" and needs two DNS records plus forwarding (vendor claim). It needs an address on your own domain; the standard setup refuses gmail.com, yahoo.com and similar. — [Create your email inbox](https://docs.commslayer.com/en/articles/1789491130-create-your-email-inbox). Vendor advice is to approve replies by hand "for a few days", then write 5 or more tested rules before letting it send alone. — [Enable AI agent doc](https://docs.commslayer.com/en/articles/1754638234-enable-ai-agent-without-blowing-up-your-support-inbox)
- Commslayer itself says about 30% automation is "straightforward for most brands" and 50%+ takes more work. — [AI agent page](https://www.commslayer.com/ai-support-agent-for-shopify). Supportify claims 80%. — [FAQ](https://www.getsupportify.ai/faq). Both are vendor claims.

### Inferences
- "Delivered but not received" emails should always go to the owner in any app, given the Tidio case.
- Expect a week or so of checking replies before full automation, not a same-day switch-on.

### Gaps
- No independent test of answer quality was found. Review scores mostly measure the sales and support team.
- Richpanel, eDesk, Freshdesk, Yuma and Siena listings did not load at the addresses I tried, so I have no App Store rating for them.

## 6. What does Shopify offer for free, and does any of it answer email?

### Takeaway
No. Shopify's free Inbox agent answers chat on the store website only, and Shopify's help page says it can't send email. Shopify's free self-service pages can still cut the number of emails.

### Cited Findings
- "The Inbox agent can't send email on your behalf. The customer must initiate email contact." — [Shopify Help, Inbox conversations](https://help.shopify.com/en/manual/inbox/conversations)
- The Inbox agent answers questions on products, shipping, returns and policies in store chat; order look-up needs the customer to sign in. — [Shopify Help, Inbox](https://help.shopify.com/en/manual/inbox); [conversations](https://help.shopify.com/en/manual/inbox/conversations)
- Shopify Inbox is free, 4.5 from 5,845 reviews. A merchant review of 30 Oct 2026 complains Shopify doesn't "allow to respond by email"; one of 30 July 2026 reports invented links. — [Shopify Inbox listing](https://apps.shopify.com/inbox); [reviews](https://apps.shopify.com/inbox/reviews)
- Sidekick helps the owner (for example editing marketing emails). I found no sign that it answers customers. — [Shopify Winter '26 news](https://www.shopify.com/news/winter-26-edition-merchant) (search summary)
- Free self-service: with Shopify Subscriptions, customers can cancel or pause in their account, and get a reminder 3 days before each charge with a cancel option. — [Shopify Help, customer experience](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/customer-experience) (search summary)
- Cancelling an order does not cancel the subscription; that is a separate step. — [Shopify Help, manage contracts](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/manage-subscriptions/manage-contracts) (search summary)

### Gaps
- Shopify's newest Editions page loaded without readable content, so a December 2026 announcement could have been missed. The help pages above were live on 30 Dec 2026.

## 7. Best fit for this store, and what to avoid

### Takeaway
Start with Commslayer's free plan. Keep Aide as the paid backup and Supportify as the pay-per-use backup. Avoid the big-company tools and the zero-review newcomers.

### Cited Findings
Facts behind these picks are cited in sections 1 to 6.

### Inferences
1. **Commslayer (first choice).** Sends by itself, $0 at this store's likely volume, firm refund limits, cancels subscriptions through Appstle or Kaching, phone app included, 4.9 from 262 reviews. Watch for: it won't work with Shopify Subscriptions or Seal; it needs an email address on the store's own domain; the free AI stops quietly at 300 messages; some buyers had a hard setup.
2. **Aide (second).** Flat $39, clear docs on email auto-send, the most careful refund defaults, and a watch-only stage. Weak points: only 6 reviews, and no subscription cancelling found.
3. **Supportify (third).** No monthly fee, $0.60 per answered email, 27 reviews at 5.0, connects to Appstle and Seal, can make return labels. Weak points: mostly Norwegian customers so far, and no dollar limit on refunds found.
- **Gorgias Starter** is the established fallback at $40, but costs climb fast past 30 AI answers, and full refunds have no cap.

**Avoid for this store**
- Richpanel ($299+), Siena ($750+), Yuma ($14,400 a year): priced for far bigger stores.
- Zendesk and Intercom Fin: 3.2 and 3.7 ratings, more setup work, higher cost per answer.
- Tidio: fine for chat, but its AI can't refund or cancel, and by email it can change an address without a confirmation step.
- DelightChat: a WhatsApp marketing tool now, with email drafts only.
- Respondro, LzyReply, InboxPilot, HelpOMatic: 0 reviews each and only months old. Look again later.
- Support Hero and Taskra: gone from the App Store.

**Safe way to switch on Commslayer**
1. Pick the subscription app first (Appstle or Kaching).
2. Connect the support address and keep approval on for a few days.
3. Write rules for the 5 or 6 common topics: where is my order, cancel order, change address, return, cancel subscription, product question.
4. Turn on "Only reply when a guidance rule matches", then turn approval off.
5. Keep refunds on "Ask a human before running" at first. Always hand over "delivered but not received", injury or safety, chargebacks and angry emails.

### Gaps
- Nobody has tested these apps on this store's real emails. A one-week trial with approval on would settle the choice.

## 8. Quick check: automatic email + live order lookup + owner approval + draft-only start

### Takeaway
Commslayer and Aide are the only two where all four points are confirmed in the vendor's own docs or site. Commslayer is free at 50 and 100 emails; Aide is $39.

### Cited Findings
| App | Answers email alone, with live order lookup | 50 / 100 emails | Refund or cancel can wait for owner | Can start draft-only |
|---|---|---|---|---|
| Commslayer | Yes, finds the order from the sender's email | $0 / $0 | Yes, both, per action | Yes |
| Aide | Yes, orders placed with the sender's email | $39 / $39 | Yes, default for refunds and for the refund in a cancellation | Yes, "Watch only" |
| Supportify | Yes (website, not step-by-step docs) | $30 / $60 | Partly confirmed: site shows a refund "sent to your team" and on/off switches; cancel approval NOT CONFIRMED | Yes, per channel |
| Gorgias | Yes | about $70 / $165 | NOT CONFIRMED as an approval step; actions can be left off | NOT CONFIRMED |
| Tidio Lyro | Yes, asks for order number + email | $39 / $75 | Not needed: AI cannot refund or cancel | NOT CONFIRMED; found no draft mode for Lyro on email |

- Commslayer: "Ask a human before running" holds one action while replies still go out; "Customer-facing only" approval holds replies, refunds and cancellations. — [actions doc](https://docs.commslayer.com/en/articles/1754635372-ai-agent-actions). "Keep it in Draft only, or require approval before it sends a reply or takes an action." — [AI agent page](https://www.commslayer.com/ai-support-agent-for-shopify)
- Aide: [order actions](https://aide.app/docs/aide-order-actions); [email](https://aide.app/docs/aide-answers-email). A new address starts on "Everyone" (live), so "Watch only" must be chosen by hand.
- Supportify: "you can run any channel in draft mode so a person approves every reply". — [home](https://www.getsupportify.ai/)

### Inferences
- In Commslayer, set BOTH "Cancel order" and "Refund order" to ask first. A cancellation always refunds in full, and the docs describe the refund limits only for "Refund order".

### Gaps
- Not confirmed whether Commslayer's refund limits also cap the refund inside a cancellation.
- Supportify's Appstle help text talks about customers managing subscriptions "in chat"; cancelling by email is not confirmed.
