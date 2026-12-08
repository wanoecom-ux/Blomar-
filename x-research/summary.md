# How brands show subscription and membership offers in the buy box

Research for **Blomar LifeBulbs**: rechargeable emergency bulbs with a colour choice (Warm Yellow / White Light), packs of 4 / 6 / 10, free gifts per pack, and a planned opt-in monthly club, Ready Club ($14.95/mo, first month free).

Captured **8 Dec 2026** on each brand's live product page, at phone size (390 px), as a first-time visitor arriving directly (no ad link). Screenshots are in [`screenshots/`](screenshots/).

## How this was gathered (please read)

- **The X search wasn't done in your logged-in browser.** This session runs in the cloud and couldn't reach your MacBook: neither of the folders it shares through Remote Control is offered to cloud sessions. X search needs a login, so the six searches you listed weren't run on X itself, and X's own ranking of top posts isn't reflected here.
- **What I did instead:** searched for those phrases through public web search, picked brands from two published buy-box teardown lists ([Stay AI](https://stay.ai/blog/high-converting-buy-boxes/), [Yocto](https://yocto.agency/teardowns/)) and from our earlier research, then opened each brand's **live** product page and screenshotted the buy box. So the screenshots show what's on those pages today, not what an X post showed months ago.
- **X posts the public search did surface** (not opened, since X needs a login):
  - [@levelsio on a subscription-only landing page](https://x.com/levelsio/status/2051666826279461059), where "ships free monthly" was set in 10 px text. A warning about hiding the recurring charge.
  - The two posts you shared on 7 Dec (@Ecomvikings "Offer Boxes", @TheOfferWizzard on Lymphoria) are already written up in `offer-research/` on branch `claude/brave-rubin-ms62us`.
  - Everything else was Shopify app vendors (Kaching, V Bundles, Wizio) advertising quantity-break widgets, with no buy boxes worth keeping.
- **Couldn't capture:** AG1 (its site blocks automated browsers), Quip (the page didn't load), Copper Cow (no buy box rendered) and Happy Viking (sold out).

## At a glance

| # | Brand | Pack / quantity | Colour / variant | Free gifts | Subscription / club | Starts ticked? |
|---|---|---|---|---|---|---|
| 1 | [Shellblaster](https://shellblaster.co/products/raven) | 4 rows: Buy 1 / **Buy 2** / Buy 3+ / Full Kit | A colour dropdown **for each blaster** inside the selected tier | Box extras for everyone; mystery gift for members only | **Blaster Club**, $19.99/mo after a free month | **Yes**, with the price only in a pop-up ⚠️ |
| 2 | [Rivanta](https://tryrivanta.com/products/powerbank) | 3 columns: 1 / **Buy 2 Get 1** / Buy 3 Get 2 | None | None | **Survival Club**, $14.95/mo after a free month, price shown in the box | No (direct visitors) |
| 3 | [Blunt Cases](https://bluntcases.com/products/tova-iphone-case) | "Buy 2 Get 2 Free" badge; Product only / Bundle tabs | Photo swatches + device dropdown + phone colour | None in the box | **Style Club**: "Member Price $40" pill + a "Join and add this case" button | No, it's a separate button |
| 4 | [Calming Co.](https://www.calmingco.com/products/u-relax) | 2×2 grid: 1 / **2** / 3 / 4 bags, price per bag | Picked on the next step | **Gift tracker**: "3 of 4 unlocked", last gift needs 3 bags | Subscription only, 35% off the first order | n/a (no one-time option) |
| 5 | [Javvy Coffee](https://try.javvycoffee.com/lp75) | 2 cards: **Buy 2 Get 2** / Buy 1 Get 1 | Picked on the next step: "Select at least 4 bottles" | 4 gifts, each tagged with the pack that unlocks it | Subscription only, renewal price written out | n/a |
| 6 | [Truvani](https://shop.truvani.com/pages/plant-based-protein/vanilla) | Progress bar 1 → 4+ bags fills as you add | "Add +" on each flavour builds the pack | Starter Kit ($104.97) with subscription only | Subscription is the main path; one-time is a text link | Subscription is the default |
| 7 | [Huel](https://huel.com/products/huel-black-edition) | Bags, priced per meal | "+" on each flavour | Shaker for every new customer; t-shirt for subscribers | Subscribe & Save −25%, per-meal price on both options | Yes |
| 8 | [Feel Goods](https://feelgoods.co/products/immunity-icon) | 15 / **30** / 60 packs, **price per day** | Flavour tile | $20 whisk with subscription | Subscribe & Save card lists every perk | Highlighted as the default |
| 9 | [Grüns](https://gruns.co/products/gruns) | "How many adults? 1 / 2", "Buy 2 Save $5" | Flavour tiles + sugar-level toggle | None | Subscribe −25%; one-time card lists what you *don't* get | Yes |
| 10 | [First Day](https://firstday.com/collections/all/products/kids-enrichment-vitamin) | "Number of kids" 1–4 | Toddlers / Kids / Teens tabs | $25 gift on orders over $75 | Subscribe & Save with a delivery dropdown | Yes |
| 11 | [Native](https://www.nativecos.com/products/deodorant-stick) | Quantity stepper | Big colour tile for each scent | Sitewide gifts over $35 / $55 | Subscribe & Save 25% as one line | **No**, one-time is the default |
| 12 | [Graza](https://www.graza.co/products/drizzle) | 1 / 2 / 6 / 12 buttons with perks printed on top | Squeeze / Glass / Refill Can tiles | None | None in the box; a refill-can upsell | n/a |

---

## 1. Shellblaster: a buy-once product with a club (the closest match to LifeBulbs)

[shellblaster.co/products/raven](https://shellblaster.co/products/raven), a $41.80 toy blaster.

![Shellblaster buy box](screenshots/01-shellblaster-buybox.jpg)

- **Pack:** stacked radio rows, each with a green "SAVE x%" pill and the total price: Buy 1 $41.80 (save 50%) · **Buy 2 $79.20, "MOST POPULAR", selected on load** · Buy 3+ $112.20 · Full Kit $118.80 ("BEST DEAL").
- **Colour:** inside the selected tier, **every unit gets its own colour dropdown** (two "Red ▼" rows for Buy 2), plus "⇄ Change". You pick the pack first, then a colour for each item.
- **Free gifts:** an "In the box" row (free stand, bricks, ammo, e-books) comes with **every order**. Club members also get a "Free mystery gift". There's a swipeable "Add to your Raven" add-on row above the button.
- **The club:** a "Blaster Club" card under the button. Header: *"First month free"*. Perks: free future shipping, member-only savings, free mystery gift, blaster giveaways, free replacements, 1-year warranty, early access. Then *"Pause, skip or cancel anytime."*
  - **It loads already ticked** (the checkbox is `checked` in the page code), and **the monthly price isn't in the card.** It appears only inside the "View all membership benefits" pop-up: *"First month free. Then $19.99 USD every month."*
  - Untick it and **every perk gets struck through**:

  | Ticked (on load) | Unticked |
  |---|---|
  | ![ticked](screenshots/01b-shellblaster-club-ticked.png) | ![unticked](screenshots/01c-shellblaster-club-unticked.png) |

  - The page code holds A/B variants: one adds "20% off always" and "$10 credit per bill", and another replaces the card with a "what you lose" list (✕ No member price, ✕ No free mystery gift…) and a "Switch back on" button.
  - **This has changed since 7 Dec**, when our research recorded the club as an unticked opt-in. Pre-ticking a paid plan and keeping its price out of the card is the pattern that drew complaints in our 7 Dec research (Rivanta, Tulas, Valerie Mason). It also risks breaking US rules on recurring billing (ROSCA), which require clear terms and the shopper's express consent. Rivanta's ad-visitor version has the same problem. **Don't copy the default. The strike-through effect is worth copying.**
- **Easy to understand:** the guarantee is printed on the button ("90-Day Money-Back Guarantee"), with "Low stock" and "Ships tomorrow 🇺🇸" chips under it.

## 2. Rivanta: buy-once product, Survival Club

[tryrivanta.com/products/powerbank](https://tryrivanta.com/products/powerbank), a $49.99 solar power bank.

![Rivanta buy box](screenshots/02-rivanta-buybox.jpg)

- **Pack:** three columns labelled by **who it's for**: "For You" (1) · **"For You + Yours", Buy 2 & Get 1 FREE, $99.99 (selected)** · "For The Family", Buy 3 & Get 2 FREE, $149.99. Each shows "Save $x" and a struck compare-at price.
- **Colour:** none.
- **Free gifts:** none; the free units are the offer.
- **Club:** a dashed-border checkbox card: *"Rivanta® Survival Club — Lifetime Warranty • Free Returns • Exclusive Discounts • First Month Free then $14.95/month • Cancel Anytime."* **Unticked** for a direct visitor today, with the price written in the card. (Our 7 Dec teardown found it pre-ticked, with the price removed, for visitors arriving from Facebook or Google ads.)
- **Watch out:** with the $99.99 tier selected, the button reads "Add to cart – $49.99 ~~$99.99~~", which doesn't match the tier. Make sure the button total always equals the selection.

## 3. Blunt Cases: a member price beside the regular price

[bluntcases.com/products/tova-iphone-case](https://bluntcases.com/products/tova-iphone-case), a $45 phone case.

![Blunt Cases buy box](screenshots/03-bluntcases-buybox.jpg)

- **Pack:** a "Buy 2 Get 2 Free" badge on the photo, and **"Product only | Bundle (Up to 25% off)" tabs** at the top of the buy box. Case type (Classic $45 / Classic MagSafe $55 / Statement MagSafe $75) is shown as photo tiles.
- **Colour:** three layers, each easy to read: **photo swatches of the case design**, a device dropdown, and round swatches for your phone's colour (Silver / Black / Glacier / Burgundy).
- **Free gifts:** none in the box; add-ons (screen protector $15, camera lens $20, charm $20) each have their own "Add" button.
- **Club:** a lilac **"Member Price $40.00 (Save $5.00)" pill right under the $45 price**, and further down a card:

  ![Blunt Cases member box](screenshots/03b-bluntcases-member-box.png)

  *"Members pay $40.00 for this case. Style Club members save $5.00 on every case, free shipping, + members only drops."* It has its own button, **"Join and add this case for $40.00"**, so it can't be ticked by accident. The monthly fee isn't on the card, though, only behind "What is Style Club?" (our 7 Dec research recorded $14.99/mo).
- **Easy to understand:** the member saving is shown in dollars, right next to the price.

## 4. Calming Co.: a gift tracker that tells you the next step

[calmingco.com/products/u-relax](https://www.calmingco.com/products/u-relax), a drink mix.

![Calming Co buy box](screenshots/04-calmingco-buybox.jpg)

- **Pack:** a 2×2 grid of bag tiles, priced **per bag**: 4 bags $29/ea ("BEST DEAL | Save $122") · 3 bags $32/ea ("MOST POPULAR | Save $98") · 2 bags $34/ea (selected) · 1 bag $36/ea.
- **Flavour:** not on this screen. The button is "SELECT FLAVORS ~~$105.80~~ $68.00", so flavour is the next step.
- **Free gifts:** *"FREE GIFTS INCLUDED — 3 of 4 unlocked ($71.87 value)"*: Breathwork App, Travel Bottle and Free Shipping, each "FREE" with the value struck through. The 4th, a Mocktail Shaker, is greyed with a padlock and a **"3 BAGS"** tag. A red line under it: **"Add 1 more bag to unlock your FREE $45 Mocktail Shaker."**
- **Subscription:** the whole box is subscription. A black bar above the gifts reads *"Subscribe & Save – Every 30 Days – 35% OFF First Order"*. Under the button: *"3 days before your next shipment is set to go through, we will email you a reminder. You can easily adjust or cancel at anytime."*
- **Easy to understand:** the gift tracker shows what you've got, what's locked and the one step to unlock it.

## 5. Javvy Coffee: the deal first, flavours second

[try.javvycoffee.com/lp75](https://try.javvycoffee.com/lp75), a coffee concentrate landing page. (The `javycoffee.com` link redirects here.)

![Javvy buy box](screenshots/05-javvy-buybox.jpg)

- **Pack:** two side-by-side cards named as deals: **"Buy 2, Get 2 Free*" $49.90 + FREE US shipping (BEST DEAL, selected)** · "Buy 1, Get 1 Free*" $24.95 + $6.99 shipping. A line under them changes with the selection: *"📦 4 Bottles Every 60 Days – First 2 Free."*
- **Flavour:** a second screen after "Select Flavors": *"Select at least 4 bottles"*, a recap of the deal, and an "Add +" button on every flavour.

  ![Javvy flavour step](screenshots/05b-javvy-flavour-step.jpg)

- **Free gifts:** four gift tiles, each **tagged with the pack that unlocks it**: Recipe Booklet ("2 Bottles"), and Free Shipping, Coffee Spoon and Tumbler ("4+ Bottles"), each FREE with its value struck through.
- **Subscription:** subscription only. The benefits list says **exactly what renews and at what price**: *"4 bottle refill ships every 60 days at $21.95/ea · Adjust flavors, shipments, or cancel anytime · Free US shipping, gifts & savings on your first shipment."*
- **Easy to understand:** one decision per screen, and the renewal is spelled out in numbers.

## 6. Truvani: build the pack by adding flavours

[shop.truvani.com/pages/plant-based-protein/vanilla](https://shop.truvani.com/pages/plant-based-protein/vanilla), a protein powder.

![Truvani buy box](screenshots/06-truvani-buybox.jpg)

- **Pack:** a "Build your bundle" progress bar: 1 bag $39/ea → 2 bags $36/ea → 3 bags "SHIPS FREE" → 4+ bags $33/ea "45% OFF". It fills as you add bags.
- **Flavour:** 16 flavour rows, each with **"Add +"**; the pack is built from your flavour picks. The button stays grey ("Select at least 1 bag") until you add one.
- **Free gifts:** a green box at the top: *"Get a FREE Starter Kit with Autoship ($104.97 value): Pink Shaker Cup, Clean Ingredients Club Tote Bag, Recipe Guides, and a Mystery Gift."* **Subscribers only.**
- **Subscription:** the main path. Price ~~$59.99~~ **$39.00, "35% OFF + FREE STARTER KIT"**. Under the button: *"$44.99 refill ships in 1 month. Change or cancel easily. 3 days before your next shipment… we will email you a reminder."* One-time is pushed down to an underlined link: **"TRY IT ONCE – NO AUTOSHIP ($59.99) · SHIPPING – $9.95 | NO FREE STARTER KIT."**

## 7. Huel: says plainly who gets which gift

[huel.com/products/huel-black-edition](https://huel.com/products/huel-black-edition)

![Huel buy box](screenshots/07-huel-buybox.jpg)

- **Pack / flavour:** a list of flavours (photo, name, $/bag, "+"), plus a Variety Box and a Bestseller Trio.
- **Subscription:** "MOST POPULAR", pre-selected: **$47.50 | $2.79 per meal** against one-time **$63.40 | $3.73 per meal**. Ticks: 25% off all recurring orders · free t-shirt with your first subscription order · skip or reschedule anytime · cancel anytime, no fees. A "Delivers every 4 weeks" dropdown.
- **Free gifts:** a "What's included?" list under the button splits them clearly: **FREE shaker for all new customers; FREE t-shirt for new customers on subscription orders.**
- **Easy to understand:** the same unit (per meal) on both options, and the gift split in two lines.

## 8. Feel Goods: price per day on each size

[feelgoods.co/products/immunity-icon](https://feelgoods.co/products/immunity-icon)

![Feel Goods buy box](screenshots/08-feelgoods-buybox.jpg)

- **Pack:** 15 pack **$1.70/day** · 30 pack **$1.30/day** (selected) · 60 pack $1.22/day ("BEST VALUE").
- **Flavour:** one flavour tile (Peach Lemonade).
- **Subscription + gift:** a highlighted yellow card: *"Subscribe & Save $39.09 ~~$45.99~~ · + SAVE 15% on every order · + FREE 3-speed whisk ($20 value) · + FREE shipping today · + Easily adjust / cancel • VIP Support."* Under it, a plain "Buy Once $45.99" row.

## 9. Grüns: the renewal sentence under the button

[gruns.co/products/gruns](https://gruns.co/products/gruns)

![Grüns buy box](screenshots/09-gruns-buybox.jpg)

- **Pack:** *"How many adults? 1 | 2"* with a "Buy 2 Save $5" tag. Quantity framed as **people**.
- **Variant:** flavour tiles (Original / limited-edition Very Merry Cherry Lime) and a Low Sugar / Sugar-Free toggle.
- **Subscription:** pre-selected, "25% OFF": $49.99 ~~$66.65~~, $1.79/day, ✓ Free shipping today ✓ Cancel or skip anytime ✓ 30-day money-back guarantee. The one-time card ($66.65) spells out what's missing: **"No Free Shipping · No First Order Discount."** Under the "Start Now" button: **"Renews at $49.99 each 4 weeks. Cancel anytime."**

## 10. First Day: quantity framed as "number of kids"

[firstday.com/…/kids-enrichment-vitamin](https://firstday.com/collections/all/products/kids-enrichment-vitamin)

![First Day buy box](screenshots/10-firstday-buybox.jpg)

- **Pack:** *"Number Of Kids — 1 bottle/mo per kid"*: 1 kid (save $15.60) · **2 kids (save $31.20)** · 3 · 4.
- **Variant:** Toddlers / Kids / Teens tabs.
- **Subscription:** "MOST POPULAR", selected, $23.40/bottle, with a delivery-schedule dropdown (Monthly $23.40 / every 90 days $19.50) and ticks: *1-month supply every 30 days · FREE gift valued at $25 on orders $75+ · FREE shipping on first order · Cancel anytime*. One-time: $27.30 with code HOLIDAY.
- **Easy to understand:** a subtotal row ("Saving $31.20!", ~~$78.00~~ $46.80) and a button that says **"Add To Cart & View Gift."**

## 11. Native: big colour tiles, one-time by default

[nativecos.com/products/deodorant-stick](https://www.nativecos.com/products/deodorant-stick)

![Native buy box](screenshots/11-native-buybox.jpg)

- **Variant:** each scent is a **large tile in its own colour**, with a badge (MOST LOVED ❤️, LIMITED EDITION, HIDDEN GEM 💎). The chosen one gets a thick border. The selected scent's name is repeated under the product title.
- **Subscription:** **one-time ($14.00) selected**; *"SUBSCRIBE & SAVE 25% — No strings attached, cancel anytime ~~$14.00~~ $10.50"* is a single unticked row. The button carries the price: "ADD TO CART $14.00".
- **Gifts:** sitewide, in the top bar: "FREE GIFT ON ORDERS $35+ / $55+".

## 12. Graza: the perk printed on each quantity button

[graza.co/products/drizzle](https://www.graza.co/products/drizzle)

![Graza buy box](screenshots/12-graza-buybox.jpg)

- **Pack:** quantity buttons 1 · 2 · 6 · 12, with the perk on a dark strip above each: **"Free Shipping +6% Off"** (6), **"Free Shipping +10% Off"** (12).
- **Variant:** Squeeze / Glass ("New!") / Refill Can tiles.
- **Subscription:** none in the buy box today. Instead a **"GET REFILLS!"** card offers the refill can for $21.

---

## Patterns across all 12

- **Packs are named by who they're for or what you get,** not only by count: "For You + Yours", "How many adults?", "Number of kids", "Buy 2, Get 2 Free".
- **The unit price is the comparison:** per bag, per day, per meal or per bottle, on every tier.
- **Gifts are tagged with the tier that unlocks them,** and the best ones show what's still locked and the one step to unlock it (Calming Co., Javvy).
- **Variant choice is either per unit inside the pack** (Shellblaster's dropdowns, Truvani's and Javvy's "Add +") **or one big tile choice** (Native, Feel Goods, Grüns).
- **The recurring part is clearest when one plain sentence sits right under the button** saying what renews, when and for how much (Grüns, Javvy, Truvani, Calming Co.).
- **Clubs on buy-once products** (Shellblaster, Rivanta, Blunt Cases) all lead with a warranty or member price. The two that pre-tick or hide the monthly fee are the ones to avoid copying.

---

## The 5 ideas most worth copying for LifeBulbs

**1. A gift tracker under the pack tiers (Calming Co. + Javvy).**
Show every gift as a tile with its value struck through ("FREE ~~$12~~"). Locked gifts are greyed with a padlock and the pack that unlocks them ("6-PACK", "10-PACK"), plus a line that updates with the selection: *"Add 2 more bulbs to unlock the free [gift]."* This turns "gifts per pack" into something people can see at a glance, and pushes them toward the 6 and 10 packs.

**2. Pack first, then a colour for each bulb (Shellblaster + Truvani).**
Keep colour simple: two big tiles, **Warm Yellow** and **White Light** (Native-style, each tinted its own colour), and all bulbs in the pack follow that choice. Under them, a small **"Mix colours"** link opens a − / + stepper for each colour, and the two counts must add up to the pack size ("4 bulbs: 2 Warm Yellow · 2 White"). Most people choose once; people who want a mix can still have it.

**3. Name the packs by the home, and show the price per bulb (Rivanta + Grüns + First Day).**
"4 bulbs — **Kitchen + bedrooms**" · "6 bulbs — **Whole floor** (Most popular)" · "10 bulbs — **Whole home** (Best value)". Put the per-bulb price on each tier (e.g. "$7.99 per bulb") so the bigger pack is visibly cheaper per bulb.

**4. Ready Club as an honest choice, with the price written on it (Blunt Cases + Rivanta, done properly).**
This fits the side-by-side **One-time | Ready Club** layout from your mock-ups. Keep One-time picked by default, and write the price on the Club option itself: *"Ready Club — first month free, then $14.95/mo."* Under that, the perks in plain words: future bulb replacements · daily SMS disaster alerts · same-day plans · cancel anytime. While One-time is picked, show the Club perks greyed or struck through (Shellblaster's unticked look). When Ready Club is picked, they light up. Optionally add Blunt Cases' pill under the main price ("Club members save $Y"). Never start with the Club picked and never move its price into a pop-up: that's what Shellblaster does today and what Rivanta does for ad visitors, and it's where the complaints and chargeback risk come from.

**5. One plain renewal sentence under the button, and a clear split of who gets which gift (Grüns + Calming Co. + Huel).**
With Ready Club picked, show this under the button: *"Today: $X for 6 bulbs. Ready Club: $0 today, then $14.95/mo from 8 Jan. We'll email you 3 days before. Cancel anytime."* Beside the gifts, one "What's included" list: **pack gifts go to everyone**, and **one extra gift is for Ready Club members only** (the Huel shaker vs t-shirt split). That gives people a reason to join without taking anything away from one-time buyers. If you later want a harder push, lock more of the gifts to the club, as Lymphoria and Resilia do (written up in `offer-research/` on branch `claude/brave-rubin-ms62us`).
