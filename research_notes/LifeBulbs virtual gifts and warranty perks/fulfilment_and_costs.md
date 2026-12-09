# Fulfilment and per-customer costs of LifeBulbs digital gifts and member perks (Shopify, US/Canada, Dec 2026)

Research date: 9 December 2026. Prices are USD unless marked. Where a price comes from a third-party tracker instead of the vendor's own page, that is said next to it.

Working assumptions used in the cost maths below (they are assumptions, not sourced facts):
- FX: about 1.504 AUD per USD. This comes from the project's own notes (TrueProfit order exchange rate on 9 Dec 2026), not from a web source.
- One alert SMS = 2 segments (an alert line plus a link to the same-day plan, about 200-300 characters). One email copy is sent with each SMS.
- "Subscriber base" examples use 100 and 1,000 subscribers.
- LifeBulbs bulb COGS is A$2.32 per bulb (project TrueProfit notes, 8 Dec 2026). A replacement shipment from AU to the US costs A$15-17 (figure given in the brief).
- The v5 "Ready Club" plan price under discussion is A$9.95/month or A$99/year, about US$6.62/month (project notes, 8 Dec 2026). It is used only to compare perk costs against revenue.

---

## 1. Digital delivery on Shopify (PDF guides, free "virtual" gifts): which tools, what they cost, and their limits

### Takeaway
A downloadable PDF gift costs about $0 per order. Shopify's own free Digital Products app can attach a file to a physical or gift variant and email the link. Sky Pilot (free, or $9/month) adds a branded download page and customer-account access. Thank-you and order-status page app blocks and customer-account UI extensions now work on non-Plus plans, so the link can also be shown right after checkout. SendOwl, from $39/month, is more than this use needs.

### Cited Findings
- Shopify's Digital Products app ("Digital Downloads") is free and has no paid tiers. It "sends digital asset links after purchase" by email, can "combine digital files with physical or digital product variants", and supports download limits. It has a 4.8 rating from 1,546 reviews. — [Shopify App Store: Digital Downloads](https://apps.shopify.com/digital-downloads)
- Known limits of that app: no API; the same file can't be reused across several variants or listings, so it has to be re-uploaded for each one; a recent notice warned of possible accidental file deletion. One reviewer reports that when a download is attached to a physical kit, the order isn't marked fulfilled until the physical item ships. — [Shopify App Store: Digital Downloads](https://apps.shopify.com/digital-downloads)
- Sky Pilot pricing: Free ($0, 100MB storage, 1GB bandwidth a month, unlimited products and orders, email delivery). Starter $9/month or $90/year (10GB storage, 15GB bandwidth, custom download page and email, Shopify order fulfillment; $2/GB overage). Lite $24.99/month (white-label email, scheduled releases, delayed delivery). Growth $54.99/month (PDF stamping, streaming, subscription integration). It supports customer-account access to purchases, bundling digital products with physical items, download limits, login gates and Klaviyo integration. Rated 4.9 from 443 reviews. — [Shopify App Store: Sky Pilot](https://apps.shopify.com/sky-pilot)
- SendOwl on Shopify starts at $39/month. CartMango lists $39 (up to $10k sales a year), $87 and $159 tiers. Its Shopify rating is 2.5 from 91 reviews. SendOwl's 2026 blog says it removed feature gating across plans. — [Shopify App Store: SendOwl](https://apps.shopify.com/sendowl); [CartMango SendOwl pricing](https://cartmango.com/sendowl-pricing/); [SendOwl pricing changes 2026](https://www.sendowl.com/blog/product-updates/pricing-changes-2026)
- Thank-you and order-status page apps built with UI extensions are available on Basic Shopify and higher. Apps that change the information, shipping and payment steps of checkout are Plus-only. Customer-account page UI extensions are listed as available on non-Plus plans. — [Shopify Help: Customizing checkout and customer accounts with apps](https://help.shopify.com/en/manual/checkout-settings/customize-checkout-configurations/checkout-apps)
- Non-Plus merchants can add app blocks to the thank-you page but can't hide Shopify's built-in elements; that control is Plus-only (Shopify Community answer). Legacy "Additional scripts" on these pages have to be rebuilt as app blocks. — [Shopify Community thread](https://community.shopify.com/t/allow-removal-of-native-blocks-map-icons-on-thank-you-page-for-non-plus-plans/643783); [Shopify Help: Upgrade guide for Thank you / Order status pages](https://help.shopify.com/en/manual/checkout-settings/customize-checkout-configurations/upgrade-thank-you-order-status/upgrade-guide)
- Shopify Messaging (formerly Shopify Email) includes 10,000 free emails a month on Basic, Grow, Advanced and Plus. Automations count toward that allowance. After that it costs $1 per 1,000 emails up to 300,000. — [Shopify Help: Shopify Messaging email pricing](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/pricing)
- Klaviyo's free plan covers up to 250 active profiles and 500 emails a month, plus $5 of mobile messages a month. The Email plan is $20/month at 500 profiles (5,000 sends). — [Klaviyo pricing](https://www.klaviyo.com/pricing)

### Inferences
- **Cheapest build for "every buyer" PDF gifts:** make the gift a $0 variant (the free gift line that Kaching Bundles adds) and attach the PDF to that variant with Shopify Digital Products. Then also show the same link in a thank-you or order-status app block, and in a Klaviyo or Shopify Messaging post-purchase email. Variable cost is about $0 per order; the only cost is one extra email (about $0.001 when over the free 10,000).
- A 45+ buyer may lose emails, so the order-status page and the customer account (via Sky Pilot's account access or a customer-account extension) are a useful second way in. The Sky Pilot Free tier (1GB/month) covers roughly 200 downloads a month of a 5MB PDF; Starter at $9/month covers about 3,000. That is under $0.01 per download.
- The Digital Products app's one-file-per-variant limit matters if each pack size (4/6/10) carries its own gift variant: the file has to be uploaded once per variant, and every copy updated when the guide changes. A single "gift" product shared by all bundles avoids this.
- Reviewers report that attaching a file to a physical item holds up "fulfilled" status. To keep fulfilment tracking clean, attach the file to the separate $0 gift variant, not the bulb variant.

### Gaps
- I didn't confirm the Digital Products app's file-size limit or whether it shows downloads on the order-status page; its listing doesn't say.
- I didn't verify whether Kaching Bundles' free-gift line items can carry a Digital Products file. This needs a test on a development store.
- Hosting a PDF in Shopify Files and linking it directly would also work at no cost, but the link is public and shareable. I didn't find a Shopify page stating Files bandwidth limits.

---

## 2. Personalised "household blackout plan" PDF from a short quiz: tools, cost per document, and privacy

### Takeaway
A personalised plan costs roughly $0.01-0.04 per document in variable costs (quiz form free; AI text on Claude Haiku 5.5 about $0.0014, or Sonnet 5.5 about $0.03; PDF render about €0.005-0.017). Fixed tools add about $16-35/month (Make plus PDFMonkey). All-in that is about $0.06-0.16 per buyer at 300 plans a month, falling to about $0.03-0.06 at 1,000+ a month. The bigger cost is legal risk. Asking about medical devices puts the brand into US state consumer-health-data laws: Washington's My Health My Data Act has no size threshold and a private right of action, and Nevada has no thresholds either. In Canada, health details need express consent under PIPEDA. HIPAA doesn't apply because a retailer isn't a covered entity.

### Cited Findings
**Quiz and automation**
- Tally's free plan includes webhooks (per Tally's own comparison pages). Pro is about $29/month or $290/year (third-party). Most sources say Free allows unlimited forms and submissions within fair use. — [Tally: free Typeform alternative](https://tally.so/help/tally-a-free-typeform-alternative); [Splitforms: Tally pricing 2026](https://splitforms.com/tally-pricing)
- Make bills in "credits" (formerly operations). Free is 1,000 credits a month with 2 active scenarios. Core is about $10.59/month for 10,000 credits on monthly billing, or $9/month equivalent annually (Jet Admin); Emergent lists Core at $16/month ($12 annual), so sources differ. Extra credits expire after one month. — [Jet Admin: Make pricing 2026](https://www.jetadmin.io/blog/make-pricing/amp/); [Emergent: Make pricing](https://emergent.sh/learn/make-pricing); [Make Help: adjustments to plans](https://help.make.com/adjustments-to-plans-and-pricing)
- Zapier Professional: 750 tasks a month, $19.99/month billed annually ($29.99 monthly), with pay-per-task billing above the limit. — [Zapier blog: pricing](https://zapier.com/blog/zapier-pricing/); [Zapier pricing](https://zapier.com/pricing)

**Text generation (LLM)**
- Claude API list prices per million tokens (input / output): Haiku 5.5 $0.10 / $0.50 for prompts up to 100k tokens; Haiku 4.5 $1 / $5; Sonnet 5.5 $2 / $10; Opus 5.5 $4 / $20. The Batch API halves these. Claude 4.7 and later models use a tokenizer that makes about 30% more tokens for the same text. The API has no free tier; the minimum credit purchase is $5. — [Claude API pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- OpenAI GPT-5 mini is listed by third-party trackers at $0.25 input / $2.00 output per million tokens. I couldn't read the figure on OpenAI's own page. — [OpenAI GPT-5 mini model page](https://developers.openai.com/api/docs/models/gpt-5-mini)

**PDF rendering**
- PDFMonkey: Free 20 documents a month (cut from 300 in 2025-26), with a 30-second limit and no external fonts or images. Starter 300 docs a month (about €5 or $5). Pro 3,000 docs a month (about €15). Pro+ 5,000 docs for €60. Premium 60,000 docs for €300. Pay-as-you-go overage is about €0.005-0.008 per document; Boost Packs are 1,000 documents for €5. — [PDFMonkey plan limits](https://pdfmonkey.io/docs/pricing-and-billing/our-plans/); [PDFMonkey pay-as-you-go](https://pdfmonkey.io/docs/pricing-and-billing/pay-as-you-go/); [PDFMonkey Boost Packs](https://pdfmonkey.io/docs/pricing-and-billing/boost-packs/)
- DocSpring (third-party; the vendor doesn't publish pricing on G2): Starter $49/month for 50 PDFs (25c each over), Professional $99/month for 1,000 PDFs (10c over), Business $249/month for 5,000 PDFs (5c over). A November 2026 listing instead shows a credit-based "Scale" plan, so the model may have changed. — [Toolradar: DocSpring pricing](https://toolradar.com/tools/docspring/pricing)
- Documint (third-party, sources conflict): Free about 10 docs ($0.20 per extra merge), Silver $30/month for about 200 docs, Gold $80/month for about 800, Platinum $150/month for about 3,000. — [Capterra: Documint pricing](https://www.capterra.com/p/215492/Documint/pricing/); [TrustRadius: Documint pricing](https://trustradius.com/products/documint/pricing)

**Privacy: US**
- Washington's My Health My Data Act defines "consumer health data" as personal information linked or reasonably linkable to a consumer that "identifies the consumer's past, present, or future physical or mental health status". It includes "individual health conditions, treatment, diseases, or diagnosis", "use or purchase of prescribed medication", "bodily functions, vital signs, symptoms", and information "derived or extrapolated from nonhealth information (such as proxy, derivative, inferred, or emergent data by any means, including algorithms or machine learning)". Medical devices aren't named as a category. — [RCW 19.373.010](https://app.leg.wa.gov/RCW/default.aspx?cite=19.373.010)
- Under that Act, "consent" must be a clear affirmative, opt-in act. It can't be obtained through a general terms-of-use agreement, by hovering or closing content, or through deceptive designs. A "small business" (fewer than 100,000 consumers a year, or under 50% of revenue from health data and fewer than 25,000 consumers) is still covered: it only had a later start date (30 June 2024). — [RCW 19.373.010](https://app.leg.wa.gov/RCW/default.aspx?cite=19.373.010); [WA Attorney General](https://atg.wa.gov/protecting-washingtonians-personal-health-data-and-privacy)
- Washington's rules apply to any entity that does business in Washington or targets products or services to Washington consumers. Regulated entities and small businesses must "prominently publish a link to its consumer health data privacy policy on its homepage". Violations are enforced by the AG and through private action under the Consumer Protection Act, with penalties up to $7,500 per violation. Selling health data requires valid authorization. — [WA Attorney General](https://atg.wa.gov/protecting-washingtonians-personal-health-data-and-privacy); [IAPP overview](https://iapp.org/resources/article/washington-my-health-my-data-act-overview)
- Nevada SB 370 "does not include revenue or data-volume thresholds"; any entity handling covered consumer health data of Nevadans can be subject to it (effective 31 March 2024; AG enforcement, no private right of action). Connecticut's amendments to its Data Privacy Act regulate entities that process consumer health data of Connecticut residents. Sources disagree on whether CT's general thresholds apply. — [Hunton: CT and NV health data laws](https://www.hunton.com/privacy-and-cybersecurity-law-blog/connecticut-and-nevada-legislatures-pass-health-data-laws); [McDermott: NV and CT](https://www.mcdermottlaw.com/insights/nevada-and-connecticut-pass-consumer-health-data-laws/); [Epstein Becker Green](https://www.ebglaw.com/health-law-advisor/nevada-joins-washington-and-connecticut-to-protect-consumer-health-data-privacy)
- HIPAA covered entities are health plans, health-care clearinghouses, and health-care providers who send health information electronically in standard transactions. A product retailer is none of these. — [HHS: Covered entities and business associates](https://www.hhs.gov/hipaa/for-professionals/covered-entities/index.html)

**Privacy: Canada**
- PIPEDA: health information is "generally considered sensitive". Organizations should get express consent where information is sensitive or a use is outside reasonable expectations. Implied consent is acceptable only in strictly defined circumstances. Quebec, Alberta and BC have their own private-sector laws, and some provinces' health-privacy laws replace PIPEDA for personal health information. — [OPC: PIPEDA consent principle](https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/p_principle/principles/p_consent/); [OPC interpretation bulletin: form of consent](https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/pipeda-compliance-help/pipeda-interpretation-bulletins/interpretations_07_consent/)

### Inferences
**Cost per document, worked example**
- Tokens: 1,000 in and 2,500 out, plus about 30% for the newer tokenizer, so about 1,300 in and 3,250 out.
  - Haiku 5.5: 1,300 × $0.10/1M + 3,250 × $0.50/1M ≈ $0.0018.
  - Sonnet 5.5: 1,300 × $2/1M + 3,250 × $10/1M ≈ $0.035.
  - Opus 5.5: about $0.07.
  - GPT-5 mini (third-party price): about $0.007.
- PDF render: PDFMonkey Pro €15 / 3,000 ≈ €0.005 per doc; Starter €5 / 300 ≈ €0.017 per doc.
- Delivery email: about $0.001.
- Variable total: about **$0.01-0.04 per plan**.
- Fixed: Make Core about $10.59-16/month, plus PDFMonkey €5-15/month, plus a free Tally form ≈ **$16-35/month**. At 300 plans a month that adds about $0.05-0.12 each; at 1,000 a month, about $0.02-0.04.

**The rule-based option**
- A template with conditional sections (if pets, show the pet section; if there's a medical-device answer, show the "power for equipment" section) needs no LLM. It is cheaper and easier to check for accuracy.
- An LLM adds wording variety but also risk: invented advice about medical equipment or generators could be a safety and liability problem. The low-risk design is a fixed, lawyer-reviewed text library assembled by rules, with an LLM at most polishing the wording.

**Privacy design**
- A question like "does anyone in the home use an oxygen concentrator, CPAP or home dialysis" plausibly reveals a health condition or treatment. That makes it consumer health data in Washington (and likely Nevada and Connecticut), even though "medical device" isn't a named category. The plan text itself is also data derived from that answer.
- This is a legal reading, not a lawyer's opinion. Ways to lower the risk:
  - (a) Ask a non-health question instead ("Does anything in your home need electricity to keep someone safe? yes/no"), or offer generic "power-dependent equipment" guidance to everyone.
  - (b) If health details are collected, use a separate, unticked opt-in consent screen. Publish the separate consumer-health-data privacy policy linked from the homepage. Don't send the answers to ad pixels or Klaviyo profiles.
  - (c) Generate the plan and delete the raw answers soon after (keep only the PDF the buyer receives).
  - (d) For Canada, get express consent.
- The home address is ordinary personal data, but storing it next to health answers raises the sensitivity of the whole record.
- Address and household data sent to an LLM API or a PDF service makes those vendors processors. Their data-retention terms need checking before launch.
- **Who gets it:** suits **all buyers** (a low per-unit cost) as the "free personalised plan" gift. Alternatively, keep the "update my plan anytime / family version" for subscribers.

### Gaps
- I couldn't verify Make's exact credits per run for a Tally → LLM → PDFMonkey → email scenario. I assumed about 5-10 credits.
- I didn't find a regulator or court reading on whether "uses a CPAP/oxygen machine" in a preparedness quiz counts as consumer health data under the Washington Act. The FTC Health Breach Notification Rule wasn't researched.
- I didn't verify current Google Docs/Apps Script quotas for a free template-to-PDF route, or Documint's and DocSpring's own price pages (third-party figures conflict).
- I didn't check Typeform or Jotform prices.

---

## 3. Outage and severe-weather alerts ("Live Doomsday Alerts"): data sources, SMS/email costs, and monthly cost per subscriber

### Takeaway
Official alert data is free:
- **US:** NWS api.weather.gov, open data with no fees.
- **Canada:** ECCC MSC Datamart CAP alerts, free with commercial use allowed under its end-use licence.
- **FEMA IPAWS:** free, but requires a memorandum of agreement.

Power-outage data is the costly part. PowerOutage.us licenses commercial and external use privately, with no public price, and utilities have no common API.

Sending is cheap. A 2-segment SMS costs about $0.022-0.027 per alert (Twilio direct, Klaviyo, or Postscript including carrier fees). Email costs about $0.001. At 1,000 subscribers, 1-4 alerts a month costs about **$0.05-0.13 per subscriber per month**. At 100 subscribers, fixed fees push it to about **$0.30-0.40**.

The real risks are message volume, because NWS issues many advisories (so filter to warnings), and compliance (10DLC registration and consent).

### Cited Findings
**Data sources**
- NWS API: "open data, free to use for any purpose", with no fees.
  - A User-Agent header is required.
  - The rate limit isn't public but is "generous"; errors usually clear within about 5 seconds.
  - There is no stated SLA.
  - `/alerts/active?area={state}` is documented, and the alerts geolocation guide covers zone and county filters.
  — [NWS API documentation](https://www.weather.gov/documentation/services-web-api)
- ECCC (Canada): Datamart and GeoMet access is anonymous and free, and includes weather warnings in CAP-XML. The alert docs point to the ECCC Data Servers End-use Licence v2.1, which allows commercial use with attribution. The catalogue record lists the Open Government Licence - Canada instead; the two sources aren't reconciled. — [MSC Open Data: alerts](https://eccc-msc.github.io/open-data/msc-data/alerts/readme_alerts_en); [MSC licence](https://eccc-msc.github.io/open-data/licence/readme_en); [ECCC catalogue record](https://catalogue.ec.gc.ca/geonetwork/srv/api/records/79550951-6b17-49a6-9028-8ae1c21274cf)
- FEMA IPAWS All-Hazards Information Feed: free of charge for redistribution or situational awareness, but it requires a Memorandum of Agreement with FEMA and an IPAWS User Portal application. It is receive-only. — [FEMA: IPAWS All-Hazards Information Feed](https://www.fema.gov/emergency-managers/practitioners/integrated-public-alert-warning-system/technology-developers/all-hazards-information-feed)
- PowerOutage.us lists Discount API, Internal Use API, External Use API and Reseller licences, but no public prices. The site licence covers personal, noncommercial use only, and commercial use needs a separate agreement. Trial keys are offered on request. Its operator is FE Bluefire LLC. — [PowerOutage.us products](https://poweroutage.us/products); [PowerOutage.us terms of use](https://poweroutage.us/legal/termsofuse); [PowerOutage.us API terms](https://poweroutage.us/legal/apitermsofuse); [PowerOutage.us Python integration](https://poweroutage.us/use-our-data/integrations/python)

**Commercial weather APIs (optional)**
- Weatherbit: Free is 50 requests a day, non-commercial only. Paid plan prices didn't show on the page, and inclusion of the alerts API couldn't be confirmed. A third-party lists Business at $150/month including alerts (unverified). The alerts API covers NOAA, Environment Canada, Meteoalarm and China. — [Weatherbit pricing](https://www.weatherbit.io/pricing); [Apispine: Weatherbit pricing](https://apispine.com/weatherbit/pricing); [Weatherbit Alerts API](https://cdn.weatherbit.io/api/alerts)
- Xweather: the free Developer tier is 15,000 API accesses a month. Alerts are a "standard" 1x-multiplier endpoint, and pay-as-you-go is available in the US and Canada only. TrustRadius lists plans from $50 to $950. — [Xweather subscription pricing](https://xweather.com/pricing/weather-api-subscription); [TrustRadius: Xweather](https://www.trustradius.com/products/xweather-api/pricing)
- Tomorrow.io: the free tier has "basic alerting" with few locations, and paid plans go through sales. Third-party figures ($50 Hobby / $300 Builder) are unverified. — [Tomorrow.io pricing overview](https://support.tomorrow.io/hc/en-us/articles/23554984091156-Tomorrow-io-Pricing-Overview); [apis.io: Tomorrow.io plans](https://apis.io/plans/tomorrow/tomorrow-plans-pricing/)
- OpenWeather One Call 3.0: 1,000 calls a day free, then pay per call. Sources disagree on the overage rate: 0.0012 GBP per call on the current page versus $0.0015 on an old page. National weather alerts are included. OpenWeather now recommends One Call 4.0 for new builds, and its fixed monthly plans run $40-1,200. — [OpenWeather price](https://openweathermap.org/price); [Old OpenWeather price page](https://old.openweathermap.org/price); [One Call API 3.0](https://openweathermap.org/api/one-call-3); [OpenWeather full price list](https://openweathermap.org/full-price.md)

**Sending costs: SMS**
- Twilio US (page "current as of November 2026"):
  - Base rate $0.0083 per segment outbound, for both 10DLC and toll-free.
  - Carrier fees per outbound segment (10DLC): AT&T $0.0035, T-Mobile $0.0045, Verizon $0.005, US Cellular $0.005, others $0.0042.
  - Numbers: long code $1.15/month, toll-free $2.15/month.
  - Failed-message fee: $0.001.
  — [Twilio US SMS pricing](https://static1.twilio.com/en-us/sms/pricing/us)
- T-Mobile raised its 10DLC pass-through fee from $0.0030 to $0.0045, effective 19 January 2026. — [Twilio support: T-Mobile fee changes Jan 2026](https://support.twilio.com/hc/en-us/articles/44609260499995-T-Mobile-Messaging-Carrier-Fee-Changes-January-2026)
- Twilio A2P 10DLC registration fees:
  - Brand: $4.50 one-time for sole-proprietor or low-volume standard brands; $46 one-time for a standard brand with secondary vetting (after the 1 Aug 2025 TCR increase).
  - Campaign vetting: $15 one-time.
  - Campaign fee: about $1.50-10/month depending on use case (sole proprietor $2/month).
  — [Twilio support: 10DLC fees](https://support.twilio.com/hc/en-us/articles/1260803965530); [Twilio: campaign vetting FAQ](https://support.twilio.com/hc/en-us/articles/11587910480155-A2P-10DLC-Campaign-Vetting-FAQ)
- Twilio Canada: rates vary by carrier. A localized snapshot shows Bell $0.0087, Rogers $0.0084, Telus $0.0073 and Freedom/Videotron $0.0067 per outbound SMS; a reseller lists a flat $0.0083. Long codes are $1.15/month. — [Twilio Canada SMS pricing](https://www.twilio.com/en-us/sms/pricing/ca); [Twilio Canada (pt-br snapshot)](https://www.twilio.com/pt-br/sms/pricing/ca); [Close: Canada telephony pricing](https://close.com/telephony-pricing/canada)
- Klaviyo moved SMS from credits to per-message dollar rates from 13 July 2026 (paid accounts from their next billing after 13 Aug 2026). Rates are per segment, and "carrier fees remain included". The pricing page FAQ gives US toll-free SMS at $0.011 per message and MMS at $0.02, and every plan includes $5 of mobile messages a month. — [Klaviyo: per-message pricing FAQ (2026)](https://help.klaviyo.com/hc/en-us/articles/52952739755931); [Klaviyo pricing](https://www.klaviyo.com/pricing); [Klaviyo SMS pricing guide](https://www.klaviyo.com/products/sms-marketing/pricing-guide)
- Postscript (for US and Canada): carrier fees are passed through at cost, averaging $0.00435 per SMS and $0.00832 per MMS, and new trials get a $100 credit.
  - Starter: $0/month with a $49/month minimum spend; $0.009 per SMS, $0.045 per MMS.
  - Growth: $100/month; $0.008 per SMS, $0.03 per MMS.
  - Professional: $500/month; $0.007 per SMS, $0.024 per MMS.
  — [Postscript pricing](https://postscript.io/pricing)

**Sending costs: email**
- Shopify Messaging: 10,000 free emails a month, then $1 per 1,000 ($0.001 each). — [Shopify Help: Messaging email pricing](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/pricing)

**Willingness to pay (context)**
- Watch Duty (wildfire alerts, non-profit) sells a membership. Third-party sites put it at about $24.99/year, with a Pro tier at $79.99-99.99/year (figures conflict). It doesn't offer a family plan. — [Watch Duty support: membership](https://support.watchduty.org/hc/en-us/articles/18709376241677-How-do-I-become-a-member-of-Watch-Duty); [ThePricer: Watch Duty cost](https://www.thepricer.org/how-much-does-the-watch-duty-app-cost/); [Adapty paywall library: Watch Duty](https://adapty.io/paywall-library/watch-duty-wildfire-maps/); [Watch Duty: family plan](https://support.watchduty.org/hc/en-us/articles/34005980226701-Do-you-offer-a-family-or-shared-plan)

### Inferences
**Architecture for near-$0 data**
- Poll the NWS active-alerts feed (and ECCC's CAP feed) about once a minute as a whole, not once per subscriber. Match alerts to each subscriber's stored zone, county code or geocoded point, then fan out messages. Data cost per subscriber is then about $0.
- Per-location commercial APIs (OpenWeather at 1,000 free calls a day) would run out at a few hundred subscribers if polled per address.
- Orchestration cost is Make Core at about $10.59-16/month, or a small self-hosted job (hosting cost not researched).

**Per-alert send cost (2 SMS segments plus 1 email)**
| Channel | Per segment | Per alert (2 segments) | Notes |
|---|---|---|---|
| Twilio 10DLC | $0.0083 + about $0.0045 carrier ≈ $0.0128 | ≈ $0.026 | Plus about $2.65-11.15/month fixed (number + campaign), plus one-time $4.50-46 brand fee and $15 vetting |
| Klaviyo | $0.011 (carriers included) | ≈ $0.022 | $5/month free covers about 225 two-segment alerts |
| Postscript Starter | $0.009 + $0.00435 | ≈ $0.027 | $49/month minimum spend |
| Email (Shopify Messaging) | $0.001 | $0.001 | Free inside 10,000 a month |

**Monthly cost per subscriber (2-segment SMS and an email each time; Twilio plus about $11 fixed, plus Make about $16)**
| Alerts per month | 1,000 subscribers | 100 subscribers |
|---|---|---|
| 1 | ≈ $0.026 + $0.027 fixed + $0.001 ≈ **$0.05** | ≈ $0.026 + $0.27 ≈ **$0.30** |
| 2 | ≈ **$0.08** | ≈ **$0.32** |
| 4 | ≈ $0.10 + $0.027 + $0.004 ≈ **$0.13** | ≈ **$0.38** |

- Using Klaviyo SMS (already paid for as the email platform) removes the Twilio number and campaign fixed fees. It comes to about $0.022-0.09 per subscriber per month for 1-4 alerts, plus the Make share.
- Even at 100 members this is under 6% of a US$6.62/month plan. Alerts are cheap to give to **subscribers only**, which keeps the perk exclusive. The cost would also allow a once-a-year "test your bulbs" SMS to all buyers (about $0.02-0.03 each).

**Risks**
- **Volume:** NWS issues many advisories (heat, wind, winter weather). Sending every alert for an address could exceed 4 a month in active seasons. Filter to Warnings (and maybe Watches) with severity Severe or Extreme, and to outage-relevant events (ice storm, hurricane, high wind, blizzard, extreme heat). Cap messages a month and dedupe updates.
- **Brand tone:** "Doomsday" wording on official warnings for a 45+ audience may read as alarmist next to NWS text. This is an opinion, not a sourced finding.
- **Outages:** "your power is out" alerts need PowerOutage.us external-use licensing (price unknown) or per-utility scraping. Utility outage maps' terms weren't researched.

**Who gets it:** subscribers only, with a cut-down "email-only weather warnings" or annual reminder as the all-buyer version.

### Gaps
- PowerOutage.us licence prices aren't published; this needs a quote. I found no list of utility outage APIs or terms for US and Canadian utilities.
- I didn't confirm whether api.weather.gov's `/alerts/active?point=lat,lon` filter is in the current spec. The docs page I read listed only `area`, plus a reference to a geolocation guide.
- TCPA/CTIA consent rules for "informational" weather alerts from a brand, and which 10DLC campaign use case (e.g., Account Notification vs Public Service) fits, weren't researched.
- Attentive pricing is quote-only; no figures were found. Canadian SMS sender registration rules weren't researched.
- Klaviyo's Canada SMS rate and short-code rates sit only in the in-app rates table.

---

## 4. White-label or partner services to bundle or resell (check-in apps, medical alert, home inventory, wildfire alerts); any affiliate or co-branding that costs nothing or pays the brand

### Takeaway
No turnkey white-label "preparedness app" was found for a small brand. The cheapest moves are pointing buyers to free consumer tools: Snug's free daily check-in plan and Encircle's free home-inventory app, at $0 to the brand. Life360's co-marketing deals (e.g., Pure Insurance members get free Life360 Gold) are company-level deals, not an open affiliate programme. Medical-alert affiliate programmes pay about $50-120 per sale and fit the 45+ avatar, but their current status is uncertain.

### Cited Findings
- **Snug Safety** (daily "are you OK?" check-in app):
  - The Free plan includes one daily check-in time; extra check-in times cost $17.99/year but have no dispatcher calls.
  - The Dispatch Plan is $19.99/month, or $149.99/year in one help article and $199.99/year in another.
  - Snug partners with community organizations such as South Santa Clara Fire District; no terms were published.
  — [Snug: compare plans](https://snug.helpscoutdocs.com/article/61-snug-pricing); [Snug: Dispatch Plan](https://snug.helpscoutdocs.com/article/52-snug-dispatch-plan); [Santa Clara Magazine on Snug](https://magazine.scu.edu/magazines/fall-2025/safety-app-modernizes-alert-tech-for-seniors/)
- **Life360**: its partnerships page lists co-marketing deals such as Aura, Pure Insurance (free two-year Gold membership for its members) and Uber. Its "partner with us" page is about advertising, not affiliates. A third-party Indoleads affiliate listing dates from June 2021 and looks stale. — [Life360 Partnerships (support)](https://support.life360.com/hc/en-us/articles/37412138366999-Life360-Partnerships); [Life360 partner with us](https://intl.life360.com/partner-with-us); [Indoleads: Life360 affiliate offer (2021)](https://indoleads.com/?p=13294)
- **Watch Duty**: a 501(c)(3) non-profit with a paid membership. I found no partner or sponsorship programme. — [Watch Duty support: membership](https://support.watchduty.org/hc/en-us/articles/18709376241677-How-do-I-become-a-member-of-Watch-Duty)
- **Encircle**: a free home-inventory app (iOS and Android) aimed at insurance-claim documentation. The developer mainly sells to restoration contractors and adjusters. — [Encircle on App Store](https://apps.apple.com/us/app/id604527488); [Hippo: home inventory apps](https://www.hippo.com/blog/home-inventory-apps)
- **Medical alert affiliates**:
  - Medical Guardian: about $70 per sale, or 5-10% depending on the source. FlexOffers says it isn't currently offered in its network, and Medical Guardian runs its own partnership or referral programme.
  - Bay Alarm Medical: $52 per order on FlexOffers, which also says the programme is no longer active.
  - A third-party roundup gives a category range of $50-120 per lead or sale.
  — [FlexOffers: Medical Guardian](https://www.flexoffers.com/affiliate-programs/medical-guardian-affiliate-program); [Affpaying: Medical Guardian](https://www.affpaying.com/medicalguardian); [Medical Guardian partner referral](https://medicalguardian.com/partners/patient-referral); [FlexOffers: Bay Alarm Medical](https://www.flexoffers.com/affiliate-programs/bay-alarm-medical-affiliate-program/); [Lasso: medical alert affiliates](https://getlasso.co/affiliate/medical-alert/)

### Inferences
- **"Family check-in tool" for $0 (all buyers):** a one-page PDF or email showing how to set up Snug's free daily check-in or a shared family group chat, plus a printable family contact card. Avoid building a check-in tool in-house over SMS. A daily two-way check-in by Twilio costs about 30 × ($0.0083 + $0.0045) outbound plus 30 × $0.0083 inbound ≈ **$0.63 per user per month**, about 10% of the plan price, plus safety liability if a missed check-in isn't escalated.
- **Paid upsell for subscribers:** a weekly (not daily) "reply OK" text could be a member perk at about $0.10/month. It must not be presented as an emergency service.
- **Money-making option:** a medical-alert affiliate link inside the blackout-plan PDF for households that report medical equipment could earn about $50-120 per sale. However, it ties the health answer to a commercial referral, and "selling/sharing" health data rules apply in Washington.
- **Life360-style co-branded membership:** this would need a business-development deal. Pure Insurance's free Gold membership shows such deals exist for larger partners, but there's no evidence a small Shopify brand could get one.

### Gaps
- I found no white-label preparedness or "family emergency plan" app with reseller pricing, and no consumer Everbridge product for small brands; this wasn't researched in depth.
- Ready.gov and FEMA app co-branding rules weren't researched.
- Sortly and other inventory or document-vault apps weren't researched (Encircle only).
- Current medical-alert affiliate terms (2026) are unconfirmed.

---

## 5. Membership/community: Shopify-native loyalty/membership apps, tag-gated pages, and community platforms (cost and fit for 45+)

### Takeaway
Shopify tags plus gated theme content is the cheapest member layer: Shopify Flow adds a tag when a subscription contract is created. Appstle Memberships ($0 for up to about 25 members, about $19/month Starter) does tagging and gating out of the box. Loyalty apps cost more for VIP tiers (Rivo about $49/month; Smile.io Growth $199/month). For community, Facebook is where 45+ Americans already are (54% of 50-64-year-olds use it daily). A free Facebook group costs nothing. Skool ($9/month) and Circle ($89/month annual) add cost and a new login.

### Cited Findings
- **Appstle Memberships:** free to install, with a free tier of about 25 members and a Starter plan of $19/month or $182.40/year (from localized listings; not confirmed on the English page).
  - Each plan has a merchant-set customer tag added while the contract is active, and access rules gate collections and products.
  - Cancelled memberships stay in the membership metafield, so checks should look for active status.
  - Reviewers report tags not being removed after cancellation, which let former members keep access, and a complaint that fees scale with member count.
  — [Appstle Memberships listing](https://apps.shopify.com/appstle-memberships); [Appstle docs: metafields and tags](https://developers.appstle.com/memberships/metafields-and-tags); [Appstle Memberships 1-star reviews](https://apps.shopify.com/appstle-memberships/reviews?rating=1)
- **Rivo:** free up to 200 orders; VIP tiers at about $49/month on the Scale plan (200-1,500 monthly orders); no commission fees. These come from Rivo's own blog, so they are marketing, unverified against its pricing page. — [Rivo blog: VIP tiers](https://www.rivo.io/blog/shopify-vip-tiers-app); [Rivo blog: small business](https://www.rivo.io/blog/shopify-loyalty-app-small-business)
- **Smile.io:** Free for 200 monthly orders. Essential is $15/month for 500 orders (Nov 2026 snapshot; an older page shows Starter at $49). Growth is $199/month for 2,500 orders, with overage at $20 per 100 orders; VIP tiers sit here. Plus is $999/month. Orders are counted every 28 days. — [Smile.io pricing](https://smile.io/pricing); [Smile.io usage-based pricing help](https://help.smile.io/en/articles/10131405-understand-usage-based-pricing); [Rivo: Smile.io pricing breakdown](https://www.rivo.io/blog/smile-io-pricing)
- **LoyaltyLion:** sources (Rivo's blog) disagree. Classic is cited at $199/month, with VIP tiers in a custom-priced Advanced plan. — [Rivo: Rivo vs LoyaltyLion vs Rise.ai](https://www.rivo.io/blog/rivo-vs-loyaltylion-vs-rise-ai)
- **Skool:** Hobby is $9/month with 10% + $0.30 per member payment; Pro is $99/month at about 2.9% + $0.30 (sources differ on tiers). There's no free plan, only a 14-day trial. — [Uscreen: Skool pricing](https://www.uscreen.tv/blog/skool-pricing/); [Elev8or: Skool pricing](https://www.elev8or.io/blog/community/skool-pricing)
- **Circle:** Professional is $89/month billed annually, with a 2% transaction fee. Business is $199/month and Scale $419/month. Branded email on Professional is a $40/month add-on. There's no free plan. — [Dupple: Circle pricing 2026](https://dupple.com/learn/circle-pricing); [SchoolMaker: Circle pricing](https://schoolmaker.com/blog/circle-so-pricing)
- **Pew 2025:** YouTube (84% of US adults) and Facebook are the only platforms that a majority of every age group uses. 54% of 50-64-year-olds visit Facebook daily, and only 19% of adults 65+ use Instagram. — [Pew Research: Americans' social media use 2025](https://www.pewresearch.org/internet/2025/11/20/americans-social-media-use-2025/)
- **Kaching Subscriptions** lists "memberships" as a supported subscription type, plus "streaks and free gifts" for loyal subscribers. — [Shopify App Store: Kaching Subscriptions](https://apps.shopify.com/kaching-subscriptions)

### Inferences
- **Cheapest member layer:**
  1. A Flow workflow tags customers (e.g., `ready-club-active`) when a Kaching subscription contract is created, and removes the tag on cancel or expiry (see section 8).
  2. A members-only page template shows the alerts sign-up, the plan updater, the claim form and the help-line number only when the logged-in customer has the tag.
  3. A Shopify discount or Kaching dynamic pricing gives member pricing.
  
  Tool cost is about $0 beyond Kaching. Per member it is about $0.
- Appstle Memberships is worth it only if the brand sells the club as a stand-alone paid membership instead of a subscribe-and-save. Its reported tag-removal bugs are a risk for any tag-gated design, so build an "is the contract still active" check.
- **Points loyalty (Rivo or Smile):** likely low value for a product bought once or twice. A Rivo or Smile free tier is enough for referral rewards; VIP tiers aren't needed.
- **Community:** a private Facebook group (free) fits a 45+ audience better than Skool or Circle, because it needs no new app or login. It does need moderation time, which is a staffing cost not researched here.
- **Who gets it:** subscribers only for the tag-gated area and member pricing; a public Facebook group, if any, could serve all buyers.

### Gaps
- I found no source on engagement rates of brand communities among 45+ buyers (e.g., Facebook group activity versus Skool).
- I didn't verify Rivo's and Smile's current pricing pages directly (Rivo's figures are from its own blog).
- Shopify's native customer-segment discount eligibility and Liquid `customer.tags` gating weren't verified in docs this session (standard Shopify features, but not cited here).

---

## 6. Concierge / priority help line: phone/SMS line, AI voice agent, and realistic staffing cost per member

### Takeaway
A priority line costs $15-33 a month in tools (Quo Starter or Business per user; Gorgias Voice from about $25/month plus per-ticket fees). Staffing per member is small if few members call. Under an assumed 5% of members calling once a month (10 minutes handled each), US-wage staff cost about **$0.18 per member per month**, a Philippine VA about **$0.07**, and an AI voice agent about **$0.04** in minutes. The real cost is covering hours (e.g., during storms) and the promise this makes.

### Cited Findings
- Quo (formerly OpenPhone) per user per month: Starter $15 annual / $19 monthly; Business $23 / $33; Scale $35 / $47. Each user includes one number; extra numbers cost $5/month. These come from third-party snapshots from late Nov to early Dec 2026. — [Quo blog: pricing](https://www.quo.com/blog/quo-pricing/); [Trellus: Quo pricing 2026](https://www.trellus.ai/post/quo-pricing)
- Gorgias Voice: from about $25/month on annual billing (SMS from about $17), priced by tiers of calls and texts. Voice is billed per ticket, not per minute. Third-party tables cite $0.40-1.20 per voice ticket. — [UsagePricing: Gorgias voice and SMS starting prices (Sept 2026)](https://www.usagepricing.com/blueprint/activity/gorgias-2026-09-07-voice-sms-starting-prices); [Ringly: Gorgias pricing](https://www.ringly.io/blog/gorgias-pricing); [eesel: Gorgias pricing](https://www.eesel.ai/blog/gorgias-pricing)
- Retell AI voice agents: pay-as-you-go from $0.07 to $0.31 per minute.
  - Components: voice infrastructure $0.055/min, an LLM, TTS at $0.015-0.10/min, and telephony at $0.015/min on a Retell US number.
  - One example setup is $0.125/min. A community estimate for premium setups is about $0.35-0.40/min.
  - Connected time is billed, including silence.
  — [Retell pricing](https://www.retellai.com/pricing); [CloudTalk: Retell pricing](https://www.cloudtalk.io/blog/retell-ai-pricing/); [Retell community: average cost per minute](https://community.retellai.com/t/average-cost-per-minute-for-ai-voice-agents-built-on-retell/3118)
- BLS: the median wage for US customer service representatives was $21.53/hour in May 2025. — [BLS Occupational Outlook Handbook: Customer Service Representatives](https://www.bls.gov/ooh/office-and-administrative-support/customer-service-representatives.htm)
- Philippine customer-service VAs (OnlineJobs.ph, April 2026): about $3.20-6.20/hour beginner, $5.20-9.20 intermediate, $8.20+ expert, excluding banking and FX fees. — [OnlineJobs.ph: VA salaries guide](https://blog.onlinejobs.ph/comprehensive-guide-to-virtual-assistant-salaries-in-the-philippines)

### Inferences
**Assumption:** 5% of members contact the line each month; each contact takes 6 minutes of call time plus 4 minutes of wrap-up.

| Option | Cost per contact | Per member per month | Fixed |
|---|---|---|---|
| US staff at $21.53/hr | $3.59 | **$0.18** | Quo $15-33/user/month |
| Philippine VA at $8/hr | $1.33 | **$0.07** | |
| AI agent (Retell) at $0.125/min × 6 min | $0.75 | **$0.04** | Plus about $25+/month platform |

- At 500 members, a US-staffed line costs about $90/month in labour on this assumption. Storm days will cluster calls: dozens of members calling during one regional outage. So "priority" should mean a callback promise (e.g., "within 4 business hours"), not live 24/7 answering.
- **Option that fits a 45+ audience:** a dedicated text/voice number on Quo Starter ($15/user annual) answered by the founder or a VA during set hours, with voicemail-to-text and a promised callback. Members see the number only on the gated page or card.
- **AI voice:** an AI agent is cheapest per minute, but older callers may react badly to it, and it is risky for safety questions ("is it safe to run my generator indoors?"). Use it only for triage or callback booking.
- **Who gets it:** subscribers only. This is a classic member perk with low cost per member at realistic call rates.

### Gaps
- I didn't find real-world call rates for DTC "priority support" lines among subscribers. The 5% monthly figure is an assumption.
- Aircall pricing wasn't researched.
- Gorgias's own per-ticket Voice rates aren't published; the figures are third-party.

---

## 7. Free replacement bulbs for subscribers: claim workflow apps, costs, fraud controls, and landed cost

### Takeaway
Shopify warranty and claims apps cost $0-49/month. Several create $0 replacement draft orders from an approved, photo-backed claim, and one (Covered, $39/month) adds AI pre-checks of claim photos. The perk's real cost is shipping. From Australia, one replacement shipment is A$15-17 plus about A$2.32 per bulb, about **US$11.5-12.8 per claim**. At a 10% yearly claim rate that is about $0.10 per subscriber per month. A "fresh bulb every year for everyone" perk would cost about $1.00 per subscriber per month (about 15% of a US$6.62/month plan) unless it ships with a regular order. Keeping spare stock in a US 3PL would cut the per-claim cost, but current USPS zone prices weren't confirmed.

### Cited Findings
- Shopify warranty and claims apps (from App Store listings):
  - **WarrantySure:** free for 25 registrations a month. Claims with photos, approvals and free replacement draft orders are in the paid Pro tier (14-day trial). — [WarrantySure](https://apps.shopify.com/warrantysure)
  - **WarrantyOS:** Starter $19/month with registration, coverage rules, photo claims and replacement draft orders. — [WarrantyOS](https://apps.shopify.com/warrantyos-1)
  - **Dyrect Warranty Registration & Claims:** a free plan with claims management and a self-serve portal; paid Growth adds replacement workflows and automatic Shopify order creation. One localized listing shows $19/month for 100 credits, then 20¢ per credit. — [Dyrect](https://apps.shopify.com/dyrect-warranty-registrations)
  - **Covered:** Growth $39/month with AI pre-checks of claim photos and one-click replacement orders. — [Covered](https://apps.shopify.com/covered)
  - **Warrantix:** free for 30 registrations a month; Parts tier $49/month adds $0 replacement orders. — [Warrantix](https://apps.shopify.com/warrantix)
  - **Resolvi:** from $49/month (item-level decisions, fault analytics). — [Resolvi](https://apps.shopify.com/resolvi)
  - **Warranty Registration | Profit:** $14.99/month. — [Warranty Registration | Profit](https://apps.shopify.com/warranty-registration-profitfire)
- **Extend** (third-party product protection) has no startup fee and works on revenue share: the customer buys the plan, and the merchant receives a portion. Minimum revenue requirements apply. Its shipping protection pays the merchant full retail for covered replacements. — [Extend: selling protection plans on Shopify](https://www.extend.com/post/how-to-sell-protection-plans-on-shopify); [Extend on Shopify App Store](https://apps.shopify.com/extend-protection); [Extend docs: shipping protection](https://docs.extend.com/docs/shipping-protection)
- **USPS Ground Advantage Commercial:** prices rose by an estimated 11.8% on average in July 2026. The proposal merged ounce tiers (4, 8, 12, 15.999 oz) into one price per zone. A temporary holiday increase of $0.55 applies for Zones 5-9, 0-3 lb. I didn't retrieve exact zone prices. — [USPS: July 2026 competitive price changes](https://about.usps.com/newsroom/national-releases/2026/0511-usps-recommends-competitive-price-changes-for-july-2026.pdf); [USPS: 2026 holiday temporary price change](https://about.usps.com/newsroom/national-releases/2026/0825-usps-announces-temporary-price-change-for-2026-holiday-shipping-season.htm); [USPS DMM 283](https://pe.usps.com/text/dmm300/283.htm)
- **Landed cost (from the brief and project notes):** a replacement shipment from AU to the US costs about A$15-17 (brief). Bulb COGS is A$2.32 (TrueProfit, project notes 8 Dec 2026). Not web-sourced.

### Inferences
**Per-claim cost (1 bulb from AU)**
- A$15-17 shipping plus A$2.32 bulb = A$17.32-19.32 ≈ **US$11.5-12.8** at 1.504 AUD/USD.
- Per subscriber per month:

| Yearly claim rate | Per subscriber per month |
|---|---|
| 5% | ≈ $0.05 |
| 10% | ≈ $0.10 |
| 25% | ≈ $0.26 |

- **A "fresh bulb every year" for every member** (a perk from the project's v5 plan notes) costs about US$12/year ≈ **$1.00 per subscriber per month** if shipped alone. Putting it inside a Subscribe & Save delivery that's going out anyway costs about A$2.32 (US$1.54) per year ≈ $0.13/month.
- **App choice:** at low volume, a free tier (Dyrect free, Warrantix free for 30 a month, WarrantySure free for 25 registrations) plus a manual $0 draft order is enough. Move to WarrantyOS ($19) or Covered ($39, AI photo check) once claims exceed a few per week.

**Fraud and abuse controls** (from app features plus common practice; the practices themselves aren't sourced):
- Require an active subscription tag and a minimum tenure, e.g., 60 days, before the first claim.
- Require a photo of the failed bulb (with the batch or label visible), using WarrantySure, Covered and WarrantyOS photo claims.
- Cap claims at N bulbs a year per member.
- Ship only to the address on file.
- Match the claim to an original order through the app's registration.
- Flag repeat claimants.

**Wording:** don't call it a "lifetime warranty", and don't imply non-members aren't covered by statutory guarantees. Project notes from 8 Dec 2026 flagged this for Australian Consumer Law. US state warranty and FTC Magnuson-Moss rules weren't researched here.

**Shipping:** a US 3PL holding spare bulbs would likely cut per-claim cost well below US$11.5. A light-parcel USPS Ground Advantage rate is in the single dollars, but the exact figure isn't confirmed, so treat this as unverified. 3PL storage and pick fees weren't researched.

**Who gets it:** subscribers only. This is the perk that justifies the recurring fee. Ordinary buyers keep statutory warranty coverage handled through normal support.

### Gaps
- Exact USPS Ground Advantage commercial prices for a 4-8 oz parcel by zone (2026), and US 3PL fees, weren't found.
- I found no data on actual failure or claim rates for rechargeable LED emergency bulbs.
- Mulberry (pricing) wasn't researched, and Extend's revenue-share percentage isn't public in the sources found.
- Canada replacement shipping cost (AU → CA) wasn't researched.

---

## 8. How Kaching Subscriptions and Shopify subscription APIs/selling plans let a brand tag subscribers and gate perks; limits

### Takeaway
Kaching Subscriptions ($9.99-24.99/month by subscription revenue, no transaction fees) runs on Shopify's native subscription contracts. It sends events to Klaviyo, Omnisend and Shopify Flow. Its listing doesn't document automatic customer tagging, so the reliable route is Shopify Flow: the "Subscription contract created" trigger plus "Add customer tags" (with a short wait). A matching removal flow is needed for cancellations. Tag-based gating has a known failure mode: tags left on after cancel. So gated perks should also check contract status, or claims should be validated against an active subscription.

### Cited Findings
- **Kaching Subscriptions pricing:** free on development stores. Starter $9.99/month (up to $1,000/month subscription revenue), Basic $14.99 (up to $3,000), Growth $24.99 (up to $10,000). All have a 14-day trial and "no transaction fees & no hidden charges". — [Shopify App Store: Kaching Subscriptions](https://apps.shopify.com/kaching-subscriptions)
- **Kaching Subscriptions features:**
  - Pay-per-delivery and prepaid plans; a customer portal (pause, skip, swap, cancel); cancel flows with reason and offer, and A/B tests; payment retry; BOGO/BXGY and dynamic-pricing discount types.
  - Analytics; Klaviyo, Omnisend and Shopify Flow events; Kaching Bundles integration; works with Checkout, Customer Accounts and POS.
  - "Memberships" as a subscription type; streaks and free gifts for loyal subscribers.
  - Launched 11 June 2025; rated 5.0 from about 1,300 reviews.
  - Customer tagging isn't mentioned on the listing.
  — [Shopify App Store: Kaching Subscriptions](https://apps.shopify.com/kaching-subscriptions)
- **Shopify Flow:** the "Subscription contract created" trigger fires when a user or third-party app creates a subscription contract, and gives access to the customer. Shopify's "Add customer tags" action supports this trigger. Shopify's template waits 5 minutes for the subscription app to finish, then adds tags based on subscription frequency. — [Shopify Flow: Subscription contract created](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/subscription-contract-created); [Shopify Flow: Add customer tags](https://help.shopify.com/en/manual/shopify-flow/reference/actions/add-customer-tags)
- **Comparable apps:** Recharge documents a paid membership programme built with Shopify Flow. Appstle and Skio document tagging subscribers to drive perks; some apps keep an "active" tag until every subscription is cancelled. — [Recharge: membership program with Shopify Flow](https://docs.getrecharge.com/docs/offering-a-membership-program); [Appstle: tag subscribers to offer perks](https://intercom.help/appstle/en/articles/5190111-how-to-tag-recurring-orders-and-subscribing-customers-and-use-them-to-offer-perks); [Skio: subscription tags](https://help.skio.com/docs/subscription-tags)
- **Known failure:** Appstle Memberships reviewers report tags not removed after cancellation, which gave former members continued access. — [Appstle Memberships reviews](https://apps.shopify.com/appstle-memberships/reviews?rating=1)

### Inferences
**Recommended wiring (low cost, all native)**
1. A Kaching Subscriptions selling plan on the bulb product (Subscribe & Save), or a separate "Ready Club" membership product if the club is sold on its own.
2. A Flow workflow: "Subscription contract created" → wait 5 minutes → add tag `ready-club-active` (and maybe `ready-club-since-YYYY-MM`).
3. A second Flow workflow on contract status change (cancelled, expired or failed past retries) → remove the tag. Shopify has a "Subscription contract updated" doc page, but which status triggers Kaching fires wasn't confirmed.
4. Kaching's Klaviyo events start the "welcome to the club" flow, alert opt-in (SMS consent captured separately), annual "test your bulbs" reminders, and the claim-form link.
5. A theme page or customer-account block visible only to tagged customers. The warranty app checks the tag at claim time.

**Limits and risks**
- Tag drift on cancellation (from the reported failures above): run a weekly audit Flow.
- Kaching's revenue-banded pricing: the Growth cap is $10,000/month subscription revenue, and above that the price isn't listed.
- Kaching's tagging and Flow event names are undocumented publicly; confirm with Kaching support (support@kachingappz.com, from a review reply) or on a dev store.
- Mastercard negative-option rules for physical-goods subscriptions (from project notes) also shape how the club is offered (no free trial).

### Gaps
- Which Kaching events reach Shopify Flow (created, cancelled, paused, renewal), and whether Kaching tags customers itself, isn't documented publicly.
- Whether Kaching's "memberships" type can sell a stand-alone club with no physical product each cycle wasn't confirmed.
- Shopify's own limits on selling plans (e.g., per-product selling-plan group counts) and payment-gateway requirements weren't researched.

#### Consolidated build sheet (inference, built from the findings above; per-customer figures use the stated assumptions)

| Perk | Recommended tools | Per-customer cost (USD) | Monthly fixed | Setup effort | Main risks | All buyers or subscribers |
|---|---|---|---|---|---|---|
| PDF guides (blackout checklist, recharge/storage guide) | Shopify Digital Products (free) on a $0 gift variant; thank-you page block; Klaviyo/Shopify Messaging email; optional Sky Pilot | ≈ $0-0.001 per order | $0 (Sky Pilot $0-9) | Low (hours) | Re-upload per variant; fulfilment-status quirk | All buyers |
| Personalised household blackout plan | Tally (free) → Make Core → Claude Haiku 5.5 or rules-only template → PDFMonkey → email | ≈ $0.01-0.04 variable; ≈ $0.06-0.16 all-in at 300/month | ≈ $16-35 | Medium (1-3 days plus legal review) | Health data (WA/NV/CT, PIPEDA); AI advice accuracy | All buyers (basic); subscribers (updates, family copies) |
| Weather/outage alerts ("Live Doomsday Alerts") | NWS + ECCC feeds (free) → matcher (Make or small server) → Klaviyo SMS or Twilio 10DLC + email | ≈ $0.05-0.13 per subscriber per month at 1,000 subs (1-4 alerts); ≈ $0.30-0.38 at 100 subs | ≈ $3-27 plus one-time $20-61 registration | Medium-high (geocoding, filtering, 10DLC, consent) | Alert fatigue; outage data needs a paid licence; liability if an alert is missed; "Doomsday" tone | Subscribers |
| Family check-in tool | Point to Snug free plan or family group chat; optional weekly "reply OK" SMS | $0 (guide); ≈ $0.10/month weekly SMS; ≈ $0.63/month daily SMS (avoid) | $0 | Low | Implying an emergency service | All buyers (guide); subscribers (weekly check-in) |
| Members' club / community | Flow tag + gated page; private Facebook group; Appstle only if selling a stand-alone club | ≈ $0 | $0 (Appstle $0-19; Skool $9; Circle $89) | Low-medium | Tag drift; moderation time | Subscribers (gated area); FB group optional for all |
| Priority help line / concierge | Quo Starter number + founder/VA callbacks; AI agent only for triage | ≈ $0.04-0.18 per member per month (5% contact rate) | $15-33 per seat | Low | Storm-day surges; promise of response time | Subscribers |
| Free replacement bulbs | Kaching tag check + Dyrect/Warrantix free or WarrantyOS $19/Covered $39 → $0 draft order | ≈ US$11.5-12.8 per claim from AU; ≈ $0.05-0.26 per sub per month at 5-25% yearly claims; ≈ $1.00/month if a yearly free bulb ships alone | $0-39 | Medium | Shipping cost from AU; abuse; warranty wording | Subscribers |
| Member pricing | Kaching subscription discount (20% S&S) or tag-based discount | Margin cost only (see project margin floors) | $9.99-24.99 (Kaching) | Low | Subscriber price below margin floors (project notes) | Subscribers |
| Annual "test your bulbs" reminder | Klaviyo/Shopify Messaging flow at order date + 365 days (email; optional SMS) | ≈ $0.001 email / ≈ $0.02 SMS per year | $0 | Low | Consent for SMS | All buyers (email); subscribers (SMS) |
