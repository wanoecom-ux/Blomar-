# Chatbase Helpdesk, broken down

Seen 30 December 2026. Pages opened directly in a browser or as the vendor's own docs text. No account was made and nothing was tested in the product, so everything here is what Chatbase says about itself.

## What it is
An AI agent answers first. A helpdesk inbox sits behind it for whatever needs a person. — https://www.chatbase.com/features/helpdesk

## The three ways a person comes in (the main idea on the page)
1. **Ticket:** the AI opens a ticket with the whole conversation attached, stops replying, and a person follows up. Closing the ticket gives the conversation back to the AI. — https://www.chatbase.com/docs/user-guides/chatbot/help-desk/ticket-lifecycle
2. **Live hand-off:** the customer stays in the chat while a person joins. Chat only, not relevant to email.
3. **Human in the loop:** the AI asks the team a question, or asks for approval before an action such as a refund, and keeps talking to the customer meanwhile. Works on email. — https://www.chatbase.com/docs/user-guides/chatbot/actions/human-in-the-loop

## The parts behind it
- **Statuses:** New, On you, On hold, On customer, Resolved, Closed, Cancelled. "On customer" keeps the AI out until the customer answers. — .../help-desk/ticket-statuses
- **Triggers:** run when a ticket is created or changed. Their own example: billing emails that mention a chargeback get high priority and an alert. — .../help-desk/triggers
- **Automations:** checked once an hour, for tickets that have waited too long. Example: close 3 days after the last reply. — .../help-desk/automations
- **Procedures:** a trigger plus ordered steps with if/else, for refunds and other risky jobs. "Look up the order before offering a refund." Up to 15 steps. — .../procedures/procedures-overview
- **AI assist, macros, customer rating after closing, reports, reply-time targets.**

## The email channel
- Replies automatically from your own domain. Needs forwarding plus DNS records. Free addresses such as gmail.com are rejected. — https://www.chatbase.com/docs/user-guides/integrations/email
- Optional reply delay, spam filter, blocked senders, and an "AI composed this" line at the bottom.
- Does not answer no-reply or bounce addresses. At most 2 replies a minute to one sender.
- Weak spot, in its own words: "Out-of-office replies and mailing-list emails aren't detected automatically, so they get a reply unless one of the rules above stops them."

## The Shopify catch
- The order lookup Action ("Retrieve and display orders") lists these channels: Chat Bubble, Help Page, Instagram, Messenger, Phone, WhatsApp. **Email is not on the list.** — https://www.chatbase.com/docs/user-guides/chatbot/actions/shopify-actions (Channel compatibility)
- On Email, only "Tag an order" and "Read metafields" are listed. The approvals page adds "Create return or exchange (same order)" on Email while it needs approval.
- "No Shopify Action cancels an order or changes the shipping address on a placed order."
- "This Action doesn't issue refunds." The team issues them in Shopify admin.
- Its marketing page says a Custom Action can look up an order from email. That means building your own connection.

## Price (https://www.chatbase.com/pricing, prices shown are billed yearly)
| Plan | Per month, billed yearly | What matters here |
|---|---|---|
| Hobby | $40 | 700 credits, 2 procedures, email channel ("available on paid plans"), Shopify. **No helpdesk inbox**, so no approvals |
| Basic | $150 | 4,000 credits, helpdesk inbox, triggers, automations, macros, approvals |
| Business | $500 | 15,000 credits, outgoing email campaigns |
- "Save $96 yearly" and "Save $360 yearly" work out at $48 and $180 a month when paid monthly (my sum, not a price shown).
- Removing the "Powered by Chatbase" line: $99 a month.
- A reply uses 1 to 5 credits depending on the AI model, so 100 emails a month is far below the 700 limit.

## Verdict
Copy the design, do not buy it for this job. The part this store needs most, looking up an order from an email, is not built in, and the helpdesk starts at $150 a month.
