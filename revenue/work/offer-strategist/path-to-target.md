# Path to $1M a month: what would have to be true (one page)

Date: 2026-12-16 (second pass) | Agent: offer-strategist | Nothing measured

Labels: **model** = output of `node skills/revenue-team/scripts/model.mjs --md`,
run 2026-12-16, on assumed rates from `config.json`. **Cited, unverified** =
from `work/market-researcher/us-whatsapp-segments.md` (search summaries, no
page opened). **Estimate** = my arithmetic. **Illustration** = an assumed
input with no source.

## The requirement (model)

$1,000,000 / $997 = 1,004 active subscribers. With 6% monthly churn, 5%
refunds and a 12-month ramp:

| Per month | Needed |
|---|---:|
| Net sales | 115 for 12 months, then 61 to hold |
| Gross sales | 122 |
| Qualified conversations | 1,017 |
| Leads | 6,780 |
| Visitors | 33,900 |

LTV $14,124; CAC ceiling $4,708; max cost per lead $84.75. Every rate is
assumed.

## Set against the one pool we can count (estimates)

Pool: 19,969 immigration-law businesses, one modelled estimate (cited,
unverified). It includes corporate practices, solos and firms with no
WhatsApp enquiries, none of which are buyers; the cuts could not be sized.

- Active customers: 1,004 / 19,969 = **5.0% of the whole pool**.
- Year-one sales: 115 x 12 = 1,380 = 6.9% of the pool buys in twelve months.
- To hold: 61 x 12 = 732 new firms a year = 3.7% of the pool, every year.
- Qualified conversations: 1,017 x 12 = 12,204 = 61% of the pool in a year.
- Leads: 6,780 x 12 = 81,360 = **four times the number of firms that exist**.

The last two lines mean the funnel in `config.json` cannot be run in this
segment at all. It describes a mass market; this is a small, nameable list.
A segment this size is sold account by account, and close rates would have
to be several times the assumed ones.

Illustration: 1% of the pool = 200 firms = $199,400 a month; 2% = 399 firms
= $397,803 a month. No data says which is reachable.

## Options, each with what would have to be true

| Option | Effect on the requirement | What would have to be true | Status |
|---|---|---|---|
| **A. Immigration firms only, $997** | 5.0% of the pool | One in twenty of all US immigration firms pays every month, with no phone coverage and a new vendor. Churn at or under 6%. | I do not believe this. No comparable is cited. |
| **B. Tiered price for multi-lawyer firms** | Estimate: at an average of $1,500 a firm, 667 customers (3.3% of the pool); at $2,000, 500 (2.5%); at $3,000, 334 (1.7%) | Larger firms have enough WhatsApp volume to pay 2 to 3 times more; enough such firms exist (count not found); a flat tier is allowed where per-result pricing may not be; the owner accepts prices above $997. | Testable in the pilot conversations. Owner's decision. |
| **C. Adjacent WhatsApp-fit segments** | Enlarges the pool by an unknown amount | Personal-injury and other consumer law firms advertising in Spanish (same buyer, same rules, same agent; size not found). Independent car dealers serving Hispanic buyers (about 117,000 licensed locations, cited, unverified; the relevant share not found). South Florida real-estate teams (researcher infers hundreds of payers). Each needs its own channel evidence, which today is vendor marketing only. US clinics are out (health-privacy rules). | Cannot be sized. Research next, after the pilot. |
| **D. Add phone and SMS later** | Reopens home services: 194,549 locations (cited, unverified), where 1,004 is 0.52% | The owner reverses "WhatsApp only" and can deliver phone and SMS; that market's cheap AI-receptionist competitors ($29 to $50 a month, cited, unverified) do not make $997 unsellable. Within law firms it would also cover the half of enquiries that do not come by WhatsApp. | Owner ruled it out on 2026-12-16. The single change with the largest effect on the count. |
| **E. Businesses abroad** | Much larger pools in WhatsApp-first countries; Meta's US limits on marketing messages and outbound calls do not apply there (cited, unverified) | The owner reverses "US"; $997 is payable there (doubtful on first-pass evidence); delivery, contracts and support work in those languages. | Owner ruled it out on 2026-12-16. |
| **F. Lower churn** | Does not change 1,004. Estimate: at 3% churn, holding needs about 31 new firms a month instead of 61 (1,004 x 0.03) | The monthly count keeps proving its worth; intake is a standing need. | Unknown until customers exist. Helps every option; rescues none. |

No option reaches the target alone on current evidence. Reaching it would
take a combination, for example B and C together, or D.

Illustration of a combination (assumed inputs, no source): 300 immigration
firms and 300 other Spanish-marketing consumer law firms at an average of
$1,650 would be 600 x $1,650 = $990,000 a month. That needs 1.5% of the
immigration pool, an unsized second pool, and an average price 65% above
the confirmed one. I am showing the shape, not forecasting it.

## Two constraints that apply to every option

- **Capacity.** 1,004 firms supported at once, each with a lawyer-approved
  script and a monthly count, and 115 onboarded a month at peak. Delivery
  hours per firm are unknown; the pilot measures them.
- **Platform dependence.** The whole service runs on Meta's rules for US
  numbers, which changed twice in the period the researcher covers (cited,
  unverified). One rule change can remove a deliverable.

## My plain view

1. **$1M a month from WhatsApp-only, US immigration firms at $997 is not a
   credible plan.** I would not present it as one.
2. **The pilot is still the right next step.** It costs little, it does not
   depend on the ceiling, and it produces the numbers every option above
   needs: real enquiry volume, close rate from named conversations, churn,
   delivery cost, and whether larger firms would pay more.
3. **A realistic outcome for this segment alone**, if the pilot works, is
   in the low hundreds of firms: a good business of a few hundred thousand
   dollars a month, not $1M (estimate; illustration range above).
4. **The decision the owner will face after the pilot** is which
   constraint to relax: price (B), segment (C), channel (D) or geography
   (E). D moves the number most; B is the cheapest to test now.
5. Until measured rates exist, `config.json` funnel rates should not be
   used to plan this segment.
