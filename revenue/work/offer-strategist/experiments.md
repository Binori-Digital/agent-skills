# Offer experiments: immigration law firms (DRAFT)

Date: 2026-12-16 (second pass) | Agent: offer-strategist

Three tests, ranked by expected lift. With no sales and no proof, "lift"
means how much uncertainty a test removes per week. None costs money.
Replaces the first-pass list (home-service contractors; in git history).

**None has started and nothing is queued.** Each involves real people, so
arranging it is an outbound action: it waits for sender identity, product
name, the owner's answers in `OPEN_QUESTIONS.md`, and then goes through
`revenue/queue/pending/`. Stating a price to a buyer is also an outbound
action.

**On samples.** These are small, go/no-go tests. They can show something is
clearly present or clearly absent; they cannot measure a rate. All
thresholds are my judgement (assumed) and `[NEEDS OWNER]`.

## 1. Fifteen problem-and-price conversations with a WhatsApp-history check

- **Question:** do target firms receive enough WhatsApp enquiries for $997
  to make sense, will they allow an automated first reply, and will an
  attorney commit at $997 with no proof?
- **What happens:** 15 conversations with managing attorneys or intake
  leads at firms that publish a WhatsApp number, using the guide in
  `pilot-plan.md` section 10. Each is asked to count, during the call, the
  new WhatsApp enquiries of the last seven days.
- **Deciding metric:** commits out of 15 (a signed pilot agreement or a
  payment; interest does not count).
- **Secondary metrics:** new WhatsApp enquiries per month per firm (their
  count); firms refusing on client-safety or bar grounds.
- **Decision rule:** 3 or more commits: run the pilot. 1 or 2: run 10 more.
  0: change segment, outcome or price. If most firms count under 30
  enquiries a month, narrow to larger firms or drop the segment. If most
  refuse automation on principle, the outcome cannot be delivered here.
- **Sample:** 15, extendable to 25.
- **Blocked on:** sender identity, product name, Spanish delivery, legal
  review, owner approval to contact anyone.

## 2. Founding pilot, 3 to 5 firms at $997

- **Question:** does the service book consultations without a conduct or
  data problem, do firms pay for a third month, and what does delivery
  cost?
- **What happens:** as in `pilot-plan.md`: baseline from each firm's own
  history, ten weeks, counts agreed against the firm's calendar.
- **Deciding metrics:** (a) firms paying for month three; (b) zero conduct
  or data incidents; (c) every monthly count accepted by the firm.
- **Decision rule:** go if at least 3 of 5 pay for month three and (b) and
  (c) hold. Stop or re-scope if fewer than 2 renew or a conduct problem
  cannot be designed out.
- **By-products:** the first publishable results (one firm's result each,
  with written permission), real objections, measured delivery cost, and
  first observed close and churn figures to replace `config.json`
  assumptions.
- **Sample:** 3 to 5 firms. Too few for a churn rate.
- **Blocked on:** experiment 1, plus the owner's gate in `pilot-plan.md`
  section 3.

## 3. A higher flat tier for multi-lawyer firms

- **Question:** will firms with several lawyers and higher enquiry volume
  pay a higher flat monthly fee? `path-to-target.md` shows the target is
  out of reach at $997 in this pool; a higher average price is the
  cheapest lever to test.
- **What happens:** first as a question only, inside experiment 1: ask
  firms of about five or more lawyers what they pay now for intake and
  what volume they handle. No second price is shown. Then, only if the
  owner approves a tier and its amount, state the higher flat price
  instead of $997 in conversations with firms above an agreed size
  `[NEEDS OWNER: whether to tier, the size line, the price]`.
- **Deciding metric:** commits at the higher tier among qualifying larger
  firms.
- **Sample:** 10 larger-firm conversations. Readable only as "at least 2
  commit" or "none do" (assumed).
- **Why third:** $997 is the confirmed price and the pilot is confirmed at
  $997; this changes neither until the owner says so. It must stay a flat
  fee: per-result pricing may be barred for law firms (unverified).

## Not proposed

- **A price tied to consultations or signed clients.** Dropped for this
  segment pending a legal check (first-pass experiment 3).
- **Paid traffic or a landing-page test.** Budget is $0, and there is no
  product name, no proof and no reviewed claim to publish.
- **A guarantee test.** No refund policy exists to vary.
- **"More leads" versus "intake handled" framing.** Not a test: the service
  generates no leads, so only the second is truthful.
