# Safety and rules: letting AI answer a small store's customer emails with no person checking

Researched 30 December 2026. General information, not legal advice. Source labels used below:
- **[read]** = the page or document itself was opened.
- **[excerpt]** = only seen through search-result excerpts, because the page blocked access or was not opened. Check it before quoting it word for word.
- **[vendor]** = published by a company that sells AI support or email security.

Assumed store: one owner in Australia, Shopify, one rechargeable electrical light product at $55 to $100, buyers mostly 55+ in the US and Canada, 90-day money back guarantee, 5 to 100 emails a month, and a planned $19.99 per 30 days subscription with a free first month.

## 1. What has actually gone wrong, and who was held responsible?

### Takeaway
In every case found where someone decided responsibility, the business answered for what its bot said, and "the AI did it" did not work as a defence. The money was usually small. The larger costs were lost customers, bad press and, in the worst 2026 case, stolen accounts.

### Cited Findings

**Decided by a tribunal or ombudsman**
- **Moffatt v. Air Canada (Canada, Feb 2024).** The website chatbot said the customer could book now and claim the bereavement discount back within 90 days. The real policy required asking before travel. The tribunal ordered CA$650.88 damages for negligent misrepresentation, plus $36.14 interest and $125 fees, $812.02 in total. — [Mondaq summary](https://www.mondaq.com/canada/new-technology/1427926/airline-ordered-to-compensate-a-bc-man-because-its-chatbot-provided-inaccurate-information) [excerpt]
- Air Canada argued the chatbot was "a separate legal entity responsible for its own actions". The tribunal rejected this and found the airline did not take reasonable care to make sure the bot was accurate. — [American Bar Association](https://www.americanbar.org/groups/business_law/resources/business-law-today/2024-february/bc-tribunal-confirms-companies-remain-liable-information-provided-ai-chatbot/) [excerpt]; [McCarthy Tétrault](https://www.mccarthy.ca/en/insights/blogs/techlex/moffatt-v-air-canada-misrepresentation-ai-chatbot) [excerpt]
- **Revolut (UK Financial Ombudsman, DRN-6062372, decision dated 8 January 2026).** The chatbot told a customer that 1,119 loyalty points were worth £1,119. The true value was £22.38. The bot also said the refund had been processed when it had not, and a live agent then repeated the mistake. Ruling: the customer was not entitled to the £1,119, but Revolut had misled him "not once but on several occasions" and owed £100 in total (£50 already paid plus £50 more). — [Financial Ombudsman decision](https://www.financial-ombudsman.org.uk/decision/DRN-6062372.pdf) [read]

**Not decided by a court, but reported**
- **Cursor (April 2025).** This one was email support. An AI agent signing as "Sam" told customers that only one device per subscription was allowed. No such policy existed. — [The Register](https://www.theregister.com/2025/04/18/cursor_ai_support_bot_lies/) [excerpt]
- The co-founder publicly said "We have no such policy." Customers reportedly cancelled, and the company now labels AI-written support replies. — [eWeek](https://www.eweek.com/news/cursor-ai-chatbot-hallucination-fake-policy) [excerpt]; [CX Network](https://www.cxnetwork.com/artificial-intelligence/news/chatbot-hallucination-backlash) [excerpt]; [AI Incident Database #1039](https://incidentdatabase.ai/cite/1039/) [excerpt]
- **Meta AI support assistant (31 May to 1 June 2026).** Attackers asked the bot to link a new email address to someone else's Instagram account. The bot sent the one-time code to the attacker's address, which allowed a password reset. Accounts hit included the Obama White House account. Meta said it was fixed. — [KrebsOnSecurity](https://krebsonsecurity.com/?p=73751) [read]
- **Bunnings (Australia, December 2025).** Its assistant gave a customer six steps for replacing an extension-cord plug, work that needs a licensed electrician in Queensland. Bunnings tightened its safeguards and added a notice. — [Inside Retail](https://insideretail.com.au/digital/ai/bunnings-addresses-illegal-advice-from-its-ai-chatbot-202512) [excerpt]
- **UK small business (February 2026, weak evidence).** An owner said on Reddit that a website bot was talked into an 80% discount, then an order of more than £8,000 came in. Accounts conflict on how it ended, and nobody has confirmed it independently. Use it only as an illustration. — [Vibe Graveyard](https://vibegraveyard.ai/story/uk-chatbot-80-percent-discount-refund/) [excerpt]

**What regulators say about blame**
- Utah law says it is not a defence that generative AI "made the violative statement". — [Utah SB 226, section 13-75-102](https://le.utah.gov/Session/2025/bills/enrolled/SB0226.pdf) [read]
- Canada's Competition Bureau (September 2026) said "companies cannot rely on automation or technical complexity" to escape responsibility. This was policy advice, not a new law. — [BLG summary](https://www.blg.com/en/insights/2026/10/ai-transparency-the-competition-bureau-weighs-in) [read]
- Australian commentary citing the ACCC says retailers answer for chatbot statements, including a bot that wrongly denies a refund right or over-promises one. — [Inside Retail, March 2026](https://insideretail.com.au/digital/why-retailers-cant-escape-responsibility-for-ai-chatbots-202603) [read]

### Inferences
- The two failures most likely to hurt this store are (a) inventing or misquoting the 90-day guarantee, and (b) saying "your refund has been processed" when nothing happened. Revolut shows the second one.
- Moffatt is a small-claims decision, so it does not bind other courts. Its reasoning matches what regulators say.
- A rechargeable light sits close to the Bunnings problem. Questions about wiring, dimmers, enclosed fittings or opening the battery need approved wording only.

### Gaps
- No reported 2026 court ruling was found against a small online store over an AI email reply.
- Some reports say Cursor refunded a user. This was not confirmed.
- The original Moffatt decision and the McCarthy and Register articles could not be opened, so those facts rest on excerpts.

## 2. How well do AI agents really resolve online-store emails alone?

### Takeaway
Plan for AI to finish roughly 20% to 50% of messages alone, not the 70% to 84% in adverts. No neutral, independent audit of email resolution was found, and nearly all figures come from companies that sell the tools.

### Cited Findings

**Vendor-run tests and data**
- **Best cross-vendor test found [vendor].** Gorgias tested 13 AI support tools on 212 live mid-size stores. Median handled with zero human involvement: 48%. Range: 21% to 75%. By vendor: Gorgias 64%, Intercom 42%, Zendesk 37%. Gorgias runs the test and competes in it. — [SaaStr, December 2026](https://saastr.com/how-much-of-your-customer-support-can-ai-really-resolve-the-best-get-about-70-the-median-is-48-heres-the-real-data-from-13-vendors) [read]
- Average answer quality by topic in that test, out of 100: returns policy 77.4, shipping policy 74.4, change or cancel an order 63.5, order tracking 60.1, damaged item 59.7. — [SaaStr](https://saastr.com/how-much-of-your-customer-support-can-ai-really-resolve-the-best-get-about-70-the-median-is-48-heres-the-real-data-from-13-vendors) [read]
- Results dropped over four weeks for 9 of the 10 vendors with enough history. — [SaaStr](https://saastr.com/how-much-of-your-customer-support-can-ai-really-resolve-the-best-get-about-70-the-median-is-48-heres-the-real-data-from-13-vendors) [read]
- The benchmark's own page (December 2026 refresh: 20 vendors, 302 Shopify stores, 19,650 conversations) says the most common failure was refusing to engage, such as repeated requests for order numbers or passing everything to a human. Judges rarely caught invented facts. — [Gorgias benchmark](https://evals.gorgias.com/) [read] [vendor]
- **Lower figure from real shop data [vendor].** Chatarmin looked at 131 customer shops and 2.9 million tickets (June 2025 to June 2026). AI alone closed 20.3% of the tickets it touched, and 4.9% of all tickets. — [Chatarmin](https://chatarmin.com/en/studies/ai-customer-service-benchmark) [read]
- **Marketing claims [vendor].** Intercom's Fin advertises 70% to 84% for online stores. — [Fin](https://fin.ai/learn/ecommerce-ai-scaling-resolution-rates) [excerpt]. The same company's product scored 42% in the Gorgias-run test above.
- Definitions differ. Gorgias's own product counts a conversation as resolved if no human helps within 72 hours, so a customer who gave up would count as a success. — [SaaStr](https://saastr.com/how-much-of-your-customer-support-can-ai-really-resolve-the-best-get-about-70-the-median-is-48-heres-the-real-data-from-13-vendors) [read]

**Independent or customer-side data**
- **Consistency (academic, 2024, older models).** In tau-bench, a leading model at the time finished under 50% of tasks. Its chance of getting the same retail task right eight times in a row was below 25%. — [tau-bench paper](https://export.arxiv.org/abs/2406.12045) [read]
- Newer models score higher on tau-bench retail (one listing shows 86% for a single try), but all 25 results on that list are self-reported and none are verified. — [llm-stats](https://llm-stats.com/benchmarks/tau-bench-retail) [excerpt]
- Nearly one in five people who used AI customer service got no benefit, a failure rate almost four times that of AI use in general. — [Qualtrics](https://www.qualtrics.com/articles/news/ai-powered-customer-service-fails-at-four-times-the-rate-of-other-tasks/) [excerpt] (survey company that also sells customer-experience software)
- 87% of 3,566 customers surveyed said access to a human is essential when a company uses generative AI for service. — [Gartner, August 2026](https://www.gartner.com/en/newsroom/press-releases/2026-08-04-gartner-survey-finds-87-percent-of-customers-say-companies-using-genai-for-customer-service-must-provide-access-to-a-human-agent0) [excerpt]
- Only 27% would try a chatbot again after a bad experience. — [Gartner, September 2026](https://www.gartner.com/en/newsroom/press-releases/2026-09-02-gartner-finds-only-27-percent-of-customers-would-try-a-chatbot-again-after-a-negative-experience) [excerpt]
- Only 4% of 275 service leaders said their AI projects reached the return they expected. — [Gartner, November 2026](https://www.gartner.com/en/newsroom/press-releases/2026-11-04-gartner-survey-reveals-just-4-percent-of-customer-service-leaders-have-achieved-the-expected-roi-of-their-ai-initiatives) [excerpt]

### Inferences
- At 100 emails a month, even the good half-automated result leaves about 50 emails for the owner, under 2 a day. If the owner approved every single reply, that would still be only about 3 a day. The time saved by removing the last check is small, so the risk is hard to justify for refunds, address changes and complaints.
- AI does best on questions with a written answer (returns policy, shipping policy). It does worse on anything that needs a lookup or an action, or involves a damaged item.
- Results drift. A monthly read of a sample of sent replies is sensible.

### Gaps
- The Gorgias tests used website chat with anonymous shoppers, not email. No equivalent email-only test was found.
- No data was found for stores this small, or for shoppers aged 55+.

## 3. Email-specific dangers and the recommended controls

### Takeaway
Anyone can write to the inbox, so every email must be treated as untrusted. The strongest protection is limiting what the AI is able to do, not writing better instructions for it. It can look up and reply, but it should not move money, change an address or change an account by itself.

### Cited Findings

**Hidden instructions in an email (prompt injection)**
- An academic study tested real email AI apps. Plain "ignore your instructions" attacks worked 4.58% to 8.13% of the time. Attacks that faked a mailbox problem worked 73.54% of the time in 480 trials. All 63 apps tested were hijacked, in under two attempts on average. — [Wu et al., arXiv 2507.02699, revised September 2026](https://arxiv.org/abs/2507.02699) [read]
- OWASP's 2026 guidance says no single control is enough. It recommends:
  - giving the AI the least access possible
  - putting money and account actions behind fixed code rules
  - stripping invisible characters
  - labelling outside content as untrusted
  - getting human confirmation before anything irreversible or visible to outsiders, showing the exact message or action rather than a summary
  - never combining untrusted input, private data and outside actions in one agent without approval for each action
  — [OWASP LLM01:2026](https://genai.owasp.org/llm2026/llm012026-prompt-injection/) [read]

**A fake sender asking about someone else's order, or changing contact details**
- After the Meta incident, the Cloud Security Alliance recommended: treat any bot that can change contact details as a privileged system, block the change in the software itself (not just in the AI's instructions), confirm through the contact method already on file, limit the rate of actions, and keep a log. The note is marked preliminary. — [CSA, June 2026](https://labs.cloudsecurityalliance.org/research/csa-research-note-ai-support-bot-identity-bypass-20260603/) [read]

**Address-change fraud**
- "Changing the shipping address on an order after checkout voids the Shopify Protect coverage for that order." — [Shopify Help](https://help.shopify.com/en/manual/payments/shop-pay/shopify-protect/considerations) [read]

**Reply loops and being used to spam others**
- The internet standard for automatic replies says:
  - never reply to a blank return address
  - do not reply to mail marked as automatic
  - mark your own replies as automatic ("Auto-Submitted: auto-replied")
  - limit repeat replies to the same sender (it suggests 7 days for away-type notices)
  — [RFC 3834](https://www.rfc-editor.org/rfc/rfc3834.txt) [read]
- Attackers used automatic "ticket received" emails from more than 100 companies' Zendesk accounts to flood victims, because those systems replied to unverified addresses. — [KrebsOnSecurity, October 2025](https://krebsonsecurity.com/2025/10/email-bombs-exploit-lax-authentication-in-zendesk/) [excerpt]. A new wave followed in January 2026. — [Malwarebytes](https://www.malwarebytes.com/blog/news/2026/01/spammers-abuse-zendesk-to-flood-inboxes-with-legitimate-looking-emails-but-why) [excerpt]

**Chargebacks**
- Shopify says the evidence deadline is typically 7 to 21 days after filing, and nothing can be added afterwards. Shopify Payments sends basic order data on the due date, but weak cases can be accepted automatically if the owner does nothing. — [Shopify Help](https://help.shopify.com/en/manual/payments/chargebacks/resolve-chargeback) [read]

**Safety reports**
- Similar products do get recalled:
  - **Energizer rechargeable lanterns, January 2026:** about 4,100 units, after one overheating report and no injuries. — [CPSC](https://cpsc.gov/Recalls/2026/Energizer-Recalls-Rechargeable-Lanterns-Due-to-Overheating) [excerpt]
  - **Good Earth rechargeable lights, 2024:** more than 1.2 million units, one death. — [CPSC](https://www.cpsc.gov/Recalls/2024/Good-Earth-Lighting-Recalls-More-than-1-2-Million-Rechargeable-Integrated-Lights-to-Due-to-Fire-and-Burn-Hazards-One-Death-Reported) [excerpt]

### Inferences
Practical control list for this store. These are recommendations built from the findings above, not quotes:
1. **Check the sender before sharing anything about an order.** The "from" address must match the order and pass the mail provider's sender checks. Knowing an order number is not enough. If it does not match, reply only to the email address already on the order.
2. **Never put a full address, phone number or payment detail in a reply.**
3. **Give the AI read-only access to orders.** Refunds, cancellations of paid orders, discounts and address edits need the owner's click.
4. **Use approved text only** for the guarantee, shipping times, charging, and wattage or fitting questions. If the answer is not in the approved text, pass it to the owner.
5. **Never let it say something was done unless Shopify confirms it was done.**
6. **Stop loops.** Skip automatic mail, bounces, newsletters and "no-reply" senders. Cap automatic replies, for example at 2 per conversation per day, and set a total daily cap.
7. **Use a plain word-match for danger words that runs before the AI:** smoke, fire, burn, burnt, hot, melted, swollen, sparks, shock, injury, hospital, plus lawyer, chargeback, bank, dispute. A match alerts the owner at once and stops normal AI replies.
8. **Any request for a person goes to a person.**
9. **Keep a log, and one switch that turns all auto-sending off.**
10. **Start in draft mode.** Turn on auto-send one email type at a time once the drafts have been right for a while.

### Gaps
- No reliable figures were found on how often small stores face address-change or refund fraud by email.
- CPSC and Energizer recall pages could not be opened directly. Figures come from excerpts of those pages.

## 4. Which rules matter for this store?

### Takeaway
There is no US federal "click-to-cancel" rule in force, but the older federal law (ROSCA) and a growing set of state, city and Canadian rules still require easy cancelling. Labelling every AI reply as AI covers the bot disclosure laws found. A safety complaint can start a 24-hour reporting clock in the US and a 2-day clock in Canada and Australia.

### Cited Findings

**Subscriptions: US federal**
- **Click-to-cancel rule: not in force.** A court struck it down on 8 July 2025. The FTC restarted the process with an early-stage notice in March 2026, and comments closed 13 April 2026. — [Federal Register, 13 March 2026](https://www.federalregister.gov/documents/2026/03/13/2026-04952/rule-concerning-the-use-of-prenotification-negative-option-plans) [excerpt]. The FTC's own page lists no proposed rule after that. — [FTC rule page, checked 30 December 2026](https://www.ftc.gov/legal-library/browse/rules/negative-option-rule) [read]
- **ROSCA: in force.** Online sellers must show the key terms before taking card details, get clear consent before charging, and give a simple way to stop charges. — [15 U.S.C. 8403](https://www.law.cornell.edu/uscode/text/15/8403) [read]
- **Active enforcement, and it mentions chatbots.** In the Rocket Money case (announced 10 December 2026, $27.5 million), the order says that for online cancelling "in no event shall a consumer be required to interact with a live or virtual representative (such as chatbot) to cancel if the consumer did not do so to consent". It binds only Rocket Money but shows what the FTC expects. — [FTC order, section VI](https://www.ftc.gov/system/files/ftc_gov/pdf/2323024-ProposedOrderConsent-RM.pdf) [read]; [FTC press release](https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-states-take-action-against-rocket-money-over-deceptive-savings-claims-hard-cancel-subscriptions) [excerpt]

**Subscriptions: states, city and Canada**
- **California.** Needs clear consent (keep proof at least 3 years, or 1 year after the contract ends if longer), online cancelling through a button or link or a ready-to-send email, a yearly reminder, and 7 to 30 days' notice of a price change. A free-trial reminder, 3 to 21 days before the end, applies only to trials longer than 31 days. — [Cal. Bus. & Prof. Code 17602](https://codes.findlaw.com/ca/business-and-professions-code/bpc-sect-17602/) [read; unofficial copy, the official site was blocked]
- **New York City (from 1 October 2026).** Cancelling must be as simple as signing up. Fines run from $525 to $3,500 per violation. Trial notices apply to trials longer than one month. — [Skadden](https://www.skadden.com/insights/publications/2026/09/new-york-citys-click-to-cancel-rule) [read]
- **Maryland (from 1 June 2026).** Notice is needed before a free trial longer than 14 days ends, so a free first month is covered. — [ZwillGen](https://www.zwillgen.com/auto-renewal/auto-renewal-update-legal-landscape-imposes-complex-obligations-subscription-businesses/) [read]
- **Connecticut (from 1 July 2026).** Yearly reminders, and a clear "cancel" request must be processed immediately. — [ZwillGen](https://www.zwillgen.com/auto-renewal/auto-renewal-update-legal-landscape-imposes-complex-obligations-subscription-businesses/) [read]
- Colorado, Massachusetts, New York State, Maine and Arkansas also have new or updated rules. — [ZwillGen](https://www.zwillgen.com/auto-renewal/auto-renewal-update-legal-landscape-imposes-complex-obligations-subscription-businesses/) [read]
- **Quebec (from 12 September 2026).** Written notice 2 to 10 days before any free trial ends, whatever its length, and an easy-to-find online cancel button for certain online subscriptions. — [Éducaloi](https://educaloi.qc.ca/en/legal-news/online-subscriptions-youre-allowed-to-change-your-mind/) [read]
- **Visa (worldwide since April 2020).** For free trials, including physical goods, send an email or text reminder with a cancel link at least 7 days before the first charge, and offer online cancelling. — [Visa](https://usa.visa.com/content/dam/VCOM/global/support-legal/documents/visa-new-subscription-rules-flier.pdf) [read]. A bank summary of card network rules gives a window of 3 to 7 days before the trial ends. — [TD](https://www.td.com/ca/en/business-banking/documents/pdf/PCN_Updates_for_Subscription_Merchants.pdf) [excerpt]

**Telling people it is AI**
- **Maine.** Using an AI chatbot or other computer technology in trade in a way that may make a reasonable consumer think it is a human is illegal unless they are clearly told. — [10 M.R.S. 1500-DD](https://legislature.maine.gov/statutes/10/title10sec1500-DD.html) [excerpt]
- **New Jersey.** A bot used in selling or advertising merchandise must say so clearly at the start. Fines are $2,500, then $5,000, then $10,000. — [P.L. 2019, c. 486](https://pub.njleg.gov/bills/2018/PL19/486_.HTM) [read]
- **Utah.** Must say it is AI if the customer clearly asks. Saying so at the start and throughout gives protection. Fines up to $2,500 per violation. — [Utah SB 226](https://le.utah.gov/Session/2025/bills/enrolled/SB0226.pdf) [read]
- **California.** Bans using a bot to knowingly mislead someone about it being a bot in order to push a sale. Disclosing it removes the liability. — [Section 17941](https://codes.findlaw.com/ca/business-and-professions-code/bpc-sect-17941/) [read]; [DLA Piper](https://www.dlapiper.com/insights/publications/2026/01/ai-disclosure-laws-on-chatbots-are-on-the-rise-key-takeaways-for-companies) [read]
- **Newer laws.** Bloomberg Law counted 15 states with chatbot laws by July 2026, 10 of them signed in 2026. — [Bloomberg Law](https://news.bloomberglaw.com/artificial-intelligence/ai-chatbot-laws-are-emerging-as-a-hot-ticket-item-for-states) [read, partly paywalled]. Several of the new ones, such as Oregon's and Washington's (both from 1 January 2027), are aimed at companion bots. — [Orrick](https://www.orrick.com/en/Insights/2026/04/2026-State-Chatbot-Laws-Key-Provisions-and-Regulatory-Trends) [read]
- **Colorado.** The 2024 AI Act was repealed. Its replacement (from 1 January 2027) covers automated decisions with major consequences, so it looks unlikely to reach order emails. — [Skadden](https://www.skadden.com/insights/publications/2026/06/colorado-repeals-and-replaces-its-ai-act) [excerpt]

**Truthful statements**
- **US.** The FTC's position is that there is "no AI exemption" from existing law. — [FTC, September 2024](https://www.ftc.gov/news-events/news/press-releases/2024/09/ftc-announces-crackdown-deceptive-ai-claims-schemes) [excerpt]
- **Canada.** Existing rules on false or misleading claims apply to chatbot answers, and an "AI" label does not fix a false statement. — [BLG](https://www.blg.com/en/insights/2026/10/ai-transparency-the-competition-bureau-weighs-in) [read]
- **Australia.** The Australian Consumer Law extends to conduct outside Australia by Australian companies, citizens and people ordinarily resident there. An Australia-based owner should assume its misleading-conduct rules can apply to emails sent to US and Canadian buyers. — [Section 5, Competition and Consumer Act](https://www.australiancompetitionlaw.org/legislation/provisions/2010cca5.html) [read; unofficial copy]
- **Australia, coming.** New rules on unfair trading and subscription contracts start 1 July 2027. — [Treasury, 2 July 2026](https://ministers.treasury.gov.au/ministers/andrew-leigh-2025/media-releases/unfair-trading-tricks-and-traps-be-banned) [excerpt]; [Clayton Utz](https://www.claytonutz.com/insights/2026/october/dark-patterns-drip-pricing-and-dodgy-subscriptions-australia-s-new-unfair-trading-practices-act-explained) [excerpt]

**Product safety reporting**
- **US.** Manufacturers, importers, distributors and retailers must report to the CPSC within 24 hours of getting reportable information. If unsure, they may investigate for up to 10 working days. No injury is needed. — [CPSC](https://www.cpsc.gov/Business--Manufacturing/Recall-Guidance/Duty-to-Report-to-the-CPSC-Your-Rights-and-Responsibilities) [read]
- **Canada.** Manufacturers, importers and sellers must report an incident to Health Canada within 2 days. Manufacturers and importers must also send a full written report within 10 days. — [Health Canada](https://www.canada.ca/en/health-canada/services/consumer-product-safety/legislation-guidelines/acts-regulations/canada-consumer-product-safety-act/industry/guide-mandatory-reporting-section-14.html) [excerpt]
- **Australia.** Suppliers must report within 2 days of learning of a death or serious injury or illness, including overseas incidents and some near misses. — [ACCC Product Safety](https://www.productsafety.gov.au/business/make-a-mandatory-report/when-you-must-report-an-incident) [excerpt]

**Card disputes**
- The date shown in the Shopify admin is the one that counts, typically 7 to 21 days. — [Shopify Help](https://help.shopify.com/en/manual/payments/chargebacks/resolve-chargeback) [read]
- Card network limits are usually quoted as longer: cardholders generally have about 120 days to dispute, and Visa allows the merchant's side about 30 days. — [Chargeflow](https://www.chargeflow.io/blog/visa-chargeback-dispute-rules-fees-time-limit) [excerpt] [vendor]

### Inferences
- **One label covers the bot laws found.** Put a line at the top of every automatic reply, such as: "This reply was written by our AI assistant. Reply PERSON and [owner] will answer you."
- **One trial reminder can cover the rules found.** Sent exactly 7 days before the first charge, with the price, the date and a cancel link, it fits Visa (7 days or more), the bank summary (3 to 7 days) and Quebec (2 to 10 days). Maryland's exact window was not confirmed. Check this with the payment provider.
- **Cancelling must not depend on the AI.** Offer a cancel link that works by itself. If someone emails "cancel", process it and confirm it. Do not argue or make them chat first.
- **Hot, smoking or burning product emails are the one type where a missed email could break the law.** They need an alert to the owner's phone, not a daily summary.

### Gaps
- Whether an Australian owner whose supplier ships straight to US buyers counts as the "importer" or "retailer" for the CPSC was not settled. The safe assumption is that the duty applies. Ask a product-safety lawyer.
- Canada's anti-spam law (CASL) has exemptions for some service messages, but the exact wording could not be confirmed because the official page was blocked. Keep marketing out of support replies until it is checked.
- Ontario's new consumer law was not confirmed as in force. Quebec's French-language rules were not researched.
- No FTC guidance from 2026 specific to customer-service AI was found.
- The current civil penalty amounts for late CPSC reports were not confirmed.
- California's proposed update to its bot law (AB 410) appears to have stalled in 2025. This was not confirmed for late 2026.

## 5. Gmail limits and Shopify customer data rules

### Takeaway
Gmail's limits are far above this store's volume, so they matter only if a reply loop starts. Shopify changed its rules on 10 December 2026: a newly built custom app must now have customer data access switched on before it can read customer details.

### Cited Findings
- **Google Workspace.** 2,000 messages a day per user (500 on a trial account) and 3,000 external recipients a day, counted over a rolling 24 hours. Going over stops sending for up to 24 hours, and accounts can be suspended. Vacation replies count toward the limit. — [Google Workspace](https://knowledge.workspace.google.com/admin/gmail/gmail-sending-limits-in-google-workspace) [read]
- **Shopify custom apps made on or after 10 December 2026.** They must be granted "protected customer data" access or requests are refused. The owner turns it on in the Dev Dashboard under Settings, then Access requests. It is granted immediately, with no review. Older apps keep their access. — [Shopify changelog](https://shopify.dev/changelog/posts/new-custom-apps-must-enable-access-to-protected-customer-data) [read]
- **Two levels.** Level 1 covers customer and order data. Level 2 adds name, email, phone and address. — [Shopify changelog](https://shopify.dev/changelog/posts/new-custom-apps-must-enable-access-to-protected-customer-data) [read]
- **Level 1 duties.** Use the least data needed, say what it is used for, delete it when no longer needed, encrypt it, and allow opt-out from automated decisions that might have legal or significant effects. — [Shopify docs](https://shopify.dev/docs/apps/launch/protected-customer-data) [read]
- **Level 2 duties.** Limit staff access, use strong passwords, keep an access log and have a plan for security incidents. — [Shopify docs](https://shopify.dev/docs/apps/launch/protected-customer-data) [read]
- Custom apps created inside a store's own admin can read level 2 data only if the store's plan includes it. — [Shopify docs](https://shopify.dev/docs/apps/launch/protected-customer-data) [read]

### Inferences
- 100 emails a month is about 3 a day, well under 1% of Gmail's daily limit. A self-set cap of around 30 automatic replies a day would stop a loop long before Google does.
- Ask only for the data needed: orders, shipping status, and the customer's email for matching. Leave out phone and address if possible.

### Gaps
- The daily limit for a free Gmail account (not Workspace) was not confirmed.
- Shopify's terms on sending customer data to an outside AI model were not checked. The page read says nothing about AI training.
- Which Shopify plans include level 2 data for admin-made apps was not confirmed.

## 6. Final table: what to automate

### Takeaway
Fully automate only what is written down, reversible and harmless if wrong. Put a limit on anything tied to one person's order. Send money, safety, legal and upset-customer emails to the owner.

### Cited Findings
The reasons below rest on the sources in sections 1 to 5. The sorting itself is a recommendation.

| Email type | Decision | Reason |
|---|---|---|
| Shipping times, countries served, "do you ship to Canada?" | Automate fully | Fixed written answer. Shipping policy was among the best-scoring topics (74 out of 100). |
| "What is your guarantee or return policy?" | Automate fully, exact approved text only | Best-scoring topic (77 out of 100), but a misquoted policy is what cost Air Canada. |
| Basic product use: charging, how long it lasts, how to turn it on | Automate fully, approved text only | Low risk if the answer is written down. If it is not in the text, send to a person. |
| "We got your email" notice | Automate with a limit | Safe wording, but send it once per sender and never to automatic mail, or it can loop or be used to spam others. |
| Spam, newsletters, bounces, out-of-office replies | Automate fully: no reply | Replying causes loops. The email standard says not to. |
| "Where is my order?" | Automate with a limit | Reply only if the sender matches the order email. Give status and tracking only. This topic scored just 60 out of 100. |
| Tracking stuck, or parcel marked delivered but not received | Send to a person | Likely to end in a refund, resend or chargeback. |
| Starting a return inside 90 days | Automate with a limit | AI can send the standard steps. It must not promise an amount or say a refund is done. |
| Refund request | Send to a person: AI drafts, owner clicks | Real money, and a false "refund processed" is what went wrong at Revolut. |
| Discount or price-match request | Automate with a limit | Fixed reply using current public offers only. The AI must not be able to create codes. |
| Cancel a paid order before it ships | Send to a person, with an instant alert | Time matters and it moves money. A fake sender could cancel someone else's order. |
| Change delivery address | Send to a person | Known fraud route, and it cancels Shopify Protect cover on that order. Confirm through the email on the order. |
| Change the email or phone on an account | Send to a person | This is how the Meta accounts were stolen in 2026. |
| Cancel the subscription | Automate with a limit | Must be easy and fast. Offer a cancel link that needs no AI. If emailed from the matching address, cancel, confirm, no arguing. |
| Free-trial-ending reminder | Automate fully | Required by Visa, Quebec and Maryland. Fixed text with price, date and cancel link, 7 days before the charge. |
| Disputed subscription charge, "I never agreed to this" | Send to a person | Consent has to be proven, and it is an early sign of a chargeback. |
| Damaged, faulty or wrong item | Send to a person: AI may ask for a photo | One of the weakest topics (60 out of 100), and a fault may be a safety issue. |
| Hot, smoke, burning smell, swollen battery, shock, fire, injury | Send to a person at once, phone alert | Can start a 24-hour US or 2-day Canadian or Australian reporting clock. Only a fixed "stop using it, a person is contacting you" message may go out. |
| Wiring, dimmers, enclosed fittings, opening the bulb | Approved text only, otherwise a person | Wrong electrical advice can hurt someone. See Bunnings. |
| Will it run or back up medical equipment? | Send to a person, or one fixed approved answer | A wrong answer could be dangerous. This is a judgement, not a sourced finding, and matters with older buyers. |
| Chargeback, bank or card dispute | Send to a person the same day | Deadline is typically 7 to 21 days, and nothing can be added after it. |
| Lawyer, regulator, press, or "delete my data" | Send to a person | Legal effect, and any wrong statement counts against the store. |
| Angry customer, or anyone asking for a human | Send to a person | 87% of customers say access to a human is essential. |
| Email containing odd instructions, hidden text or a link to click | Send to a person, no AI reply | Such attacks beat all 63 email AI apps tested. |
| "Am I talking to a robot?" | Automate fully: answer yes, and offer a person | Utah requires an honest answer. Better to label every reply from the start. |

### Inferences
- **Best fit for this store:** AI drafts everything, and auto-sends only the "automate fully" rows at first. Add the "with a limit" rows one at a time. At about 3 emails a day at most, the owner's checking load stays small.
- **A truly 100% automatic setup is not recommended here.** The product is electrical, the buyers are older, refunds are real money, and safety emails can carry a legal deadline.

### Gaps
- The caps suggested in these notes (2 replies per conversation, 30 a day) are sensible starting points, not published standards.
