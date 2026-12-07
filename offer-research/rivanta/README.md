# Rivanta: monthly revenue from a product you only buy once

**Page:** https://tryrivanta.com/products/powerbank (Rivanta® Emergency Power Bank, "a brand of Vitra Brands LLC"). Inspected live on 7 Dec 2026 in a phone viewport, using the store's public product JSON.

**Why it matters:** a power bank is a **durable, buy-once product**. Nobody needs a refill, so subscribe-and-save (the Lymphoria model) doesn't work. Rivanta earns monthly revenue anyway by attaching a **membership** to the order: the *Survival Club*.

| Default (middle tier selected, club unticked) | Club ticked |
|---|---|
| ![default](buybox-default.png) | ![club checked](buybox-club-checked.png) |

## The buy box

**Above it:** a *HOLIDAY SALE UP TO 60% OFF* bar with a countdown, a *30 DAY MONEY BACK GUARANTEE* bar, *Trustpilot Excellent 4.7/5*, **$49.99** ~~$69.99~~ with a *SAVE 29%* tag, and a *#1 BESTSELLER OF 2025, "The best quality in the world!"* badge.

**Tiers** (Kaching Bundles app). The tier names describe **who the units are for**, which suits holiday gifting:

| Header | Tier | Units | Price | Compare-at | "Save" | Per unit |
|--------|------|-------|-------|-----------|--------|----------|
| For You | One Power Bank | 1 | $49.99 | ~~$69.99~~ | $20.00 | $49.99 |
| **For You + Yours** (pre-selected) | **Buy 2 & Get 1 FREE** | 3 | $99.99 | ~~$209.97~~ | $109.98 | $33.33 |
| For The Family | Buy 3 & Get 2 FREE | 5 | $149.99 | ~~$349.95~~ | $199.96 | $30.00 |

The compare-at is units × $69.99, so the free units are counted at full compare-at price.

**Club checkbox** (a dashed box under the tiers, **unticked for direct visitors**; ad visitors get it pre-ticked, see below):
> **Rivanta® Survival Club**
> Lifetime Warranty • Free Returns • Exclusive Discounts • First Month Free then $14.95/month • Cancel Anytime

**Under it:** *"Selling fast! 31 people are looking at this."*, an **Add to cart** button, *30-Day Money-Back Guarantee*, and *30 Day Returns*.

**Further down:** *"Watch Out For Cheap Replicas. Rivanta® is the original solar power bank"*, a guarantee block, a frank FAQ ("Let's be real — the solar panel is your backup"), and a with/without comparison slider.

**Pop-up:** a Klaviyo pop-up, *"YOU'VE GOT UP TO 57% OFF · UNLOCK NOW / No thanks, I'll pay full price."*

## How the club works

- The checkbox is a **Kaching Bundles "checkbox upsell"**. Ticking it adds a **second cart line**, the product [`/products/vip-membership`](https://tryrivanta.com/products/vip-membership) ("Rivanta® Survival Club"), linked to the power bank as its parent item.
- That product is $14.95 and **requires a selling plan** (Shopify subscriptions): *"First Month Free then $14.95"*
  - First order: **100% off** ($0.00)
  - Every later order: **$14.95** (no discount)
- The product description lists the perks: *Lifetime Warranty • Free Returns • Exclusive Discounts • Early Access to New Products*.
- The bar has hidden pricing in its HTML ($0.00, ~~$14.95~~), but on the page only the subtitle shows the terms.

## ⚠️ Visitors from ads see a different box

A custom script on the page (separate from the Kaching app) checks the URL for paid-traffic tags (`utm_source` or `tw_source` = `facebook` / `google`). **Checked live on 7 Dec 2026:**

| | Direct visitor | Visitor with `?utm_source=facebook` |
|---|---|---|
| Survival Club box | **Unticked** | **Already ticked**; the subscription line (selling plan `2966651036`) is already in the add-to-cart form |
| Text under the box | "…First Month Free then **$14.95/month** • Cancel Anytime" | "…Exclusive Discounts • Early Access to New Products • Cancel Anytime". **The price is removed**, and "14.95" appears nowhere on the page |

![Facebook-ad visitor](buybox-facebook-ad-visitor.png)

The same script has a setting for the **Survival Seed Vault** product (a consumable at $39.99 on subscription vs $59.99 one-time). For ad visitors it **hides the subscription/one-time choice** and keeps the subscription ticked ("Ads always keep the subscription ticked"). If the visitor unticks it, the script ticks it back. I read this in the code but didn't load the seed page itself.

**What this means:** much of Rivanta's monthly revenue probably comes from ad visitors who never saw the $14.95 price and never ticked the box themselves. **Don't copy this part.** A pre-ticked box plus hidden recurring terms is the exact pattern the FTC and state attorneys general pursue under ROSCA and auto-renewal laws. It also leads to chargebacks, payment-processor holds and ad-account bans. The legitimate version of the model is the one direct visitors see: unticked, with the price shown.

## The economics

- **The bundle tiers raise order value and the club raises lifetime value.** Discounts and free units sell the box. The club sells a monthly charge on top.
- At $14.95/month, a member who stays **3–4 months pays about the price of another power bank**. Every month after that is close to pure margin.
- The perks cost little to provide: a warranty on a $50 device that rarely fails, free returns on top of a 30-day guarantee everyone already gets, and discounts on future orders, which also bring people back to buy more.
- A free first month turns ticking the box into a no-risk yes, and the revenue starts at the second billing.

## Weak spots and risks

- **The FAQ contradicts the offer.** It says *"for just $19.95, you can upgrade to our lifetime warranty"*, a one-time price, while the club charges $14.95 a month for the same headline perk.
- **"Lifetime warranty" on a monthly plan raises a question:** does the warranty end when you cancel? If the page doesn't say, expect disputes and chargebacks.
- **The perks overlap with what everyone gets.** Free returns and a 30-day guarantee are already promised to all buyers.
- **Compliance.** Free-trial-to-paid conversions fall under ROSCA and US state auto-renewal laws (California's included): clear terms, express consent, and an easy way to cancel. Unticked by default, with the price shown, is the safe version. Rivanta does this only for direct visitors. For ad traffic it pre-ticks the box and hides the price (see above).
- **The urgency is generic.** "31 people are looking at this" and an all-day countdown are common filler.

## How it compares with Lymphoria

| | Lymphoria (consumable) | Rivanta (durable) |
|---|---|---|
| What recurs | The product itself (refills) | A membership (warranty, returns, discounts) |
| Where it's offered | Subscription as the default purchase type | Opt-in checkbox under the tiers (pre-ticked, with the price hidden, for ad traffic) |
| Pull to subscribe | Gifts and the deeper discount **locked to subscribers** | First month free, plus perks |
| Bundle deals | Better for subscribers | The same for everyone |

**An idea to test:** combine the two. Keep the bundle deals open to everyone, but lock a gift or bonus unit to club members. For example, "Club members get the 3rd unit free" or "Members unlock the free solar lantern". By the @TheOfferWizzard principle, if buyers who skip the club get everything members get, the only reason to join is "free first month".
