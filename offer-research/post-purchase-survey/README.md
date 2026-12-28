# LifeBulbs post-purchase survey

A seven-question survey that asks LifeBulbs buyers why they bought, in their own words.
The answers feed ad angles, headlines, objections and product images.

`index.html` is the working copy: a clickable phone preview with every line of wording
editable beside it, plus the Zigpoll and Shopify setup steps. `bulbs.webp` is the pack photo it uses and
`raffle-tickets.webp` is a small copy of `../images/blomar-raffle-tickets-fan-of-5.webp`.

**Source:** "Post-purchase survey: how it works", a two-page PDF the user shared on 28 Dec 2026.
It names no author.

## Two versions

| | New buyers | Past buyers |
|---|---|---|
| Where | Zigpoll block on the Shopify Thank you page | Zigpoll link in an email |
| Offer | 5 raffle tickets to win 6 free bulbs, in the subtitle above the survey | Three orders refunded in full, once |
| First screen | Question 1 (the user had the refund offer box taken out on 28 Dec 2026) | Offer screen |
| Question 5 | What they hope the bulbs will do | What happened if they've had an outage |
| Extra screen | None | Email address, to contact the people selected |

**Why there are two.** Shopify figures on 28 Dec 2026: 161 orders in November, 8 in December so
far, and 10 LifeBulbs orders in the last 30 days. If 30% answer, the Thank you page brings in
about 3 answers a month. 168 people have already bought LifeBulbs and 147 of them are subscribed
to email, so they are the faster way to reach 50 answers.

## What differs from the PDF

- **Refunds:** 3 for past buyers, not 15, and none for new buyers. LifeBulbs orders average about A$95
  (A$16,039 over 169 orders), so 15 refunds would cost about A$1,425.
- **Question 3** asks what they relied on *most* in past outages, so question 4 ("What did you
  think of it?") is about one thing.
- **Question 6** adds "Not sure they'd fit my lamps", a doubt the product page has to answer.
- **Question 7** splits the older ages (55 to 64, 65 to 74, 75 or over), since 83% of buyers in the
  Meta data were 55 or over.
- **Skipping question 4:** Zigpoll has both "show" and "hide" logic. The steps use "show", for every
  answer to question 3 except the first, which is how its docs build branches.
- **Progress:** each question starts with a line such as "🎁 Question 3 of 7". It is plain text, because
  Shopify blocks custom styling on the Thank you page. People who skip question 4 go from 3 to 5.
- **Subtitle under "Thank you, [name]!":** Shopify's heading has no subtitle field, but an app block can
  sit directly below it, on Basic too. Shopify's free Checkout Blocks app adds the text, and the
  Zigpoll block goes under it. Not yet tested on the store. The user's wording (28 Dec 2026) offers 5
  raffle tickets to win 6 free bulbs, with the ticket picture below it.
- **Button colour:** the PDF sets it in Zigpoll. Zigpoll's docs say Thank you page blocks take their
  colours from Shopify's checkout branding, so `#F76600` only applies to the link version.

## Before it goes live

- New buyers are offered a raffle and past buyers a refund. The new buyers' last screen says "If you're
  selected, we'll email you", which doesn't mention the raffle by name.
- Everyone who sees the raffle has just bought. A prize draw that needs a purchase can count as an illegal
  lottery in the US and Canada, so it needs a free way to enter and written rules. Get this checked.
- Zigpoll was installed on 28 Dec 2026. Its free plan covers 50 responses (one per person) and 100
  emails a month. Past 50, every survey stops showing until the 1st.
- 12 orders since 1 Nov still showed as in transit or out for delivery on 28 Dec. The email asks
  anyone whose bulbs haven't arrived to reply.
- Check the competition rules in the US and Canada, where the buyers are, before promising refunds.
- Ask before quoting anyone as a review, and say they were in with a chance of a refund.

## Connecting Zigpoll to Claude

Zigpoll has an official connector (MCP) that is included on the free plan. It can create, edit and
publish surveys, read responses and send invitations.

1. In Claude, open Settings, then Connectors, then Add custom connector.
2. Name it `Zigpoll` and use `https://mcp.zigpoll.com/mcp`.
3. Click Connect and sign in to Zigpoll. An API key won't work here: it needs the browser sign-in.

Worth adding once the survey is live (all on the free plan, per Zigpoll's docs):

- **Google Sheets:** adds a row for every response. Zigpoll creates the sheet itself.
- **Shopify customer tags:** saves an answer, such as who the bulbs are for, on the customer.
- **Order Delivered email:** sends a second survey after delivery, to ask how the bulbs are working.
