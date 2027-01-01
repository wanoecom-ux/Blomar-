# How small store owners automate customer support emails (as of 30 Dec 2026)

How to read the labels:
- **[Read]** = the page was opened and read. **[Excerpt]** = only seen as text returned by the search tool; the page itself would not open.
- **[Vendor]** = written by someone selling a support tool or service. **[Owner]** = a store owner or first-hand operator. **[Independent]** = survey house, regulator, court, platform docs.
- **Access limits:** reddit.com cannot be opened from here (a mirror showed up in search and was not used). community.shopify.com returned "too many requests" on every try, spaced out over the session, so all Shopify Community findings are [Excerpt] and usernames and exact dates could not be confirmed. Medium and Indie Hackers returned 403. YouTube opened but gave no description or transcript.

## 1. Who runs customer email automatically, with what, at what volume, and what happened?

### Takeaway
The best first-hand case is a one-person online shop that now auto-sends templated replies, but only ten template types, after two failed builds. Almost every other credible owner account is "AI drafts, I press send". I found no verified small physical-goods store running every email with no human.

### Cited Findings
- **One-person shop selling digital hobby products, fully automatic for template replies [Owner, Read].** Daily scheduled run of a $20/month consumer chatbot reads a rulebook kept in a Google Doc, files mail and creates drafts from ten reply templates; a separate free Google Apps Script with no AI in it sends drafts at least ten minutes old, up to ten per run. Urgent and personal messages go to the owner; testimonials are deliberately left for the owner. Claims about 98% of the inbox no longer needs a person. Published 27 Oct 2026 — [BipDallas, credited to ZDNET](https://bipdallas.com/how-i-fixed-a-small-businesss-email-overwhelm-for-120-thanks-to-chatgpt-plus-and-claude). The ZDNET original was not found, so this is a republished copy.
  - The 98% is mostly noise removal: in a sample of 1,689 messages only 25 (about 1.5%) were from real customers; about half of those 25 could be answered by template and 11 needed the owner — [same source](https://bipdallas.com/how-i-fixed-a-small-businesss-email-overwhelm-for-120-thanks-to-chatgpt-plus-and-claude)
  - Two earlier builds failed: one never processed a real email end to end; a twelve-stage one passed its tests but made no changes in Gmail when scheduled. The rulebook was revised 15 times in the first two weeks. Quote: "Expect it to take longer and be more painful than you can imagine." — [same source](https://bipdallas.com/how-i-fixed-a-small-businesss-email-overwhelm-for-120-thanks-to-chatgpt-plus-and-claude)
  - Cost is described as $20/month to run, and roughly $120/month in total including the AI used to design it; the article does not fully reconcile the two — [same source](https://bipdallas.com/how-i-fixed-a-small-businesss-email-overwhelm-for-120-thanks-to-chatgpt-plus-and-claude)
- **Solo owner of a custom pet-portrait Shopify store, about 200 orders a day, nothing auto-sent [Vendor case study, Read].** An assistant reads the support mailbox, posts a summary and suggested reply to Slack, and follows a policy and tone document in Notion. The owner approves each with one click, about twice a day. Quote: "The judgment call, the actual hitting of send, stays with him." 11 June 2026 — [Vellum](https://www.vellum.ai/blog/automate-customer-support-ai-assistant)
- **Store owner who also sells ecommerce courses, Claude scheduled at 9am and 2pm [Owner + seller of training, Read].** It reads the support inbox, checks the order in Shopify, drafts the reply in Gmail; the owner reads and sends. Quote: "A human has to stay in the middle." No volumes given, and it had been running only a few weeks. 15 Oct 2026 — [Ecommerce Academy](https://ecomacademy.co/blog/run-your-shopify-store-with-claude-cowork/)
- **n8n + Claude demo for a candle shop [Builder demo, Read].** Gmail and chat, order lookup only if order number AND email match, and damaged items, refunds and upset customers go to the owner's phone. It is a demo, not a live-store result. 19 Dec 2026 — [n8n Community](https://community.n8n.io/t/ai-store-support-agent-website-chat-gmail-replies-with-order-lookups-that-verify-the-customer-first/338208)
- **n8n template by an agency [Vendor, Read].** Auto-sends only order status, shipping policy, return policy question and product question on day one; refunds, cancellations, credits and address changes are always drafts. The page itself says it was tested against stand-in services, not real customers. The page cites one client resolving 65% of 5,000 emails a month without a person (unverified vendor claim). Sept 2026 — [Amplence](https://amplence.com/blog/n8n-shopify-customer-support-workflow)
- **Self-reported Medium stories claim 60% to 70% auto-answered [Excerpt, unverified].** Examples: [Kazlauskas](https://medium.com/@kazlauskas/how-i-automated-my-customer-support-a-complete-guide-for-2025-b00198be1008) and [Zidoune](https://adelzidoune.medium.com/i-built-an-ai-customer-support-agent-in-one-afternoon-and-it-saved-me-10-hours-a-week-16babeb860fa). Neither page would open, so business type and method are unknown. Do not lean on them.
- **What Shopify Community threads say small stores use [Excerpt].** Free Shopify Inbox plus saved replies, Gmail, a tracking page, and a paid helpdesk only later. One thread's consensus is to cut avoidable emails before buying software; paid helpdesks pay off once there is a team or several channels — [How are you handling support as your store grows](https://community.shopify.com/t/how-are-you-handling-customer-support-as-your-store-grows/692994), [Without paying $500/mo](https://community.shopify.com/t/how-do-small-shopify-stores-handle-where-is-my-order-emails-without-paying-500-mo/639088)
- One owner there reports 50 to 60 emails a day, "probably 80% of them are the same questions over and over", and asks whether others would use AI that drafts for approval [Excerpt; may be market research by a builder] — [Shopify Community](https://community.shopify.com/t/drowning-in-wheres-my-order-emails-would-you-use-an-ai-that-drafts-responses-for-you-to-approve/575044)
- **A vendor's own break-even says small stores should stay in Gmail [Vendor, Read].** eesel says below about 8 customer emails a day (about 240 a month) its $299/month plan costs more than the time it saves. 28 Dec 2026 — [eesel](https://www.eesel.ai/blog/gmail-for-shopify-customer-service)

### Inferences
- At 5 to 100 emails a month this store is well under the point where even vendors say a paid AI helpdesk pays for itself.
- The case that truly auto-sends works because the AI only picks from fixed templates and plain code does the sending. That pattern is safer than letting an AI write free text and send it.
- The first job is separating real customer mail from noise. In the one case with numbers, 98% of mail was noise.

### Gaps
- No Reddit evidence could be read (r/shopify, r/ecommerce, r/dropship, r/n8n, r/CustomerSuccess). Someone with a browser should check these directly.
- No source gave results for a physical-product store under 200 orders a month running fully automatic replies.
- No usable X or YouTube evidence was found.

## 2. Which setups were dropped, and why?

### Takeaway
The documented complaints are about per-ticket or per-AI-answer pricing, AI that gives wrong or empty answers, and billing trouble. I found no first-hand story of a small owner switching off an AI email agent after customers complained, so that claim should not be made.

### Cited Findings
Gorgias reviews on the Shopify App Store [Owner, Read] — [low-star reviews](https://apps.shopify.com/helpdesk/reviews?ratings%5B%5D=1), [reviews mentioning price](https://apps.shopify.com/helpdesk/reviews?search=price+per+ticket&ratings%5B%5D=2&ratings%5B%5D=3&ratings%5B%5D=1):
- **Cost:** GPerformance, Slovakia, 31 July 2026, after 5 days: "At 1.50 USD per AI conversation I cannot justify switching it on". CALASWIM, Netherlands, 23 June 2026, about 1 month: "However the price per ticket is too steep."
- **Wrong answers:** PatchPanel, Canada, 6 July 2026, over 3 years: "an AI agent that hallucinates more than I did in college".
- **Empty answers:** Gemberry, US, 18 May 2026, almost 6 years: "the AI bot just says we opened a ticket and someone will get back to you but nothing".
- **Half-finished AI:** Sophia Webster, UK, 17 June 2026, 9 months: "their AI stuff is half baked".
- **Billing:** AutoSlide AU, Australia, Oct 2026, about 1 month: card "continued to be charged for two months" after access was cancelled. Gorgias disputes some low-star claims in its replies.
- These are low-star reviews picked on purpose. The app has about [645 reviews](https://apps.shopify.com/helpdesk/reviews) in total, so they show what goes wrong, not how often.

Other evidence:
- **Shopify Inbox AI Agent:** merchants in one thread say it is unreliable and that they cannot step into a chat to correct it [Excerpt] — [Shopify Community](https://community.shopify.com/t/has-anyone-tested-the-shopify-inbox-ai-agent-yet/651690)
- **Pricing trap:** a forum comparison says Tidio's AI counts a conversation once the AI replies, solved or not, and Gorgias bills per automated resolution plus a ticket [Excerpt, prices unverified] — [Shopify Community](https://community.shopify.com/t/how-do-small-shopify-stores-handle-where-is-my-order-emails-without-paying-500-mo/639088)
- **Cause of wrong answers:** merchants blame old policy pages nobody updated, and bots stating a policy or delivery promise that is not true [Excerpt] — [Where AI support fails](https://community.shopify.com/t/discussion-where-is-ai-customer-support-actually-failing-merchants-and-what-would-make-it-genuinely-useful/629598), [Confident wrong answer thread](https://community.shopify.com/t/692225)
- **Real AI email failure, April 2025 (software company, not a store):** Cursor's email support bot invented a one-device rule; some users cancelled, the company apologised, refunded, and now labels AI replies [Excerpt] — [eWeek](https://www.eweek.com/news/cursor-ai-chatbot-hallucination-fake-policy), [CX Network](https://www.cxnetwork.com/artificial-intelligence/news/chatbot-hallucination-backlash)
- **Legal risk in Canada, Feb 2024:** in Moffatt v. Air Canada a British Columbia tribunal held the airline responsible for a wrong refund answer from its website chatbot and awarded $650.88 in damages. It is a small-claims decision, not binding elsewhere [Excerpt] — [McCarthy Tétrault](https://www.mccarthy.ca/en/insights/blogs/techlex/moffatt-v-air-canada-misrepresentation-ai-chatbot), [tribunal decision](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do)
- **Tone:** a consultant describes a one-star review saying a delayed-order reply "was clearly written by a bot" [Excerpt, consultant opinion, single anecdote] — [Lilach Bullock](https://www.lilachbullock.com/ai-customer-replies-losing-repeat-customers/)

### Inferences
- With Canadian customers and a 90-day guarantee, a wrong AI answer about refunds is the costliest mistake. Refund wording should be fixed text, never AI free text.
- Flat-price or pay-per-use AI drafting suits 5 to 100 emails a month better than per-resolution helpdesk pricing.

### Gaps
- No count of how many small stores drop these tools, and no first-hand "customers got angry so I turned it off" account.

## 3. How do customers, especially older ones, feel about AI replies?

### Takeaway
Most customers still prefer a person, and people 45 and over more so. But older customers stay with automation that really works. None of these surveys is about email replies, so treat them as direction only.

### Cited Findings
- 84.7% would rather deal with a human than an AI agent, and 80.1% still would even if promised the issue would be solved; customers 45 and older prefer humans more than younger ones (no figure given). 503 consumers, survey method not described, published 5 Feb 2026 [Independent analyst, Read] — [Metrigy via No Jitter](https://www.nojitter.com/customer-experience/consumers-overwhelmingly-prefer-human-agents-in-the-era-of-ai)
- 61% prefer human agents; of those, 69% would switch to self-service if it fully solved their issue. 5,000 US consumers, early 2026 [Vendor, Read] — [Verint](https://www.verint.com/blog/ai-vs-human-customer-service-paradox/)
- Age 60+: only 16.6% are confident automated systems resolve requests accurately (46.5% for ages 18 to 29), but 89.5% would keep using automation that solves the issue 9 times out of 10. 1,001 US adults, Aug 2026 [Vendor press release, Read] — [Parloa via CMSWire](https://www.cmswire.com/the-wire/parloa-study-older-consumers-are-the-most-loyal-to-ai-powered-customer-service/)
- 87% say a way to reach a human is essential when a company uses AI in customer service; 50% say AI makes interactions easier. 3,566 customers, Feb to Mar 2026 [Independent analyst, Read] — [Gartner via CMSWire](https://www.cmswire.com/the-wire/gartner-survey-finds-87-of-customers-say-companies-using-genai-for-customer-service/)
- Only 27% would try a chatbot again after a bad experience [Excerpt] — [Gartner, 2 Sept 2026](https://www.gartner.com/en/newsroom/press-releases/2026-09-02-gartner-finds-only-27-percent-of-customers-would-try-a-chatbot-again-after-a-negative-experience)
- 58% of US adults aged 50 to 64 and 77% of those 65+ do not use AI chatbots at all. Feb 2026 [Independent, Read] — [Pew](https://www.pewresearch.org/chart/majority-of-americans-50-and-older-dont-use-chatbots/)
- Telling people that AI is answering raised comfort by 4 to 5 points; 40% ask for a human after a failed AI call; 27% would stay if a human followed up personally. Phone calls only; 2,003 US consumers, July 2026 [Vendor-commissioned Censuswide poll, Read] — [Answering Service Care](https://answeringservicecare.com/insights/should-this-call-be-ai-or-human/)
- **Do not misquote:** the same page's "78% of over-55s want a human" figure is about 911 emergency calls, not shop support — [same source](https://answeringservicecare.com/insights/should-this-call-be-ai-or-human/)

### Inferences
- For buyers aged 55+: sign with a real first name, give an easy way to reach the owner in every email, and never make them "start again". One bad automated reply is hard to win back.
- Saying plainly that a reply was automatic, with "reply to this and a person will read it", fits the evidence better than hiding it.

### Gaps
- No 2025 or 2026 survey found on AI-written **email** replies for people 55+.
- Most of these surveys are by firms that sell customer service tools.

## 4. What share of support emails is each type?

### Takeaway
Roughly one in five is "where is my order" in the two platform data sets that could be traced (eDesk and Gorgias, both vendors). The 30% to 80% figures quoted around the web come from tracking and AI vendors and are weaker. There is no reliable share for damaged items or subscription emails.

### Cited Findings
eDesk 30-day snapshot, thousands of sellers across marketplaces and web shops, published 19 Nov 2026 [Vendor, but first-party data, Read] — [eDesk](https://www.edesk.com/blog/state-of-ecommerce-customer-support-2026/):

| Type | Share |
|---|---|
| Post-sales support (problems after delivery) | 29.2% |
| Order status ("where is my order") | 19.2% |
| Product questions | 12.9% |
| Returns | 7.8% |
| Cancellations | 6.7% |
| General enquiries | 6.7% |
| Other | 17.5% |

- Gorgias: "Order" is the top topic at 17.1% across industries (checked 4 Nov 2026), and an older 2023 figure is 18% for order status [Vendor data, reported by another vendor, Read] — [eesel](https://www.eesel.ai/blog/ecommerce-support-contact-rate)
- **Higher claims, lower trust:** 30% to 45% for home goods, from a consultant mixing vendor case studies with observations from memory [Read] — [Eightx](https://eightx.co/blog/average-ecommerce-customer-tickets-per-1000-orders-by-vertical-2026). 30% to 50%, rising to 50% to 80% in peak season, from a tracking vendor [Excerpt] — [ClickPost](https://www.clickpost.ai/en-us/blog/wismo-statistics)
- **How many emails to expect:** Home and Garden stores get 31.9 tickets per 100 orders (Gorgias, March 2026, stores around $10M a year) [Vendor data, Read] — [eesel](https://www.eesel.ai/blog/ecommerce-support-contact-rate). For home goods the top reason after order status is shipping damage and assembly — [Eightx](https://eightx.co/blog/average-ecommerce-customer-tickets-per-1000-orders-by-vertical-2026)

### Inferences
- **Rough forecast:** 32 per 100 orders at under 200 orders a month is up to about 64 emails a month, inside the 5 to 100 range given. The source stores are far larger, so this is a guide only.
- **Email types a one-product store should plan for** (shares are the eDesk ones where they exist; the list is my own judgement from the sources and template sets):
  1. Where is my order (about 19%)
  2. Marked delivered but not received (inside "post-sales", no share)
  3. Damaged, faulty or stopped working (inside "post-sales", no share)
  4. Wrong or missing item (inside "post-sales", no share)
  5. How do I use it / it does not fit or work (inside "post-sales", no share)
  6. Question before buying (about 13%)
  7. Return or money-back guarantee claim (about 8%)
  8. Where is my refund (no share)
  9. Cancel my order (about 7%)
  10. Change my address or order (no share)
  11. Discount code or payment problem (no share)
  12. Subscription: skip, pause, cancel, unexpected charge (no share; starts with the subscription)
  13. Angry customer, bank dispute, legal or safety report (no share)
  14. Thank-you or review (no share)
  15. Not a customer: spam, sales pitches, platform notices. One vendor trial found 22% spam; the one-person shop above found over 98% of its mail was not from customers — [eesel](https://www.eesel.ai/blog/ecommerce-support-contact-rate), [BipDallas](https://bipdallas.com/how-i-fixed-a-small-businesss-email-overwhelm-for-120-thanks-to-chatgpt-plus-and-claude)

### Gaps
- No independent (non-vendor) breakdown found. No share for damaged items or subscription emails.

## 5. What cuts the emails before they arrive?

### Takeaway
A tracking page, automatic delivery notices and clear policy pages are the most repeated advice. But the "cuts 50% to 80%" numbers come from sellers of tracking tools; the more modest figures are 17% and about a third.

### Cited Findings
- Self-serve order tracking cuts order-status tickets by up to 17% (Gorgias figure quoted by another vendor) [Excerpt] — [Macha](https://www.getmacha.com/blog/proactive-shipping-updates-gorgias-ai)
- One Reddit store owner went from about 240 to 155 order-status emails a week after adding a branded tracking page, about 35% fewer. Single unverified post, reported second-hand by a vendor [Read] — [eesel](https://www.eesel.ai/blog/ecommerce-support-contact-rate)
- **Vendor claims, treat as adverts:** up to 50% ([Malomo](https://gomalomo.com/delivery-tracking/shopify-delivery-tracking)) and 60% to 70% in 60 days ([LateShipment](https://www.lateshipment.com/blog/reduce-wismo-tickets/)) [Excerpt]
- **Shopify's own checklist** (1 Dec 2026, gives no percentage) [Platform, Read]: order status page, notices at confirmed, shipped, out for delivery and delivered, delivery estimate on the product page and at checkout with a day or two of buffer, and early warning of delays — [Shopify](https://www.shopify.com/blog/wismo-ecommerce)
- Without a tracking number on the order, shipping updates are not sent and the order stays "Confirmed" [reported by vendor from Shopify docs, Read] — [eesel](https://www.eesel.ai/blog/ecommerce-support-contact-rate)
- **US late-shipping rule:** if you cannot ship by the promised date (or within 30 days if none was given) you must offer the choice to wait or cancel for a refund [reported by vendor, check the FTC text] — [eesel](https://www.eesel.ai/blog/ecommerce-support-contact-rate)
- **Free tools named by merchants:** 17TRACK or AfterShip tracking page (free to roughly 50 to 100 shipments a month) and Shopify Inbox quick replies [Excerpt, limits unverified] — [Shopify Community](https://community.shopify.com/t/how-do-small-shopify-stores-handle-where-is-my-order-emails-without-paying-500-mo/639088)

### Inferences
- Do this first. It costs little and shrinks the largest single repeat question before any AI is involved.
- Put the guarantee steps, delivery times and cancel cut-off in one FAQ page. The same page then becomes the AI's only source of truth.

### Gaps
- No controlled test found, and no numbers at all for FAQ pages or self-serve returns at small stores.

## 6. Best free reply templates and AI instruction templates

### Takeaway
Copy the structure of Gorgias's macro list for order and refund cases, use Shopify's for tone, and use the Chatbase and Taskade guides for the AI's rules. Nothing free covered subscription cancellation well, so that one must be written from scratch.

### Cited Findings
**Reply templates**

| Link | What is in it | Best for | Missing |
|---|---|---|---|
| [Gorgias macro library](https://helpcenter.gorgias.com/en-US/macro-library-82032) [Vendor, free to read, updated 9 Mar 2026, Read] | 26 replies: shipped, not shipped, delivered but not received, no order found, cancel, edit address, replacement, full and part refund, damaged item, return steps | Closest match to a store's real inbox | Subscriptions, angry customers |
| [Shopify's 19 templates](https://www.shopify.com/blog/customer-service-email-templates) [Platform, 1 Dec 2026, Read] | Delay, damaged, unhappy with product, angry first reply, refund done, refund refused, renewal reminder | Tone, and the renewal reminder for a subscription | Address change, not received |
| [Ringly's 25 templates](https://www.ringly.io/blog/customer-service-email-templates-ecommerce) [Vendor, Read] | Returns, angry customers, exchange offer, after-hours and holiday replies | After-hours auto-reply | Subscriptions, address change, damaged item on its own, lost parcel |
| [Zendesk](https://zendesk.com/blog/tools-and-templates/customer-service-email-templates) and [Hiver](https://hiverhq.com/?p=40737) [Vendors, Excerpt only] | 34 and 70 general templates | Extra wording ideas | Not checked |

**AI agent instructions (tone, policy, hand-over)**

| Link | What it teaches |
|---|---|
| [Chatbase store instructions](https://www.chatbase.co/docs/user-guides/ecommerce/store-instructions.md) [Vendor docs, Read] | Best structure for a store. Keep rules separate from policy facts; one current copy of each policy; no promises on delivery dates or refunds; hand over cancellations, address changes, damaged or missing items, requests for a person, repeated issues |
| [Taskade support agent prompt](https://www.taskade.com/prompts/customer-support/support-agent-prompt) [Vendor, free, Oct 2026, Read] | Shortest one to copy. Six parts: who you are, what you know, tone, faults, identity check, hand-over. Say it is an AI if asked; if the answer is not in the policies, say the team will check |
| [ElevenLabs prompting guide](https://elevenlabs.io/docs/agents-platform/best-practices/prompting-guide) [Vendor docs, Read] | Written for voice, but good on putting hard rules in their own section and handing over after two failed tries |
| [Amplence n8n template](https://n8n.io/workflows/20178-answer-shopify-support-emails-with-gmail-shopify-claude-and-slack/) and [its guide](https://amplence.com/blog/n8n-shopify-customer-support-workflow) [Vendor, Read] | Full working prompt inside the workflow file. Auto-send only if type is on the list, confidence is 0.8 or more, and sender's email matches the order. Only the first message in a thread is auto-sent |
| [n8n Community candle shop thread](https://community.n8n.io/t/ai-store-support-agent-website-chat-gmail-replies-with-order-lookups-that-verify-the-customer-first/338208) [Builders, Read] | Practical safety list: never process the same email twice, stop auto-replies once a person takes over, test it by asking it to confirm a refund in writing |

### Inferences
**What a good reply to each type must contain** (my own summary, not copied; "auto" = safe to send automatically once proven, "you" = owner approves)

| Email type | Must contain | Send |
|---|---|---|
| Where is my order | Order number, current status in plain words, tracking link, expected day, what to do if it has not come by then | Auto |
| Delivered, not received | Sorry, delivery date shown, check neighbours and porch, a set day when you will act, promise to put it right | You |
| Damaged or faulty | Sorry first, ask for one photo, no blame, the choice of replacement or refund, whether to keep or bin the old one | You |
| Wrong or missing item | Own the mistake, what you are sending, when, no cost to them | You |
| How to use it / not working | One step at a time, one simple check, ask if it worked, offer the guarantee if not | Draft |
| Question before buying | Straight answer from the product facts only, the guarantee, no pressure; "I will check" if unknown | Auto for listed facts |
| Return or guarantee claim | Yes or no in line one, days left, where to send it, who pays postage, refund timing | You |
| Where is my refund | Amount, date sent, where it goes, how long banks take | You |
| Cancel order | Shipped or not, cancelled or not, refund amount and timing; if shipped, how to return it | You |
| Change address | Repeat the new address back, confirm changed or too late, next step | You |
| Code or payment problem | What went wrong, the fix, an offer to sort it by hand | Draft |
| Subscription skip, pause or cancel | Do it as asked, confirm no more charges and the date, any order already on its way, no guilt | You, fast |
| Unexpected charge | What it was, date, amount, cancel and refund option, a real name | You, same day |
| Angry, bank dispute, legal, safety | Calm sorry, repeat their problem, real name, a set time for the next update. No template tone | You only |
| Thank-you | Short, personal | You |
| Spam and notices | No reply | File away |

**Writing rules:** short plain sentences, one clear next step per email and no blame come from the [Taskade](https://www.taskade.com/prompts/customer-support/support-agent-prompt) and [Shopify](https://www.shopify.com/blog/customer-service-email-templates) pages. For buyers aged 55+ I would add (my judgement, no source tests it): the order number written out, a real name, and "reply to this email and I will read it".

**Suggested order of work, based on the evidence above:** (1) tracking page, delivery notices and one FAQ page; (2) 10 to 12 fixed replies; (3) AI sorts mail and drafts from those replies for at least two weeks; (4) auto-send only order status and simple policy questions; (5) keep money, address, damage and anger with the owner.

**Setup warning (dated):** Gmail on the web is dropping "Check mail from other accounts" in January 2027. If a store mailbox is pulled into Gmail that way, it will stop; Google suggests automatic forwarding or the Gmail phone app instead — [Google Help](https://support.google.com/mail/answer/16604719?hl=en) [Platform, Read]. eesel also warns that forwarded mail gets answered from the plain Gmail address unless a proper store mailbox is used [Vendor, Read] — [eesel](https://www.eesel.ai/blog/gmail-for-shopify-customer-service)

### Gaps
- No good free template found for cancelling, pausing or disputing a product subscription.
- Zendesk and Hiver sets were not opened.
- None of the AI instruction templates comes with proof of accuracy in a live small store.
