# Open questions for the owner

Answer these in `business.md` (facts) and `config.json` (numbers). Until they
are answered the team researches and drafts but writes no customer-facing copy
that depends on them.

## Blocking

1. **What is the product?** Name, what the buyer gets, how it is delivered.
2. **Is $997 a one-time price or a monthly subscription?** This changes the
   goal by an order of magnitude: about 1,004 new sales every month if
   one-time, or about 115 a month for a year (then 61 a month) if it is a
   subscription with 6% monthly churn. Set `goal.billing` to match.
3. **Who is the buyer?** Role, type of business or person, and the problem
   that makes $997 an easy decision.
4. **What proof can be cited truthfully?** Results, case studies,
   testimonials with permission. "None yet" is a valid answer and changes the
   plan (first customers before scale).
5. **Refund or guarantee policy**, as written.
6. **Sender identity** for outreach: company name, postal address, reply-to.

## Needed to measure and act

7. Which systems hold the numbers: payment processor, analytics, CRM or
   inbox, ad accounts. Which of them can be connected to the team's sessions?
8. Current baseline: sales in the last 30 days, traffic, list size, ad spend.
9. Monthly acquisition budget, and the most you will pay to win a customer.
   The model's ceiling is $268 per sale for a one-time $997 product.
10. Which channels may the team use, and which, if any, may move beyond
    `draft` mode?

## From the 2026-12-16 bootstrap cycle

Raised by `market-researcher` and `offer-strategist`. Numbering continues
from above. Questions 11-18 are the researcher's (its question on live tools
is merged into 13 because it overlaps question 7). Questions 19-27 are from
the draft offer in `work/offer-strategist/`.

### Decide the segment and what can be delivered

11. **Markets and languages:** US/English, Latin America/Spanish or
    Portuguese, or elsewhere? This decides between offer Version A
    (US home-service contractors) and Version B (clinics on WhatsApp).
12. **Delivery capability:** can you deliver on ordinary phone lines and
    SMS, or only on WhatsApp (messages and WhatsApp Calling)? Have you built
    and run any of this for a real business?
13. **Delivery tools that are live** (extends question 7): which phone,
    WhatsApp, CRM and scheduling tools are connected today?
14. **Scheduling integrations:** can you book directly into Jobber,
    Housecall Pro or ServiceTitan (or a clinic calendar), or only pass
    messages on? Without booking, the offer is not worth $997.
15. **Existing access:** is there an industry you know from the inside, or
    existing contacts or past clients in any of the five candidate segments?
16. **Capacity:** how many customers can you onboard and support per week,
    and who does the work? The subscription plan assumes about 115 new
    customers a month and about 1,000 supported at once.
17. **Regulated sectors:** are health clinics (patient data) acceptable, or
    should the first segment avoid them?
18. **Research access:** may the team's sessions reach Trustpilot,
    community.getjobber.com, reddit.com and census.gov? Until then every
    buyer quote and market count stays unverified and cannot be used in
    copy.

### Decide the terms of the offer

19. **Billing decision** (answers question 2): the recommendation in
    `business.md` "Proposed" is $997 per month, cancel any time. Accept,
    change or reject it.
20. **Price tied to results:** are you willing to tie any part of the $997
    to a counted result (for example booked jobs) and absorb months that
    fall short? Team rules forbid outcome guarantees in copy, so the terms
    must be yours.
21. **Guarantee wording** (extends question 5): which of these will you
    stand behind: cancel any time; first month refunded on request; a
    refund if an agreed share of calls is not answered?
22. **Definition of the billable result:** do you accept the draft
    definition of a "booked job" in `offer.md`, and who settles a disputed
    count?
23. **Founding-customer pilot:** will you run one with 3-5 customers? At
    full price, a reduced price, or free? Will you require written
    permission to publish their numbers?
24. **Urgent calls and disclosure:** who takes calls the automation hands
    over (the customer's on-call person, or someone on your side)? Is the
    service presented to callers as automated?
25. **Delivery cost per customer:** platform, telephony and people. The
    model assumes 85% gross margin; is that realistic?
26. **Legal check:** has anyone confirmed the rules for call recording
    consent, business text messages and, for clinics, patient data in the
    chosen market? Not researched; no claim about it may be made until
    then.
27. **Claims we must never make**, and the product name, both still `TODO`
    in `business.md` (part of question 1).
