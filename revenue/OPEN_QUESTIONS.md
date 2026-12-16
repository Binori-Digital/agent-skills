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

## After the owner's decisions (2026-12-16, second pass)

### Now answered (owner, 2026-12-16, recorded in `business.md`)

- **2. One-time or monthly?** Monthly: $997 per month, cancel any time.
  `goal.billing` is `subscription`.
- **11. Markets and languages:** United States, English-speaking market.
  (Whether delivery to the customers' own clients can be in Spanish is a
  new question, 28.)
- **12. Delivery capability:** WhatsApp only: messaging, AI agents and
  WhatsApp calling. No ordinary phone lines or SMS. (The second half of 12,
  whether this has been built and run for a real business, is still open.)
- **19. Billing recommendation:** accepted, as in 2.
- **23. Founding pilot:** yes, 3 to 5 businesses at the full $997. (Whether
  written permission to publish is required is still open; see 39.)

Consequences: offer Versions A (needs phone and SMS) and B (Latin America)
are superseded. Questions 14 and 17 are replaced by 41 and 30-31 below.
Question 20 (price tied to results) is not recommended for law firms until
a legal check is done; see 30.

Still open from before: 1 (name; which outcome), 3 (segment), 5 and 21
(refund and guarantee), 6 (sender identity), 7 and 13 (live tools), 8-10,
15, 16, 18, 22, 24-27.

### From market-researcher (`work/market-researcher/us-whatsapp-segments.md`)

Proposed segment: US immigration law firms serving Spanish-speaking and
overseas clients; outcome: consultations booked from WhatsApp enquiries.
All of the researcher's figures are search-summary excerpts, unverified.

28. **Spanish-language delivery.** `business.md` says "United States,
    English". The best-fit firms' own clients write in Spanish (sometimes
    Portuguese or Haitian Creole). Can you deliver AI agents and human
    backup in Spanish? If not, the researcher has no strong segment to
    offer and the draft offer does not stand.
29. **Pool ceiling.** 1,004 customers would be about 5% of all US
    immigration-law businesses (about 19,969, one modelled estimate). Is
    that acceptable? If the $1M-a-month goal is firm, would you raise the
    price for larger firms, add phone and SMS later, or serve businesses
    abroad? See `work/offer-strategist/path-to-target.md`.
30. **Law-firm conduct rules and legal review.** Are you willing to work
    under lawyer conduct rules (bot disclosure, no legal advice,
    confidentiality terms, flat fee only; per-result pricing may be barred,
    not researched)? Do you have a lawyer to review the service terms?
31. **Sensitive data.** Are you prepared to handle immigration-status
    information? Where is conversation data stored, for how long, and who
    can read it?
32. **WhatsApp calling in the US.** Do you depend on calling leads back
    over WhatsApp? Meta's page reportedly says business-initiated calls are
    not available in the US. Please confirm on your own account what your
    numbers can do (also utility templates and the 24-hour window).
33. **Meta fees.** Service replies have reportedly been billed since
    1 October 2026. Who pays Meta's charges, you or the customer?
34. **Click-to-WhatsApp ads.** The outcome needs inbound conversations.
    Will customers run their own ads, or is that part of the $997? Ad spend
    is outside the team's zero budget.
35. **Research host access.** May sessions reach developers.facebook.com,
    pewresearch.org, aila.org and ibisworld.com, so the policy table, usage
    figures and pool size can be confirmed instead of resting on search
    summaries?

### From offer-strategist (`work/offer-strategist/`, second pass)

36. **Segment and outcome:** accept, change or reject the proposal in
    `business.md` "Proposed" (immigration law firms; consultations booked
    from WhatsApp enquiries). Answers questions 3 and the "which outcome"
    part of 1.
37. **The countable result** (replaces 22 for this segment): do you accept
    the definition in `pilot-plan.md` section 5, with the firm's calendar
    settling any dispute?
38. **Pilot thresholds, fixed in advance:** minimum of 30 new WhatsApp
    enquiries a month to qualify; success and stop numbers in
    `pilot-plan.md` sections 8 and 9; the most you will spend to deliver
    one firm for a month. All are my assumed figures until you set them.
39. **Pilot terms** (extends 5, 21, 23): pilot length (drafted as ten
    weeks: two of set-up, eight live); whether billing starts at signing or
    at go-live; whether the first month is refundable; whether written
    permission to publish is a condition of a founding place or asked for
    at the end.
40. **Connecting a firm's existing WhatsApp number:** can the firm keep its
    number and its staff's access, and whose WhatsApp Business account does
    the number sit under? Not known; no claim made.
41. **Booking integrations** (replaces 14): which calendars and case
    systems can you book into (for example Docketwise, Clio, Google or
    Outlook calendars)? Without booking the offer is not worth $997.
42. **Human cover:** who takes hand-offs (legal questions, detention or
    deadline emergencies, distressed writers): only the firm's named
    person, or someone on your side as well? In which hours and languages?
43. **Who you will sell to:** licensed attorneys only (drafted), or also
    accredited representatives at nonprofits? Confirm that unlicensed
    notario or consultant businesses are refused.
44. **Higher tier for multi-lawyer firms:** are you open to a higher flat
    monthly price for larger firms after the pilot? If so, test it as in
    `experiments.md` experiment 3. $997 stays the pilot price.
45. **Status of the $1M-a-month target:** my view in `path-to-target.md`
    is that WhatsApp-only, US immigration firms at $997 cannot reach it.
    Is the target fixed, with the constraints to be revisited after the
    pilot, or are the constraints fixed, with the target to be revised?
