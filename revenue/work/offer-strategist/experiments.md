# Offer experiments (DRAFT)

Date: 2026-12-16 | Agent: offer-strategist

Three tests, ranked by expected lift. For a business with no sales and no
proof, "lift" means: how much uncertainty the test removes per dollar and
per week. None costs money.

**None of these has started and nothing is queued.** Each one involves
talking to real people, which is an outbound action: it needs the owner's
facts (market, sender identity, pilot terms) and then goes through
`revenue/queue/pending/`. Experiment 1 can also be run by the owner
personally with people they already know.

**On sample sizes.** These are small-sample, go/no-go tests. They can show
that something is clearly there or clearly absent. They cannot measure a
conversion rate precisely, and the thresholds below are judgement calls
(assumed), not statistics. Proposed thresholds are `[NEEDS OWNER]`.

## 1. Problem-and-price conversations with a call-log check (first, cheapest)

- **Question it answers:** do shops in the segment have enough unanswered
  calls for $997 to make sense, and will an owner commit at that price with
  no proof?
- **What happens:** 15 conversations with owners in the chosen segment.
  Ask each to look up, during the call, last month's unanswered calls from
  their own phone system. Describe the offer plainly, state the price and
  that there are no results yet, and ask for a founding-customer commitment.
  Record their exact words on the problem and on the price.
- **Deciding metric:** number of owners out of 15 who commit to a founding
  place at $997 (a signed pilot agreement or a deposit, not "sounds
  interesting").
- **Secondary metric:** unanswered calls per month from each shop's own log.
  This is the first real number the business will have.
- **Decision rule (assumed):** 3 or more commitments of 15: run the pilot.
  0 of 15: change segment, outcome or price before building anything.
  1-2: run 10 more. If most shops show too few unanswered calls for roughly
  6-10 bookable jobs a month (the estimated break-even in `offer.md`),
  narrow the segment to higher-volume shops.
- **Sample:** 15 conversations, extendable to 25.
- **Cost:** owner time only. **Blocked on:** market and language, sender
  identity, pilot terms, owner approval to contact anyone.

## 2. Founding-customer pilot (the proof generator)

- **Question it answers:** does the service put booked jobs on the schedule,
  how many per shop, and will customers pay for a second month?
- **What happens:** 3-5 shops, 30-60 days. Baseline from each shop's call
  log before go-live. Count, per shop per month: calls that reached us,
  calls answered, jobs booked under the written definition.
- **Deciding metrics:** (a) booked jobs per shop per month; (b) share of
  pilot shops that pay for month two at $997.
- **Decision rule (assumed):** go if at least 3 of 5 shops pay for month two
  and the median shop's booked jobs are worth several times the fee by the
  shop's own ticket value. Stop or re-scope if fewer than 2 of 5 renew.
- **By-products:** the first citable results (each labelled as one
  customer's result, published only with written permission), real
  objections, real delivery cost per customer, and the first observed churn
  and close-rate figures to replace the assumptions in `config.json`.
- **Sample:** 3-5 shops. Too small for a churn rate; enough for go/no-go.
- **Cost:** delivery time and platform fees `[NEEDS OWNER: amount]`.
  **Blocked on:** delivery capability (phone/SMS vs WhatsApp, scheduling
  integrations), pilot price, guarantee terms, capacity.

## 3. Pricing shape: flat $997 a month vs a base fee plus a fee per booked job

- **Question it answers:** does tying part of the price to booked jobs close
  more shops than a flat fee, enough to justify the revenue risk?
- **What happens:** in the conversations after experiment 1, alternate the
  two shapes, one per conversation, same description otherwise. The
  per-job variant must be set so that a typical shop pays about $997 a
  month, using the jobs-per-shop number from the pilot. `[NEEDS OWNER:
  whether a per-result price is acceptable at all, and the numbers]`
- **Deciding metric:** commitment rate per shape.
- **Sample:** 20 conversations per shape (40 total). At that size only a
  large gap is readable; treat a difference smaller than about 4 of 20 vs
  10 of 20 as no result (assumed threshold).
- **Why third:** it needs pilot data to set the per-job fee, it changes the
  confirmed price structure, and showing either price to a buyer is an
  outbound action that must be queued.

## Not proposed now

- Any paid traffic, landing-page or ad test: budget is $0 and there is
  nothing truthful to put on a page yet.
- A guarantee test: there is no guarantee to vary until the owner writes
  one.
- For Version B (clinics), experiment 1 is the same with one change: lead
  with the price. The open question there is whether $997 USD is payable at
  all; five "no" answers on price from multi-chair clinics would settle it
  cheaply.
