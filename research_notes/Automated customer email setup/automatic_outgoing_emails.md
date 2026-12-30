# Automatic outgoing emails and self-serve pages for a small Shopify Basic store

Checked 30 December 2026. Prices are USD. Pages were read through a web-fetch tool that summarises them, so anything about to be paid for should be glanced at once on the live page. "Vendor" marks a company that sells the thing it is describing.

## 1. Which emails does Shopify send by itself, and which marketing automations are included on Basic?

### Takeaway
Order, shipping, out-for-delivery, delivered, refund and cancel emails are built in and free. Sales emails (abandoned checkout, abandoned cart, browse, welcome, thank-you, win-back) come from the free Shopify Messaging app, with 10,000 free emails a month on Basic, but each one has to be switched on by hand.

### Cited Findings

**Service emails (notifications)**
- Order confirmation is sent when a customer places an order. — [Shopify Help: customer notifications](https://help.shopify.com/en/manual/fulfillment/setup/notifications/customer-notifications)
- Shipping confirmation, shipping update, refund and cancellation emails go out unless the owner unticks "Notify customer" (or the matching box) while doing the action. — [Shopify Help](https://help.shopify.com/en/manual/fulfillment/setup/notifications/customer-notifications)
- "Out for delivery" and "Delivered" are managed in Settings > Notifications > Customer notifications. They fire on tracking events from the carrier or a fulfillment app, so they depend on the carrier sending those events. — [Shopify Help](https://help.shopify.com/en/manual/fulfillment/setup/notifications/customer-notifications)
- Shop app tracking notices are separate; the merchant cannot edit them or turn them off. — [Shopify Help](https://help.shopify.com/en/manual/fulfillment/setup/notifications/customer-notifications)

**Shopify Messaging (formerly Shopify Email): price**
- Available on Basic, Grow, Advanced and Plus. 10,000 free emails at the start of every month. — [Shopify Help: email pricing](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/pricing)
- After that, $1 per 1,000 extra emails (up to 300,000), then $0.65 per 1,000. — [Shopify Help: email pricing](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/pricing)
- Automations count toward the 10,000. Abandoned checkout emails "are always free and don't count towards the monthly limit." — [Shopify Help: email pricing](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/pricing)
- Requires installing the app and having Shopify Network Intelligence enabled in privacy settings. — [Shopify Help: Messaging pricing](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/pricing)

**Ready-made automations** (all from [Shopify Help: create a marketing automation](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations/create); the page lists no plan limits)

| Template | Who gets it |
|---|---|
| Recover abandoned checkout | Started checkout, did not finish |
| Recover abandoned cart | Added to cart, did not start checkout |
| Convert abandoned product browse | Viewed a product, left |
| Welcome new subscribers (single email, or a discount series of up to 4 emails) | Signed up by form; the series also covers sign-ups at checkout |
| Thank customers after they purchase | After first and second purchase |
| Upsell after first purchase | After first purchase |
| Win back customers | A set time after the last order |
| Birthday, VIP | Optional extras; not needed here |

- How to turn one on: Apps > Messaging > Automations > Create automation > pick template > Send test > Turn on. — [Shopify Help](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations/create)
- Automations go only to people subscribed to marketing. The one exception is the abandoned checkout email, where the "To" field can be changed to "All customers." — [Shopify Help](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations/create)
- The newer abandoned checkout automation is not on by default for stores moving from the old setting: it needs "Turn on automation," and the change is permanent. A second abandoned checkout automation defaults to a 10-hour wait; the wait can be changed in Flow. — [Shopify Help: migrate abandoned checkout](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/migrate-abandoned-checkout)

**Review requests (not a Shopify Messaging template)**
- Judge.me's Free plan sends automatic review request emails, switched on at install. The default trigger is "Fulfilled," and the wait can be set from 0 to 365 days. The "Delivered" trigger needs the paid Awesome plan. — [Judge.me help (vendor)](https://judge.me/help/en/articles/8379844-automatic-review-request-emails)
- Reminder emails also need the Awesome plan. — [Judge.me help (vendor)](https://judge.me/help/en/articles/11792628-automatic-review-request-reminder-emails)
- Free plan is "Forever Free"; Awesome is $15/month. Rated 5.0 from 52,089 reviews. — [Shopify App Store: Judge.me](https://apps.shopify.com/judgeme)

### Inferences
- 10,000 free emails is far above what 10 to 160 orders a month will use, so the realistic Messaging cost is $0.
- Because Judge.me Free counts from "Fulfilled," the wait should be delivery time plus use time. About 21 days is a sensible start for a home product; this is a judgement, not a sourced figure.

### Gaps
- No Shopify page found that says whether abandoned checkout is already on in a brand-new store. The owner should check Messaging > Automations.
- No free-tier monthly cap on Judge.me requests was found; the App Store listing says "unlimited," which is a vendor claim.
- Canadian anti-spam rules were not researched. Sending abandoned checkout emails to "All customers" (non-subscribers) in Canada should be checked first.

## 2. What does Shopify Flow offer on Basic?

### Takeaway
Flow is free on Basic. It is good for alerts to the owner. It can email customers only through Shopify Messaging and only if they are marketing subscribers, so it is not a way to send service emails to everyone.

### Cited Findings
- "Shopify Flow is a free app available on the Basic, Grow, Advanced, and Plus plans." Basic cannot use the "Send HTTP Request" action, and usage limits vary by plan. — [Shopify Help: Flow](https://help.shopify.com/en/manual/shopify-flow)
- Basic was added on 26 July 2023; older forum posts saying otherwise are out of date. — [Shopify Changelog](https://changelog.shopify.com/posts/shopify-flow-now-available-to-basic-plan)
- "Send internal email" works in any workflow, but the address cannot be filled in from the order or customer. Shopify says it is best for staff. — [Shopify Help: Send internal email](https://help.shopify.com/en/manual/shopify-flow/reference/actions/send-email)
- "Send marketing email" (Shopify Messaging connector) goes to customers subscribed to email marketing. — [Shopify Help: Flow app connectors](https://help.shopify.com/en/manual/shopify-flow/reference/connectors/apps)
- Merchants report the error "Customer not subscribed to marketing" when trying to use Flow for service emails. — [Shopify Community (forum)](https://community.shopify.com/t/shopify-flow-email-error-customer-not-subscribed-to-marketing-need-alternative-solution/570799)

### Inferences
- Useful owner alerts: high-risk order, order unfulfilled after 2 days, return requested, low stock.
- Instructions every buyer must see belong in the order or shipping confirmation template, because those are not limited to marketing subscribers.

### Gaps
- Exact Flow usage limits on Basic were not found.

## 3. Self-serve returns, order status page, order editing, customer accounts

### Takeaway
Basic includes an order status page, customer accounts, and return and cancel requests. The owner still approves every request. Customers changing their own address or items is not built in as far as could be found; that needs an app.

### Cited Findings
- Order status page: customers can see shipment status and updates without contacting the store, with live location for supported carriers, once tracking numbers are added. It is edited in the checkout and accounts editor. — [Shopify Help: order status page](https://help.shopify.com/en/manual/fulfillment/setup/order-status-page)
- Self-serve returns and cancellations, how to turn on: Settings > Customer accounts > Order actions > Manage > settings icon > turn on Return, Cancel or both > Save. If there is no Order actions section, use the "Self-serve returns and cancellations" switch on the same settings page. — [Shopify Help: self-serve setup](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns/setup)
- On plans below Advanced it applies to all markets at once. It needs the new customer accounts; legacy accounts do not show the options. — [Shopify Help: self-serve setup](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns/setup)
- "You review and decide on every request." A cancel request does not change the order by itself, and cancelling a subscription order does not cancel the subscription. — [Shopify Help: self-serve setup](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns/setup)
- Return and cancellation rules are set in Settings > Policies. — [Shopify Help: return rules](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/return-rules)
- Sign-in links: Settings > Customer accounts > Sign-in links > Show sign-in links. In the account, customers can view orders, request returns if enabled, edit their profile and update a subscription's payment method. — [Shopify Help: manage customer accounts](https://help.shopify.com/en/manual/customers/customer-accounts/manage)
- A forum thread says customers cannot modify an order themselves by default. — [Shopify Community (forum)](https://community.shopify.com/t/how-can-customers-modify-or-cancel-their-orders/213260/1). Third-party apps sell this, for example [Order Undo](https://apps.shopify.com/order-undo) and [SelfServe Order Editing](https://apps.shopify.com/selfserve-order-editing).

### Inferences
- With up to 160 orders a month, address changes will be few. Skip a paid editing app and add a line to the order confirmation: "Need to change your address? Reply within 12 hours."
- For customers aged 55+, sign-in is a hurdle (new accounts use a code sent by email). The tracking link in the shipping email matters more than the account page.

### Gaps
- No official Shopify page was found stating that customers can or cannot edit orders natively in late 2026.
- The order status help page does not list plan availability; no plan restriction was seen.

## 4. Tracking and delivery notices: built-in versus apps

### Takeaway
Start with Shopify's own notices. Add an app only if the carrier's tracking does not feed Shopify properly (common with overseas shipping). Track123 has the best small-store terms found: free to 50 orders, then $9 for 300.

### Cited Findings

| App | Free limit | Next tier | Emails on the free plan? | Rating | Source |
|---|---|---|---|---|---|
| Shopify built-in | No app or order limit seen | none | Yes | n/a | [Shopify Help](https://help.shopify.com/en/manual/fulfillment/setup/notifications/customer-notifications) |
| Track123 | 50 orders/mo | $9 for 300, then $0.05 each | Yes, "Shopify native email notification" | 4.9 (1,764) | [App Store](https://apps.shopify.com/track123) |
| 17TRACK | 50 shipments/mo | $9 for 200 | Not confirmed; "Email notifications" first listed on the $9 tier | 4.9 (4,687) | [App Store](https://apps.shopify.com/17track) |
| CWILL (formerly ParcelPanel) | 20 orders/mo | $11 for 200, then $0.05 each | Not listed until the $11 tier | 4.9 (3,228) | [App Store](https://apps.shopify.com/parcelpanel) |
| AfterShip | 50 tracked shipments, 3 returns/mo | $11 for 100, extras at 1.3x unit price | Not listed | 4.6 (1,535) | [App Store](https://apps.shopify.com/aftership) |

**How much this cuts "where is my order" messages**
- An average of about 18% of incoming ecommerce support requests, up to 30% for some brands, is quoted from Gorgias (vendor) merchant data. Seen in search results only; the original was not opened. A [ClickPost (vendor) review](https://www.clickpost.ai/en-us/blog/wismo-statistics) says no primary study publishes a verified share, and that the popular 40% figure traces back to a peak-season Forrester number.
- Claimed reductions from proactive notices run from 20-30% (relayed by [AfterShip, vendor](https://www.aftership.com/blog/aftership-vs-narvar-malomo-wismo-reduction)) to about 40% ([ShippyPro, vendor](https://www.shippypro.com/blog/en/wismo-what-it-means?hsLang=fr)). None is independent, and both were read as search excerpts only.

### Inferences
- The emails that cut these messages are the shipping confirmation with a working tracking link, then out for delivery, then delivered. Stating the delivery window in the order confirmation covers the quiet days before tracking moves.
- At 51 to 160 orders a month, Track123 at $9 is the cheapest tier with room to spare (17TRACK's $9 tier stops at 200; CWILL is $11).

### Gaps
- No independent study of the reduction was found. Do not promise a percentage.
- Which carriers send "out for delivery" and "delivered" events to Shopify was not checked.

## 5. Klaviyo, Omnisend and others at a small list size

### Takeaway
Both have free plans capped at 250 people and 500 emails a month, which this store would outgrow quickly. Shopify Messaging gives 20 times the emails for free. Neither is worth paying for at this size unless the owner needs service-type emails to non-subscribers or finer targeting.

### Cited Findings
- Klaviyo Free: "Up to 250 active profiles and 500 emails per month." Email plan from $20/month. — [Klaviyo pricing (vendor)](https://www.klaviyo.com/pricing)
- Klaviyo at 501-1,000 profiles is reported at $30/month ([dev.to post](https://dev.to/2gelbuy/klaviyo-pricing-2026-plans-costs-and-value-1hb)) and at 1,001-1,500 at $45/month ([Charle, agency](https://www.charle.co.uk/articles/klaviyo-pricing/)). Neither was confirmed on Klaviyo's own page.
- Omnisend Free: 500 emails a month to at most 250 contacts. Standard starts at $16/month, with emails equal to 12 times billable contacts. Pro starts at $59/month. — [Omnisend support (vendor)](https://support.omnisend.com/en/articles/3533018-omnisend-pricing-plans-2026)
- The Omnisend pricing page was showing a 30%-off promotion for paying 3 months upfront ($11.20/month instead of $16 for 500 contacts), so a price seen today may be temporary. — [Omnisend pricing (vendor)](https://www.omnisend.com/pricing/)
- Omnisend's Free plan includes "pre-built ecommerce workflows"; custom workflows are listed as paid on the pricing page. — [Omnisend pricing (vendor)](https://www.omnisend.com/pricing/). This sits awkwardly with its support page, which says Free can "use all Omnisend features."
- Forum users say Klaviyo can mark a flow email as transactional so it reaches people who did not opt in to marketing. — [Shopify Community (forum)](https://community.shopify.com/t/shopify-flow-email-error-customer-not-subscribed-to-marketing-need-alternative-solution/570799)

### Inferences
- Move to Klaviyo or Omnisend when one of these is true: the store has several products and wants different emails per buyer type; it needs a custom service email to every buyer; or email already earns enough each month that $20-45 is trivial.
- Running two tools at once risks double abandoned-cart emails. Pick one.

### Gaps
- Klaviyo's tier prices above 500 profiles were not visible on its own page.
- Other tools (Mailchimp, Sender, Judge.me Email) were not compared.

## 6. Subscription emails and the free-trial reminder

### Takeaway
The free Shopify Subscriptions app emails customers 3 days before each charge and lets them skip, pause or cancel. No trial feature or trial-ending reminder was found in it. Visa's policy asks for at least 7 days' notice before a trial ends, so the 3-day email is too late for the planned "first 30 days free" offer.

### Cited Findings

**What Shopify Subscriptions does**
- Free app, rated 3.8 from 969 reviews (18% one-star). — [App Store: Shopify Subscriptions](https://apps.shopify.com/shopify-subscriptions)
- "Shopify Subscriptions emails your customer 3 days before each recurring order is charged." Customers can pause, resume, skip, cancel, and change payment details and address themselves. — [Shopify Help: customer experience](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/customer-experience)
- Card failures: the owner sets the number of retries, the days between them, and what happens at the end (skip, pause or cancel). The customer is notified in each case. — [Shopify Help: app settings](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/manage-subscriptions/manage-app-settings)
- Subscription emails are on by default, sit under Settings > Notifications > Subscriptions, and carry a "Manage your subscription" link. — [Shopify Help: app settings](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/manage-subscriptions/manage-app-settings)
- Templates can include an update-payment link and a self-serve management link. — [Shopify Help: email variables](https://help.shopify.com/en/manual/fulfillment/setup/notifications/email-variables)
- Neither the plan set-up page nor the App Store listing mentions a free trial or a discount that applies to the first order only. — [Shopify Help: add or edit plans](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/manage-subscriptions/add-edit-plans), [App Store](https://apps.shopify.com/shopify-subscriptions)

**Card network rules for free trials**
- Visa: merchants must notify the cardholder "at least seven days ahead of the expiration of their trial / promotional period, along with a link or other simple mechanism to cancel." It covers physical and digital goods, and online cancellation without a phone call is required. Effective 18 April 2020. — [Visa Business News, 26 Sept 2019 (PDF text read in full)](https://usa.visa.com/dam/VCOM/global/support-legal/documents/subscription-policy-vbn-visa-public.pdf)
- Mastercard, for trials longer than 7 days: notify "no less than three days, and no more than seven days, before the end of the trial period," with the terms and how to cancel. — [Stripe support, guidance on Mastercard rules](https://support.stripe.com/questions/guidance-for-mastercard-recurring-billing-compliance-updates)

**An app that may fit a free trial**
- Seal Subscriptions: free up to 50 subscriptions; $5.95/month up to 100; $9.95 up to 250; $24.95 up to 500. Rated 4.9 from 3,224 reviews. The upcoming-renewal reminder is listed on the $5.95 tier. — [App Store: Seal](https://apps.shopify.com/seal-subscriptions)
- Seal says a free trial is done as a 100% discount on the first order that drops to 0% afterwards. — [Shopify Community, Seal representative (vendor)](https://community.shopify.com/t/looking-for-subscription-app-with-specific-features/128001/1)
- The reminder is set in Settings > Notifications & Emails; its documentation gives 1 day before as an example, so the lead time appears adjustable. — [Seal documentation (vendor)](https://www.sealsubscriptions.com/articles/merchant-api-documentation)

### Inferences
- Sending the trial reminder exactly 7 days before the first $19.99 charge is the only timing that satisfies both the Visa and Mastercard wording above.
- Two clean options: (a) no free trial, use Shopify Subscriptions for $0 and offer a 30-day refund instead; or (b) keep the free trial, use Seal at $5.95 and set the reminder to 7 days, after a test order proves it fires during the trial.
- Option (a) is simpler and safer for one person working alone.

### Gaps
- Not confirmed that Seal's reminder can be set to 7 days, or that it fires before the first paid charge after a trial. Ask Seal support before launch.
- Not confirmed whether Shopify Subscriptions blocks or allows a 100% first-order discount. No official statement either way.
- The Visa document is from 2019 and may have been updated. The payment provider's current rules should be checked.
- US state auto-renewal laws, the FTC position and Canadian provincial rules were not researched.

## 7. Benchmarks by automatic email type

### Takeaway
Two vendor datasets agree that abandoned cart and welcome emails earn the most among sales emails. Shipping confirmation has the highest open rate of the types this store would use, which makes it the best place for "where is my order" answers.

### Cited Findings

**Omnisend (vendor), 2025 data, 470 million automated emails, 27,000+ brands** — [Omnisend benchmarks](https://www.omnisend.com/blog/email-marketing-benchmarks/)

| Email | Open | Click | Conversion | Revenue per email |
|---|---|---|---|---|
| Shipping confirmation | 62.67% | 16.01% | 2.19% | $3.08 |
| Order confirmation | 57.91% | 8.36% | 1.61% | $2.88 |
| Customer feedback (closest to review request) | 49.17% | 4.29% | 0.98% | $1.14 |
| Order follow-up | 47.70% | 4.12% | 0.93% | $1.75 |
| Page viewed (closest to browse) | 44.47% | 8.53% | 0.59% | $0.76 |
| Abandoned cart | 37.12% | 4.13% | 1.72% | $3.59 |
| Welcome | 35.53% | 3.94% | 2.11% | $6.16 |
| Win-back (reactivation) | 33.11% | 1.99% | 0.54% | $0.51 |
| Back in stock (not in this set-up) | 58.80% | 21.31% | 6.72% | $9.14 |

**Klaviyo (vendor), 2026, over 110,000 customers**
- Abandoned cart: 6% click rate, $6.77 per recipient on average, $13.70 for the top 10%. — [Klaviyo abandoned cart benchmarks](https://www.klaviyo.com/blog/abandoned-cart-benchmarks)
- Welcome series $3.33 per recipient; post-purchase $1.80. These came from search excerpts of Klaviyo's pages; the exact page was not opened, so treat them as unconfirmed. — probably [Klaviyo help: flow benchmarks](https://help.klaviyo.com/hc/en-us/articles/360033669452) or [Klaviyo benchmarks](https://klaviyo.com/products/email-marketing/benchmarks)

### Inferences
- The two vendors rank welcome and abandoned cart in opposite order, and one counts per email while the other counts per recipient. Do not blend the numbers.
- These are averages across paying users of email tools, many larger than this store. Use them to decide the order of work, not to forecast income.
- Priority for sales: abandoned checkout, welcome, abandoned cart, thank-you, win-back. Win-back earns least and matters little with one main product.

### Gaps
- No neutral (non-vendor) benchmark by email type was found.
- No benchmark specific to customers aged 55+ was found.

## 8. Recommended set and monthly cost

### Takeaway
Use Shopify's own tools for almost everything. Cost is $0 a month up to 50 orders and $9 a month from 51 to 300 orders. Add $5.95 only if the subscription keeps its free trial. All figures are on top of the Shopify Basic plan.

### Cited Findings

| Step | What to switch on | Tool | Monthly cost |
|---|---|---|---|
| 1 | Order, shipping, out for delivery and delivered emails; add the delivery window and the tracking link | Shopify notifications | $0 ([source](https://help.shopify.com/en/manual/fulfillment/setup/notifications/customer-notifications)) |
| 2 | Return and cancel requests, sign-in links, order status page | Shopify customer accounts | $0, no charge listed ([source](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns/setup)) |
| 3 | Abandoned checkout, abandoned cart, welcome, thank-you, win-back | Shopify Messaging | $0 up to 10,000 emails ([source](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/pricing)) |
| 4 | Review request | Judge.me Free | $0 ([source](https://apps.shopify.com/judgeme)) |
| 5 | Tracking page and updates, only if the carrier's tracking is patchy | Track123 | $0 to 50 orders; $9 to 300 ([source](https://apps.shopify.com/track123)) |
| 6 | Alerts to the owner | Shopify Flow | $0 ([source](https://help.shopify.com/en/manual/shopify-flow)) |
| 7a | Subscription without a free trial | Shopify Subscriptions | $0 ([source](https://apps.shopify.com/shopify-subscriptions)) |
| 7b | Subscription with a free trial | Seal | $5.95 up to 100 subscribers; $9.95 up to 250 ([source](https://apps.shopify.com/seal-subscriptions)) |

### Inferences
- Totals: $0 (up to 50 orders, no trial); $5.95 (up to 50 orders with trial, up to 100 subscribers); $9 (51-300 orders, no trial); $14.95 (51-300 orders with trial, up to 100 subscribers); $18.95 (same, up to 250 subscribers). If Shopify's own tracking works well for the carrier used, drop step 5 and save the $9.
- Do step 1 and abandoned checkout first. They address the two biggest goals: fewer tracking questions and recovered sales.
- For customers aged 55+: large text, one button per email, a plain "Track my package" link, and a reply address a person reads.
- Test with one real order before relying on it: check every email arrives, the tracking link opens, and a return request reaches the owner.

### Gaps
- No live store was tested. All set-up steps come from help pages.
- The Shopify Basic plan price itself was not checked.
