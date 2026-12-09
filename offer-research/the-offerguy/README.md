# Subscription buy boxes: the "@the_offerguy" request

**Captured:** 9 Dec 2026, live product pages in an iPhone-size browser (headless Chromium, 390×844 at 2x). Prices are in USD as served to this session's connection. Pop-ups were closed, and fixed headers and chat widgets were hidden before each screenshot.

**Ad-traffic check:** every page was loaded a second time with `?utm_source=facebook&fbclid=test` and the buy-box text was compared. Two brands change for ad visitors: **Resilia** and **Rivanta**.

## Read this first: coverage

**I could not find the X account @the_offerguy or any of its posts.** By the brief, X itself (and any X mirror) was off limits, so I searched for the account elsewhere and found nothing:

- **Web search** (more than 15 queries): `"the_offerguy"`, `"@the_offerguy"`, `theofferguy`, `"the offer guy"` combined with ecommerce, subscription, buy box, offer box, teardown, newsletter, podcast and LinkedIn, and the handle restricted to x.com/twitter.com results (search-engine snippets only, no page opened). None of it returned anything tied to the handle. The only near matches look unrelated: **@Offerguy2**, a 2021 X account with 5 posts and a joke bio, and a YouTube channel **@theofferguy**, a "deals & promotions" channel with no sign of ecommerce offer content.
- **Other channels checked directly:**
  - Instagram and Threads `@the_offerguy`: both behind a login wall. Not opened.
  - TikTok `@the_offerguy`: "user doesn't exist".
  - Linktree (`the_offerguy`, `theofferguy`): not found.
  - Beehiiv, Substack and Gumroad (`theofferguy`): 404.
  - Whop `theofferguy`: "whop doesn't exist".
  - `theofferguy.com`: empty response.
  - YouTube `@the_offerguy`: 404.
- DuckDuckGo, Brave, Google, Mojeek and Yahoo answered scripted searches with bot challenges or empty pages.

So I can't say who runs the account, and **none of the brands below is confirmed to come from his posts.** I picked them myself: subscription buy boxes that are well known in the ecom "offer" niche, the ones already in this repo (Resilia and Lymphoria from the @Ecomvikings and @TheOfferWizzard posts, and Rivanta), plus a few subscription-first DTC brands. To get his actual list, someone needs to open his profile on X and note the brands, or paste the posts here. Each brand then takes a few minutes to add with the same script.

**Checked but left out:**
- **Bloom Nutrition** Greens (`bloomnu.com/products/greens-superfoods`) offered only "One-Time Purchase" on 9 Dec: no subscription box.
- **AG1** (`drinkag1.com`) answered with a Vercel "Security Checkpoint" (HTTP 429). I didn't try to get past it.

| # | Brand | Product type | Where the subscription sits | Screenshots |
|---|---|---|---|---|
| 01 | Resilia | Softgels, consumable | Side-by-side One-time vs Subscribe cards; gifts locked "Subscribers only". **Ad visitors get a subscription-only page.** | `01-resilia.png`, `01-resilia-subscribe.png`, `01-resilia-fb-ad.png` |
| 02 | Lymphoria | Drops, consumable | Subscription only (no one-time option shown) | `02-lymphoria.png` |
| 03 | Grüns | Gummies | Stacked radio cards, subscribe pre-selected; renewal price under the button | `03-gruns.png`, `03-gruns-onetime.png` |
| 04 | Primal Queen | Bundle builder | Frequency step; gifts padlocked for one-time | `04-primal-queen.png`, `04-primal-queen-onetime.png` |
| 05 | Javvy | Coffee | Two tabs plus a quantity price ladder | `05-javvy.png`, `05-javvy-onetime.png` |
| 06 | Obvi | Capsules | Pill radios plus a frequency dropdown; "program" tiers | `06-obvi.png`, `06-obvi-onetime.png` |
| 07 | Create | Gummies | Subscription card with the button inside; one-time is a text link | `07-create.png`, `07-create-onetime-link-opens-cart.png` |
| 08 | Pique | Electrolyte sticks | Plan-length cards; gifts only on the 3-month plan; one-time is a text link | `08-pique.png`, `08-pique-1-month.png` |
| 09 | Magic Mind | Shots | Quantity rows (all subscription); one-time is a text link | `09-magic-mind.png` |
| 10 | Arrae | Capsules | Plan-length cards plus a one-time row | `10-arrae.png` |
| 11 | Cymbiotika | Liquid supplement | Subscribe panel with a 30/90-day choice; add-on for subscribers only | `11-cymbiotika.png`, `11-cymbiotika-onetime.png` |
| 12 | Ka'Chava | Shakes | 3-step builder; gift and savings chips lock for one-time | `12-kachava.png`, `12-kachava-onetime.png` |
| 13 | Rivanta | **Durable** (power bank) | Membership checkbox under the tiers. **Pre-ticked, with the price hidden, for ad visitors.** | `13-rivanta.png`, `13-rivanta-club-ticked.png`, `13-rivanta-fb-ad.png` |

Rivanta is the closest match to an emergency light bulb: a product you buy once, with recurring revenue from a club. The others are consumables, where the product itself refills.

---

## 01. Resilia: Oil of Oregano softgels

- **URL:** https://resilia.shop/products/oregano-otp. Ad visitors are redirected to https://resilia.shop/products/resilia-oil-of-oregano-softgels.
- **Screenshots:** `01-resilia.png` (direct visit, default state), `01-resilia-subscribe.png` (after clicking "Subscribe and save"), `01-resilia-fb-ad.png` (ad visitor).
- **Above the box:** an eyebrow ("Daily Digestive Support"), the headline "Supports healthy digestion.", a spec line and a 4-icon benefit grid.
- **Header:** "Subscribe & Save $79.99". In subscribe mode it becomes "$54.99 ~~$104.97~~ · HOLIDAY SALE - Save $50".
- **Tiers** (stacked cards, middle one pre-selected, image on the left):

  | Tier, one-time mode | Price | Per unit | Tier, subscribe mode | Price | Per unit | Badge / extra |
  |---|---|---|---|---|---|---|
  | Buy One | $39.99 | $39.99/bag + shipping | Buy One | $34.99 ~~$39.99~~ | $34.99/bag | — |
  | **2 Bags** | $79.99 | $39.99/bag + shipping | **Buy 2 Get 1 Free Gift** | $54.99 ~~$104.97~~ | $27.50/bag | Most Popular; "FREE Bamboo Lid Jar ($24.99 Value)", which shows 🔒 SUBSCRIBERS ONLY in one-time mode |
  | 3 Bags | $99.99 | $33.33/bag + shipping | Buy 3 Get 2 Free Gifts | $79.99 ~~$159.95~~ | $26.66/bag | "Free Shipping" tab |

  The tier names, prices and per-unit prices all change when the purchase type changes.
- **Gifts:** a "GIFTS UNLOCKED · SUBSCRIBERS ONLY" strip: FREE Shipping ~~$4.95~~ + FREE Bamboo Lid Jar ~~$24.99~~ + FREE Habit Helper ~~$14.99~~. In one-time mode all three are greyed out with padlocks. In subscribe mode the first two light up, and the third is blurred and marked "Locked" (it needs the 3-bag tier).
- **One-time vs subscribe:** two cards side by side under the gifts.
  - *One-time $79.99*: ✗ $4.95 shipping, ✗ No free gifts, ✗ No discount.
  - *Subscribe and save $54.99 ~~$79.99~~*: ✓ Save $29.95, ✓ Free shipping, ✓ 1 free gift, ✓ "Then $39.99/bag every 30 days, cancel anytime".

  **One-time is pre-selected** for direct visitors.
- **Delivery line:** "● Order today for delivery by **Sat, Dec 12**", between dashed rules.
- **Button:** "Add To Cart [ $79.99 ] →", with the price in a pill. Under it: "One-time order, no subscription · Terms". In subscribe mode: "Add To Cart ~~$104.97~~ $54.99" and "⟳ $79.99 every 30 days | ⏱ Stop or cancel anytime".
- **Guarantee:** not in the box (it sits in the accordion below).
- **Renewal:** shown in dollars under the button. The first order is $54.99 and the renewal is $79.99, which is **higher than the first order**.
- **Ad visitors** (`01-resilia-fb-ad.png`): redirected to a different page with a different headline ("A Calmer Gut Starts Here"). The box is subscription-only with no one-time card: "Add To Cart ~~$104.97~~ $54.99", "Ships from the US", and under the button "Refills Ship Every 30 Days ($39/ea) Stop or Cancel Anytime".
- **Risky patterns:**
  - Ad visitors can't buy one-time.
  - Their renewal line gives only "$39/ea", not the total (2 bags is about $78 every 30 days).
  - Two different anchor prices for the same order: ~~$79.99~~ on the subscribe card, ~~$104.97~~ on the header and button.

## 02. Lymphoria: Lymphatic Drainage Drops

- **URL:** https://lymphoria.co/products/natures-sunrise-lymphatic-drainage-supplement. Same box for ad visitors.
- **Screenshot:** `02-lymphoria.png`.
- **Above the box:** the title, "Rated 4.9 'Excellent' | 14,753+ Reviews", the gallery, a **"93% Sold" stock bar**, a "See Nutrition Info" button and 3 benefit rows.
- **Header:** none. The tier cards start right away.
- **Tiers** (stacked, middle one pre-selected):
  - Buy One: $34.99 ~~$39.99~~, "You save $5.00".
  - **Buy 2, Get 1 FREE GIFT**: $54.99 ~~$94.98~~, "You save $39.99". Most Popular. Includes FREE Lymphatic Massage Brush ($14.99 value).
  - Buy 3, Get 3 FREE GIFTS: $79.99 ~~$134.96~~, "You save $54.97". Best Deal, Free Shipping tag. When selected, it lists 2x drops + 1x Vitamin D3 ($99.99 value) + Massage Guide + Shipping + Brush.

  The struck-through price includes the gift's value (2 × $39.99 + $14.99 brush ≈ $94.98).
- **Feedback card:** "Good Choice! You save $39.99 compared with buying individually."
- **Gifts:** a "GIFTS UNLOCKED" strip showing the brush as FREE ~~$14.99~~. The other two (Guide, Shipping) are blurred with a padlock and "Locked" until the 3-pack is chosen.
- **One-time vs subscribe:** **no one-time option is visible.** The only sign it's a subscription is the line under the button.
- **Delivery line:** "● Ready to ship - arrives by **December 12th**".
- **Button:** "Add To Cart – $54.99 ~~$94.98~~", with **"30-Day Money Back Guarantee" printed inside the button**.
- **Under the button:**
  - A "Cyber Week Sale - 40% Off" countdown showing **00 HRS 00 MINS 00 SECS**: an expired timer still on the page.
  - "⟳ Refills Ship Every 30 Days | ✗ Cancel Anytime".
  - Payment icons.
- **Renewal:** cadence only (every 30 days). **The renewal price isn't shown in the box.**
- **Risky patterns:**
  - Subscription is the only path, and the word "subscription" never appears.
  - No renewal price.
  - A countdown left at zero.

## 03. Grüns: Superfood Gummies

- **URL:** https://gruns.co/products/gruns. Same box for ad visitors.
- **Screenshots:** `03-gruns.png` (default, Subscribe & Save selected), `03-gruns-onetime.png`.
- **Header:** "★★★★★ 4.8/5.0 (100,000), 1M+ Customers", the title, a one-line promise and 4 ✓ benefits.
- **Selectors before the price:**
  - Flavor cards: Original / *Limited Edition* Very Merry Cherry Lime.
  - Sugar level: Low Sugar / Sugar-Free.
  - **"How many Adults?"**: a 1 / 2 segmented control with a dashed "Buy 2 Save $5" tag. Quantity is framed as *people*.
- **One-time vs subscribe:** "Autoship and Save:" heading, then stacked radio cards.
  - **Subscribe & Save** (pre-selected, "25% OFF" corner badge): "28 packs each 4 weeks", $49.99 ~~$66.65~~, **$1.79/day**; ✓ Free Shipping Today, ✓ Cancel Or Skip Anytime, ✓ 30-Day Money-Back Guarantee.
  - **One Time Purchase**: "28 packs delivered once", $66.65, $2.38/day. When selected it shows "No Free Shipping · No First Order Discount".
- **Gifts:** none in the box.
- **Button:** "**Start Now**" (no price). Under it, in subscribe mode only: "*Renews at $49.99 each 4 weeks. Cancel anytime.*"
- **Guarantee:** a "Less than 2% of customers use our Money-Back Guarantee" card, then an icon row (30-Day Money-Back, clinically and 3rd-party tested, HSA/FSA eligible).
- **Renewal:** stated plainly, in dollars, with cadence. This is the clearest disclosure in the set.

## 04. Primal Queen: "Everyday Foundation Bundle" builder

- **URL:** https://primalqueen.com/pages/build-your-bundle, linked from the homepage. The homepage doesn't link a single-product page for the core product, and its "Unlock Your True Power" landing page (`/pages/pq7`) has no buy box near the top. Same box for ad visitors.
- **Screenshots:** `04-primal-queen.png` (default, Subscribe & Save), `04-primal-queen-onetime.png`.
- **Header:** "The Everyday Foundation Bundle". Promise line: "Get up to **15% OFF One-Time** & up to **20% OFF Subscription Bundles + Free Gifts when subscribing**".
- **Step 1, Choose Your Products:**
  - A progress bar: 2 Pack / 3 Pack / 4 Pack. Discounts are 10% / 15% / 20% on subscription and 5% / 10% / 15% one-time.
  - Five product rows with −/0/+ steppers. Prices **change with the purchase type**:

    | Product | Subscription | One-time |
    |---|---|---|
    | Beef Organs | $39 | $54 |
    | Colostrum | $29 | $39 |
    | PQ7 | $44 | $58 |
    | Goddess Bites | $49 | $69 |
    | Marrow | $44 | $68 |
- **Step 2, Choose Your Frequency:**
  - One-Time Purchase: a plain radio row.
  - **Subscribe & Save** (pre-selected, expanded, pink gradient): a "Delivered Every Month" dropdown and a "You've unlocked FREE GIFTS" card with 4 gift photos, each with a check mark (no names or values), plus "1M+ Happy Customers · 4.6/5".

  In one-time mode, the gift card reads "Subscribe to Save FREE GIFTS" and **each gift has a padlock**.
- **Button:** "**Add 2 More**". It tells you what's missing until the minimum pack is reached.
- **Guarantee:** "365-Day Money Back Guarantee · Free Shipping+" under the button, then a review card.
- **Renewal:** cadence via the dropdown. No renewal price in the box.

## 05. Javvy: Protein Coffee

- **URL:** https://javvycoffee.com/products/protein-coffee. Same box for ad visitors.
- **Screenshots:** `05-javvy.png` (Subscribe & Save), `05-javvy-onetime.png`. Both are condensed: the box has 18 flavour rows, and 17 were cut out of the image.
- **Header:** "“Excellent” Based on 31,246 reviews", the title, "20 Servings per Bag", copy, "as low as **$24.95** ~~$39.95/ea~~ · SAVE UP TO 38%", 3 feature chips.
- **One-time vs subscribe:** **two tabs side by side.**
  - "Subscribe & Save · Every 30 days", with an "UP TO 38% OFF" tab badge (pre-selected).
  - "One-time purchase · Full price, ships once".

  The line under them changes: "**Free first order shipping** with subscription." vs "Unlock more savings with subscription! Easily cancel or swap flavors."
- **Tiers:** a quantity *slider* (1 / 2 / 3 / 4+ bags) instead of pack cards.
  - Subscription: $34.95, $32.95, $30.95, **$24.95/ea**.
  - One-time: $39.95, $37.95, $35.95, $35.95.
- **Flavors:** 18 rows with "ADD +" buttons or a stepper. Before any bag is added, the button reads "SELECT AT LEAST 1 BAG". The script added one bag of the first flavour.
- **Button:** "In Stock & Ready to Ship" above it; "ADD TO CART — $34.95 ~~$39.95~~"; then "30-Day Money-Back Guarantee · Safe & Secure Checkout". A "Subscribe & Save Benefits" panel follows ("1 bag refill ships every 30 days" …).
- **Gifts:** none in the box.
- **Renewal:** cadence shown. The renewal price is implied by the per-bag price but not stated as a renewal.

## 06. Obvi: Collagenic Fat Burner Capsules

- **URL:** https://myobvi.com/products/obvi-collagenic-fat-burner. The page loads with `?selling_plan=…` added to the URL, so subscription is pre-selected. Same box for ad visitors; only the Shop Pay button label differed.
- **Screenshots:** `06-obvi.png` (Subscribe & Save), `06-obvi-onetime.png`.
- **Above the box:** a "HOLIDAY SALE: 50% OFF SITEWIDE" bar, a holiday banner, a "15 MILL+ servings sold" badge on the image.
- **Header:** "COLLAGENIC™ FAT BURNER CAPSULES", a subtitle, "30 Servings | **$0.99 per serving**" (one-time: $1.17).
- **Tiers:** 3 tiles named as *programs*: **30-DAY START** (30% Off, pre-selected), 60-DAY PROGRAM (35% Off), 90-DAY PROGRAM (50% Off).
- **One-time vs subscribe:** two stacked pill radios.
  - ONE-TIME PURCHASE $34.99.
  - **SUBSCRIBE & SAVE 15%** $29.74 ~~$34.99~~, with a "DELIVERED EVERY 4 WEEKS" dropdown and ✓ Cancel Anytime, ✓ Money Back Guarantee, ✓ Exclusive Discounts, ✓ Always 15% Off, ✓ Free shipping.
- **Button:** a quantity stepper next to "ADD TO CART • $29.74", then a Shop Pay button and "More payment options". A "Complete your set" carousel follows.
- **Gifts:** none in the box.
- **Renewal:** "Always 15% Off" plus the cadence dropdown, so the renewal equals the first order.
- **Note:** the "30% / 35% / 50% Off" tier labels don't match the 15% in the price shown. The box doesn't say what those percentages are measured against.

## 07. Create: Creatine Monohydrate Gummies

- **URL:** https://trycreate.co/products/creatine-monohydrate-gummies. Same box for ad visitors.
- **Screenshots:** `07-create.png`; `07-create-onetime-link-opens-cart.png` shows what happens after clicking the one-time link (the cart drawer opens over the page).
- **Header:** "5844 Reviews · In Stock" badge, the title, a paragraph.
- **Step 1, flavor:** a grid of 8 flavours with Best Seller / New tags.
- **Step 2, size:** 3 Months 90 Count ($1.79/day) **BEST VALUE**, pre-selected; 2 Months 60 Count ($1.85/day); 1 Month 30 Count ($1.93/day).
- **Subscribe:** a card with a "MOST POPULAR" tag: "Autoship & **SAVE 25%**" ~~$218~~ **$161**, "3 Months 90 Count · $1.79 / Day · You're saving $56". It has its **own orange "ADD TO CART" button inside the card**, then 3 icon perks: First order ships FREE · VIP discounts & perks · Pause, edit or cancel anytime.
- **One-time:** an **underlined text link** under the card: "One-Time Purchase - ~~$218~~ $201 ($2.23 / Day)". Clicking it **adds to cart straight away** (no toggle). The cart drawer then offers:
  - an "**Upgrade to Subscription & SAVE 16%**" button,
  - a "Why Subscribe & SAVE?" list (Save on your first order, VIP discounts & perks, Always free shipping, Pause/edit/cancel anytime),
  - a free-shipping progress bar,
  - "Buy 3 save 7% / Buy 4 save 12% / Buy 5 save 17%" chips.
- **Trust row:** 90-Day Money Back Guarantee · Ships Within 1 Business Day · Over 100K+ Happy Customers; "HSA/FSA eligible · Save an average of 30%".
- **Gifts:** none in the box ("VIP discounts & perks" is vague).
- **Renewal:** not stated in dollars in the box.

## 08. Pique: B•T Fountain (beauty electrolyte)

- **URL:** https://www.piquelife.com/products/bt-fountain. Same box for ad visitors.
- **Screenshots:** `08-pique.png` (default, 3-month plan), `08-pique-1-month.png`.
- **Header:** "★★★★★ (2,063 Reviews)", the title, 3 ✓ ingredient claims.
- **Tiers** ("Supply length", stacked radio cards; only the selected card expands):
  - **3-MONTH SUPPLY**, Save 20% (pre-selected): **$54.40/mo** ~~$68~~. Expanded: "**Billed $163.20 every 12 weeks** · $1.94/day"; ✓ Free welcome kit – $95 value, ✓ 20% off - Save $40, ✓ Free shipping, ✓ Pause or cancel anytime, ✓ 90-day money-back guarantee; then "**4 FREE GIFTS WITH YOUR FIRST ORDER**": Fountain Bottle ~~$30~~, Sample Pack ~~$30~~, Frother ~~$20~~, Beaker ~~$15~~, as thumbnails.
  - 1-MONTH SUPPLY, Save 10%: $61.20/mo ~~$68~~. Expanded: "Billed $61.20 every 4 weeks · $2.19/day"; ✓ 10% off, ✓ Pause or cancel anytime, ✓ 90-day guarantee. **No gifts.**
- **Gifts:** tied to *plan length* (3-month only) rather than quantity.
- **One-time vs subscribe:** subscription cards only. One-time is a **text link under the button: "BUY ONCE $68"**.
- **Button:** "ADD TO CART • $68".
- **Renewal:** the billing amount and cadence are shown in the expanded card.
- **Risky pattern:** **the button reads "$68" whichever plan is selected**, while the 3-month plan bills $163.20. The headline price is per month ("$54.40/mo") while the charge is for 12 weeks.

## 09. Magic Mind: Mental Performance Shot

- **URL:** https://magicmind.com/products/mental-performance-shot-original. Same box for ad visitors.
- **Screenshot:** `09-magic-mind.png`.
- **Header:** "👁 300+ people viewing", "Original", 4.3 (2061 reviews), the gallery, "Sharper mind. *Sustained energy.*", 5 ✓ features.
- **Variant:** "Select your caffeine level": Free (0mg) / **Original (55mg)** / MAXX (165mg).
- **Tiers** ("Select your frequency", radio rows, all subscription):
  - 15 bottles: 50% off, ~~$89.25~~ $44.63.
  - **30 bottles**: 58% off, ~~$178.50~~ $74.25 (MOST POPULAR, pre-selected). Expanded: 100-day money-back guarantee · $2.48 per bottle · Monthly delivery ⓘ · Free 3-5 day shipping.
  - 60 bottles: 60% off, ~~$357.00~~ $142.80.
- **Button:** "ADD TO CART". One-time is a text link: "**one time purchase $178.50**".
- **"Your subscription" summary box:** 30 bottles delivered monthly; 100-day money-back guarantee "(less than 1.2% of people actually use it)"; Free 3-5 day shipping; "**58% off your order, then 45% forever**"; Pause skip or cancel any time.
- **Gifts:** none.
- **Renewal:** given as a percentage, not dollars. By my calculation, 45% off $178.50 is about $98.18/month; the page doesn't show that number.

## 10. Arrae: Bloat Capsules

- **URL:** https://www.arrae.com/products/bloat. Same box for ad visitors.
- **Screenshot:** `10-arrae.png`.
- **Header:** ★ 4.85 (3491 reviews), "BLOAT CAPSULES", a subtitle, 3 bullets.
- **Tiers** (stacked radio cards; the first sits under a black "**BEST VALUE · SAVE 30%**" band):
  - **3 Month Delivery** (pre-selected): "3 month supply, delivered every 3 months", $115.50 ~~$165~~, $38.50/Month. "SUBSCRIPTION BENEFITS": ✓ 20% off recurring orders, ✓ Free shipping on every order, ✓ Skip, pause or cancel anytime, ✓ Free gifts, cash back, and exclusive perks.
  - 1 Month Delivery: $44 ~~$55~~, $44/Month, "SAVE 20%". Its benefits say 10% off recurring orders.
  - 1 Time Purchase: "1 month supply, delivered once", $55.
- **Button:** "ADD TO CART $115.50 ~~$165~~".
- **Gifts:** vague ("Free gifts, cash back, and exclusive perks").
- **Renewal:** as a percentage. The first order gets 30% (or 20%) off, then 20% (or 10%) on renewals, so **renewals cost more than the first order** (about $132 per 3 months by my calculation; not shown).

## 11. Cymbiotika: Liposomal Magnesium Complex

- **URL:** https://cymbiotika.com/en-us/products/magnesium-complex. Same box for ad visitors.
- **Screenshots:** `11-cymbiotika.png` (Subscribe & Save), `11-cymbiotika-onetime.png`.
- **Header:**
  - the title,
  - "4.9 | (6,130)" next to a "10.00 TrustScore" badge,
  - an **authority card**: "Clinicians' Choice — 1,017 clinicians share this on FrontrowMD without compensation",
  - "may help with" ✓ chips.
- **One-time vs subscribe:** a dark "Save 20% ⌄" band sits on top of the Subscribe panel (pre-selected).
  - **Subscribe & Save** $54.40 ~~$68.00~~: "1 box delivered every 30 days. Pause, skip or cancel anytime". Inside it, two cadence tiles: **30 days** (20% off, $54.40/box) and **90 days** (BEST VALUE, 30% off, 3 boxes per delivery, $47.60/box).
  - Below it, a pill radio: One-time Purchase $68.00.
- **Add-on for subscribers only:** an unticked checkbox, "Add 100+ biomarker test **87% off** — In-lab test + 1 year of Hundred App — $25 ~~$199~~". It **disappears in one-time mode**.
- **Button:** "Add to Cart" (no price). Under it, icons: Free shipping on every order · 60-Day money back guarantee · Pause, skip or cancel anytime (the last icon drops in one-time mode).
- **Renewal:** cadence shown. The price stays the same per box (not restated).

## 12. Ka'Chava: meal shake

- **URL:** https://www.kachava.com/products/shakes. Same box for ad visitors.
- **Screenshots:** `12-kachava.png` (Subscribe & Save), `12-kachava-onetime.png`.
- **Step 1, Select Quantity:** "~~$69.95~~ $59.95 per Bag (15 Shakes)" ($69.95 one-time). Tiles: 15 Day Supply / **30 Day Supply** (MOST POPULAR, pre-selected) / 45 Day Supply. A free-shipping progress bar: "Congrats! You get FREE shipping!"
- **Step 2, Choose Flavors:** a flavour dropdown per bag (Vanilla BEST SELLER, Strawberry).
- **Step 3, Finish Order:**
  - **Subscribe & Save 15%** (BEST VALUE, pre-selected): $3.99 / Serving; ✓ Save $10 on every bag, ✓ Exclusive offers & giveaways, ✓ Convenient 30 day delivery, ✓ No commitment, cancel any time. Nested **gift card**: "Free Gift - 5 Flavor Variety Pack · $25 VALUE · Included with 2+ bag subscription", with 6 sachet images and a green check. In one-time mode it shows a 🔒 and "Unlocked with 2+ bag subscription".
  - One-Time Purchase: $4.66 / Serving.
- **"Complete Your Routine":** an unticked checkbox upsell, "Add Digestive Boost ~~$49.90~~ $22.76" ($29.90 one-time), "Save an extra $20 when you add our new digestive boost to your 2 bag subscription".
- **Order summary line:** "2 Bags / 30 Servings ~~$139.90~~ $119.90" (one-time: $139.90), then "Review order summary".
- **Button:** "Add to Cart →".
- **Savings tally under the button:**
  - Subscribe: "Congrats! You're Saving $55!" with chips FREE SHIPPING $10 Value ✓ · SUBSCRIPTION $20 Value ✓ · FREE GIFT $25 Value ✓.
  - One-time: "You're Saving $10!", the subscription and gift chips padlocked, and "**Choose subscription to save an additional $45!**".
- **Guarantee:** "Love-it Guarantee · Secure Checkout · Fast Shipping".
- **Renewal:** "Save $10 on every bag" and "30 day delivery". The renewal total isn't restated.

## 13. Rivanta: Emergency Power Bank (durable product, membership club)

- **URL:** https://tryrivanta.com/products/powerbank. See also [../rivanta/README.md](../rivanta/README.md) (7 Dec teardown); today's capture matches it.
- **Screenshots:** `13-rivanta.png` (direct visit), `13-rivanta-club-ticked.png` (club ticked by hand), `13-rivanta-fb-ad.png` (ad visitor).
- **Header:** Trustpilot "Excellent 4.7 out of 5", the title, "$49.99 ~~$69.99~~ SAVE 29%", "#1 BESTSELLER OF 2025 'The best quality in the world!'".
- **Tiers:** 3 columns with *audience* headers. Each column has a radio, "Save $X!", the price with compare-at, and a product card.
  - For You: One Power Bank, $49.99 ~~$69.99~~.
  - **For You + Yours**: Buy 2 & Get 1 FREE, $99.99 ~~$209.97~~ (pre-selected).
  - For The Family: Buy 3 & Get 2 FREE, $149.99 ~~$349.95~~.
- **Membership:** a dashed checkbox card, "**Rivanta® Survival Club** — Lifetime Warranty • Free Returns • Exclusive Discounts • First Month Free then $14.95/month • Cancel Anytime". **Unticked for direct visitors.**
- **Urgency:** "● Selling fast! 31 people are looking at this."
- **Button:** "🛒 Add to cart - $49.99 ~~$99.99~~". On load the button price doesn't match the pre-selected $99.99 tier; this showed in every capture.
- **Under the button:** "30-Day Money-Back Guarantee ✓ 30 Day Returns", payment icons, a "Watch Out For Cheap Replicas" box.
- **Ad visitors** (`13-rivanta-fb-ad.png`): the club box is **already ticked**, and the text loses its price ("…Exclusive Discounts • Early Access to New Products • Cancel Anytime"; "$14.95" appears nowhere).
- **Risky patterns:** for ad visitors the box is pre-ticked and the recurring price is hidden. This is exactly the pattern ROSCA and state auto-renewal laws target. Don't copy that part.

---

## Common patterns

1. **Subscription is the default.** 10 of 13 boxes pre-select subscription. Lymphoria shows no one-time option at all, and Resilia hides it from ad visitors. Only Resilia (direct visitors) pre-selects one-time, and Rivanta leaves its club unticked for direct visitors.
2. **One-time is played down** in three ways:
   - as a text link under the button (Create, Pique, Magic Mind; Create's link even skips the toggle and adds to cart at once),
   - as the last plain row (Grüns, Arrae, Cymbiotika, Ka'Chava, Primal Queen),
   - or removed (Lymphoria, Resilia for ad visitors).
3. **Gifts are what you lose by not subscribing.** Resilia, Primal Queen and Ka'Chava lock gifts with a padlock in one-time mode. Lymphoria and Resilia also lock gifts by tier, with blurred "Locked" tiles. Pique ties gifts to the longest plan. Cymbiotika's subscriber-only extra is a discounted partner add-on.
4. **Showing the loss** works better than listing the gains:
   - ✗ lists on the one-time card (Resilia),
   - "No Free Shipping · No First Order Discount" (Grüns),
   - padlocked savings chips plus "Choose subscription to save an additional $45!" (Ka'Chava),
   - "Subscribe to Save FREE GIFTS" with padlocks (Primal Queen).
5. **Three tiers, middle one pre-selected and badged "Most Popular".** Tiers are named as deals ("Buy 2, Get 1 FREE GIFT"), as durations ("30-Day Start / 60-Day Program", "15/30/45 Day Supply", "3 Months"), or by audience ("For You / For You + Yours / For The Family"). Javvy uses a quantity slider and Primal Queen a mix-and-match builder.
6. **Prices, names and per-unit figures change with the purchase type** (Resilia, Primal Queen, Javvy, Ka'Chava). Per-unit framing is everywhere: /bag, /day, /serving, /bottle, /mo.
7. **Renewal disclosure varies a lot:**
   - in dollars: Grüns "Renews at $49.99 each 4 weeks", Resilia "$79.99 every 30 days", Pique "Billed $163.20 every 12 weeks";
   - as a percentage only: Magic Mind "then 45% forever", Arrae "20% off recurring orders", Obvi "Always 15% off";
   - cadence only: Lymphoria, Create, Javvy, Cymbiotika, Ka'Chava.

   Arrae, Magic Mind and Resilia charge **more on renewal than on the first order**.
8. **Delivery-date line above the button** at Resilia and Lymphoria (dynamic date). Urgency elsewhere: a stock bar (Lymphoria 93% sold), viewer counts (Magic Mind, Rivanta), an expired countdown (Lymphoria).
9. **Guarantee next to the button:**
   - inside the button (Lymphoria),
   - as an icon row under the button (most),
   - as a statistic: "Less than 2% of customers use it" (Grüns), "less than 1.2% actually use it" (Magic Mind).
10. **Button text:** usually "Add to Cart" plus the price, sometimes with the compare-at struck through. Variations: "Start Now" (Grüns), "Add 2 More" (Primal Queen, changes as you build), "Select at least 1 bag" (Javvy, empty state).
11. **Ad visitors:** 2 of 13 brands change the box for `utm_source=facebook&fbclid=…` traffic. Resilia redirects to a subscription-only page; Rivanta pre-ticks the club and hides its price. These are the two riskiest patterns found.

## Components seen across boxes (builder palette)

| Component | Variants seen | Brands |
|---|---|---|
| Rating / review line | stars + count, "Excellent" Trustpilot, "1M+ customers" | all |
| Authority / proof badge | "#1 Bestseller", "Clinicians' Choice", "TrustScore", "15 MILL+ servings sold" | Rivanta, Cymbiotika, Obvi |
| Price header | price + compare-at + "SAVE x%" or "HOLIDAY SALE - Save $50" pill; "as low as $x" | Resilia, Rivanta, Javvy |
| Benefit bullets / chips | ✓ list, icon grid, chips | most |
| Variant picker | flavour cards, sugar level, caffeine level, size tiles, flavour dropdown per unit | Grüns, Magic Mind, Create, Ka'Chava, Javvy |
| Quantity: stacked tier cards | image + name + per-unit + price + compare-at, badge tab | Resilia, Lymphoria |
| Quantity: tier columns (3-up) | audience header, radio, "Save $X!" | Rivanta |
| Quantity: duration tiles | 30-Day Start / 60 / 90; 15 / 30 / 45 Day Supply; 3 / 2 / 1 Months | Obvi, Ka'Chava, Create |
| Quantity: slider / ladder | 1 / 2 / 3 / 4+ with per-unit price | Javvy |
| Quantity: segmented control | "How many adults? 1 / 2" + "Buy 2 Save $5" tag | Grüns |
| Quantity: mix-and-match builder | product rows with −/+ steppers and a pack-discount progress bar | Primal Queen |
| Tier badge | Most Popular, Best Value, Best Deal, Free Shipping, New, Limited Edition | most |
| Inline tier gift | "FREE X ($Y value)" + 🔒 "Subscribers only" | Resilia, Lymphoria |
| Gift strip | "GIFTS UNLOCKED" tiles: unlocked / padlocked / blurred "Locked", struck values | Resilia, Lymphoria, Primal Queen, Pique |
| Purchase type: comparison cards | One-time ✗ list vs Subscribe ✓ list, side by side | Resilia |
| Purchase type: tabs | two tabs, badge on the subscribe tab, helper line under them | Javvy |
| Purchase type: stacked radio cards | the selected card expands with a benefits list | Grüns, Arrae, Pique, Cymbiotika, Ka'Chava, Primal Queen |
| Purchase type: pill radios | price on the right, struck compare-at | Obvi, Cymbiotika |
| Purchase type: one-time text link | "BUY ONCE $68", "one time purchase $178.50" | Pique, Magic Mind, Create |
| Frequency selector | dropdown ("Delivered every 4 weeks / month"), cadence tiles (30 / 90 days) | Obvi, Primal Queen, Cymbiotika |
| Subscription benefits list | ✓ free shipping, cancel/skip anytime, x% off renewals, perks | most |
| Renewal disclosure line | "Renews at $X each 4 weeks", "$X every 30 days", "Billed $X every 12 weeks", "then 45% forever" | Grüns, Resilia, Pique, Magic Mind |
| "Your subscription" summary box | bullet recap of the plan | Magic Mind |
| Feedback card | "Good Choice! You save $X…" | Lymphoria |
| Savings tally chips | Free shipping / Subscription / Free gift values, padlocked when lost | Ka'Chava |
| Order summary line | "2 Bags / 30 Servings ~~$139.90~~ $119.90" | Ka'Chava |
| Checkbox add-on | for subscribers only, unticked (partner test, Digestive Boost); membership club | Cymbiotika, Ka'Chava, Rivanta |
| Free-shipping progress bar | "Congrats! You get FREE shipping!" | Ka'Chava, Create (cart) |
| Urgency | stock bar, "x people viewing", countdown | Lymphoria, Magic Mind, Rivanta |
| Delivery-date line | "Order today for delivery by Sat, Dec 12", "arrives by December 12th" | Resilia, Lymphoria |
| CTA button | price pill, compare-at in button, guarantee inside button, changes as you build ("Add 2 More"), empty state | all |
| Under-button microcopy | "One-time order, no subscription", "Refills ship every 30 days, cancel anytime" | Resilia, Lymphoria |
| Guarantee / trust row | icons; "less than 2% use it" | most |
| Express checkout | Shop Pay / "Buy it now" | Obvi |
| Cart-drawer subscription upgrade | "Upgrade to Subscription & SAVE 16%" + why-subscribe list | Create |

## Method notes

- The capture script (headless Chromium via Playwright) found the product title and the add-to-cart button, then screenshotted the page between them. It clicked the one-time and subscribe options where they existed and saved a screenshot whenever the box changed. Some brands needed hand-set selectors.
- The ad-traffic check loaded each URL once more with `?utm_source=facebook&fbclid=test` and compared the box text line by line.
- Nothing was bought. Creating carts (Javvy's flavour "Add", Create's one-time link) only touches the browser session.
- Pages change often (holiday sales were running on 9 Dec). Re-check a live page before relying on any number here.
