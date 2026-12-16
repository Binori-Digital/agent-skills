# Operating model

## The loop

Revenue is a chain: visitors → leads → qualified conversations → sales → kept
customers. Output is set by the weakest link, so each cycle the team measures
the chain, finds the link furthest below plan, and puts its effort there.

```
measure ─► find bottleneck ─► dispatch owners ─► compliance review
   ▲                                                    │
   └──── log ◄── execute approved ◄── approve (by mode) ◄┘
```

`scoreboard.mjs report` scores each constraint as actual ÷ planned (1.0 is on
plan) and names the lowest one.

| Bottleneck | Meaning | Owners |
|---|---|---|
| `no_data` | Nothing measured yet | offer-strategist, market-researcher, revenue-analyst |
| `traffic` | Too few visitors for the plan | paid-ads-manager, content-engine, lead-prospector |
| `visitor_to_lead` | Visitors are not opting in | funnel-optimizer, content-engine |
| `lead_to_qualified` | Leads are not becoming conversations | outbound-sdr, funnel-optimizer |
| `qualified_to_sale` | Conversations are not closing | sales-closer, offer-strategist |
| `retention` | Refunds or cancellations above plan | customer-success |
| `unit_economics` | Cost per sale above the CAC ceiling | paid-ads-manager, revenue-analyst |

`compliance-reviewer` works every cycle regardless of bottleneck.

## Cadence

| Cycle | Command | What happens |
|---|---|---|
| First run | `/revenue-cycle bootstrap` | Research, offer draft, open questions for the owner, tracking plan |
| Daily | `/revenue-cycle daily` | Measure, work the bottleneck, review, execute approved items |
| Weekly | `/revenue-cycle weekly` | Daily cycle plus forecast, assumption updates, experiment retrospective |

## Running unattended

A cycle is one prompt, so any scheduler can run it:

- **Claude Code on the web:** create a scheduled task that starts a fresh
  session on this repository each weekday with the prompt
  `/revenue-cycle daily`, and a second one weekly with `/revenue-cycle weekly`.
  The session needs the repository branch that contains `.claude/agents/` and
  `revenue/`, and permission to push its `revenue/` commit.
- **Headless CLI:** `claude -p "/revenue-cycle daily"` from cron or CI, in the
  project directory.

Scheduled runs reach the outside world only through tools connected to that
session and only as far as the autonomy modes allow. With every channel in
`draft`, an unattended run produces research, drafts and a queue for the
owner, and sends nothing.

## Autonomy modes

Set per channel in `revenue/config.json` under `autonomy.channels`.

| Mode | Who approves | Use when |
|---|---|---|
| `draft` | Owner approves each item | Default. New channel, new audience, new claim |
| `batch` | Owner approves a batch, team executes | Copy is proven; owner still wants a look |
| `auto` | Orchestrator, after a compliance pass, within caps | Channel has a track record and low blast radius |

`daily_cap` limits approved items per channel per day. `daily_budget_cap_usd`
limits ad spend. Raise a channel one step at a time, after reading what it
sent at the previous step. Refunds, discounts, custom terms and autonomy
changes stay with the owner in every mode.

The owner approves from the terminal:

```bash
node skills/revenue-team/scripts/queue.mjs list
node skills/revenue-team/scripts/queue.mjs approve <id>
node skills/revenue-team/scripts/queue.mjs reject <id> --reason "..."
```

## Workspace layout

```
revenue/
├── business.md          # facts the owner has confirmed; TODO = unknown
├── config.json          # goal, funnel assumptions, autonomy
├── TEAM_RULES.md        # rules every agent follows
├── OPEN_QUESTIONS.md    # questions only the owner can answer
├── metrics.jsonl        # one row per day, written by scoreboard.mjs
├── suppression.txt      # opt-outs; never contacted again
├── queue/{pending,approved,rejected,done}/
├── work/<agent>/        # each agent's dated working files
└── log/<date>.md        # one entry per cycle
```

## The arithmetic of the goal

`$1,000,000 ÷ $997 = 1,004` paying customers' worth of revenue per month. What
that demands depends on billing:

- **One-time purchase:** nothing recurs, so it is about 1,004 net new sales
  every month, forever. Strictly this is monthly revenue, not MRR.
- **$997 per month subscription:** 1,004 active subscribers. At 6% monthly
  churn, about 115 net new sales a month reaches it in a year, and about 61 a
  month holds it.

`model.mjs` works both out from `config.json`, along with the leads and
visitors required and the most the business can pay to win a customer. The
default conversion rates in `config.json` are placeholders to plan with. They
are not benchmarks, and the plan is only as good as the measured rates that
replace them.
