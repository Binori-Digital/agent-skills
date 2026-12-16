# Business context

The whole team reads this file before doing anything. Agents may propose edits
under "Proposed" headings, but only the owner confirms a fact. A field still
marked `TODO` is unknown: agents must not guess it, and must not write
customer-facing copy that depends on it.

## Confirmed by the owner

- **Product name:** TODO
- **What it is and what the buyer gets:** An outcome-as-a-service offer for businesses: the customer pays for a delivered business outcome rather than for a tool or for hours. Which outcome, exactly: TODO
- **Price:** $997
- **Billing:** $997 per month, cancel any time (owner, 2026-12-16). `goal.billing` is `subscription`.
- **Who buys it (ideal customer):** Businesses (B2B) in the US, English-speaking market (owner, 2026-12-16). Segment: TODO
- **Problem it solves, in the customer's words:** TODO
- **Proof we can cite truthfully** (results, case studies, testimonials with permission): None. Pre-launch, no sales yet (owner, 2026-12-16).
- **Guarantee / refund policy:** TODO
- **Where it is sold** (checkout URL, payment processor): TODO
- **How it is delivered and supported:** WhatsApp only: WhatsApp messaging, AI agents and WhatsApp calling. No ordinary phone lines or SMS (owner, 2026-12-16). Support: TODO
- **Sender identity** (company name, postal address, reply-to email for outreach): TODO
- **Markets and languages:** United States, English (owner, 2026-12-16).
- **Claims we must never make:** TODO

## Stage and operating mode

- **Stage:** Pre-launch, no sales (owner, 2026-12-16).
- **Founding pilot:** Yes, 3 to 5 businesses at the full $997 (owner, 2026-12-16).
- **Automation:** Cycles are run on request; no schedule. All channels in `draft`.

## Channels and tools that are live

List each tool the team may use and whether it is connected in this session
(CRM, email sender, ad accounts, WhatsApp number, analytics, payment processor).

- TODO

## Proposed (drafted by agents, not yet confirmed)

Agents write hypotheses here with a date and their name. The owner moves a line
up to "Confirmed" or deletes it.

### Billing recommendation: $997 per month, not one-time (offer-strategist, 2026-12-16)

Proposal only. The owner decides; `config.json` is unchanged and still says
`one_time`.

**Recommendation:** bill $997 monthly, cancel any time, provided the offer
is an outcome that is delivered again every month (answered calls and booked
jobs, or answered enquiries and booked appointments). If the owner chooses
an outcome that is delivered once, monthly billing does not fit and this
recommendation falls.

Numbers from `skills/revenue-team/scripts/model.mjs`, run 2026-12-16. Every
rate is an assumption from `config.json`; nothing is measured.

| | One-time | Monthly subscription |
|---|---:|---:|
| Net sales needed per month | 1,004 (every month, indefinitely) | 115 for 12 months, then 61 to hold |
| Gross sales per month | 1,057 | 122 |
| Qualified conversations per month | 8,809 | 1,017 |
| Leads per month | 58,727 | 6,780 |
| Visitors per month | 293,635 | 33,900 |
| LTV per customer | $805 | $14,124 |
| CAC ceiling (3:1) | $268 | $4,708 |
| Max cost per lead | $4.83 | $84.75 |

Assumed: visitor to lead 20%, lead to qualified 15%, qualified to sale 12%,
refunds 5%, monthly churn 6%, gross margin 85%, 12-month ramp.

Reasoning:

1. The candidate outcomes recur monthly, so monthly billing matches how the
   value is delivered and how every alternative in the segment is priced
   (competitor prices cited by market-researcher, unverified).
2. One-time needs about 9 times the sales volume (1,057 vs 122 gross sales
   a month) and allows only $268 to win each customer. A done-for-you
   service sold through conversations is unlikely to be sold for $268 a
   customer (my judgement, not measured).
3. One-time needs about 6.2% of the top segment's estimated pool to buy
   every year; monthly needs about 0.52% as active customers
   (market-researcher's estimate on a cited, unverified count of 194,549
   locations).

Risks the owner should weigh:

- **The whole subscription case rests on 6% monthly churn, which is
  assumed.** Estimated by hand (not from the script): at 10% churn, holding
  1,004 customers needs about 100 new sales a month instead of 61, LTV falls
  to about $8,475 and the CAC ceiling to about $2,825. Real churn is unknown
  until customers exist.
- **85% gross margin is assumed.** A done-for-you service with a person
  handling urgent calls and support may cost more to deliver. Delivery cost
  per customer is unknown.
- **Capacity.** The ramp means onboarding about 115 new customers a month
  and supporting about 1,000 at once. The owner's capacity is unknown.
- Monthly billing makes every month a renewal decision for the customer, so
  the monthly report of results is part of the product.

Not recommended now: a set-up fee, a minimum term, or a price tied to a
count of results. Each can be tested after a pilot produces data (see
`work/offer-strategist/experiments.md`).

Draft offer for the owner to react to: `work/offer-strategist/offer.md`
(Version A: US home-service contractors, booked jobs from unanswered calls;
Version B: clinics in WhatsApp-first markets). Segment, outcome and delivery
are all unconfirmed.
