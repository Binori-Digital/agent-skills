---
name: revenue-team
description: Install and run a team of eleven sales and marketing subagents that works toward a monthly revenue target by measuring the funnel, finding the bottleneck and dispatching the agents that own it, with a compliance gate and an approval queue in front of every outbound action. Use when the user wants an autonomous or scheduled revenue, growth, sales or marketing agent team, a path to a revenue goal such as $1M MRR, or wants to run or schedule /revenue-cycle.
---

# Revenue Team

## When to use

Use this skill to set up and operate a multi-agent revenue team for one
product: research, offer, lead generation, outbound, content, paid ads, funnel
conversion, closing, retention and analytics, coordinated by one operating
cycle. The default workspace targets $1,000,000 a month at $997 per sale; both
numbers are settings.

The team produces work and proposes actions. It cannot guarantee revenue. It
needs a real product, confirmed business facts, and connected tools (payment
processor, analytics, CRM or inbox, sending and ad accounts) to measure and
act; without them it researches, drafts and plans.

## Setup

Requires Node.js 20 or later. No dependencies.

```bash
node skills/revenue-team/scripts/init.mjs            # in the project root
```

This installs the subagents into `.claude/agents/`, the `/revenue-cycle`
command into `.claude/commands/`, and a `revenue/` workspace. Re-running
updates agents and the command and never overwrites workspace files.

Then the owner:

1. Fills in `revenue/business.md`. Every `TODO` blocks the copy that depends on it.
2. Sets `goal.billing` in `revenue/config.json` to `one_time` or `subscription`.
3. Connects the tools the team should use and lists them in `business.md`.

## How to

### See what the goal requires

```bash
node skills/revenue-team/scripts/model.mjs --md
node skills/revenue-team/scripts/model.mjs --billing subscription --md
```

### Run a cycle

```
/revenue-cycle bootstrap     # first run: research, offer draft, open questions
/revenue-cycle daily         # measure → bottleneck → dispatch → review → execute → log
/revenue-cycle weekly        # daily plus forecast and experiment retrospective
```

Without the slash command, follow `assets/commands/revenue-cycle.md` directly.

### Record and read the numbers

```bash
node skills/revenue-team/scripts/scoreboard.mjs add --date 2026-01-15 \
  --visitors 4200 --leads 610 --qualified 71 --sales 6 --refunds 0 --ad_spend 1900 \
  --source "Stripe + GA4 + Meta"
node skills/revenue-team/scripts/scoreboard.mjs report --md
```

Record only numbers pulled from a system of record. Re-adding a date replaces it.

### Approve outbound actions

```bash
node skills/revenue-team/scripts/queue.mjs list
node skills/revenue-team/scripts/queue.mjs approve <id>
node skills/revenue-team/scripts/queue.mjs reject <id> --reason "claim not supported"
```

### Run it on a schedule

Schedule the prompt `/revenue-cycle daily` (and `/revenue-cycle weekly`) as a
recurring task that starts a fresh session on the repository, or run
`claude -p "/revenue-cycle daily"` from cron. See
`references/operating-model.md` for details and for raising autonomy.

## The team

| Agent | Owns |
|---|---|
| `offer-strategist` | Ideal customer, positioning, promise, guarantee, objections |
| `market-researcher` | Segments, customer language, competitors, where buyers gather |
| `lead-prospector` | Scored, de-duplicated target lists |
| `outbound-sdr` | Personalised sequences that open conversations |
| `content-engine` | Organic content and lead magnets |
| `paid-ads-manager` | Paid acquisition within the CAC ceiling and budget cap |
| `funnel-optimizer` | Pages, checkout, nurture, conversion tests |
| `sales-closer` | Replies, objections, follow-up through to purchase |
| `customer-success` | Onboarding, refunds and churn, proof, referrals |
| `revenue-analyst` | Metrics, scoreboard, bottleneck, forecast |
| `compliance-reviewer` | Independent pass/fail gate on everything customer-facing |

## Rules

- **Nothing outbound without the queue.** Emails, messages, posts, ads, budget
  changes and customer replies are written to `revenue/queue/pending/`. Each
  channel's mode in `config.json` (`draft`, `batch`, `auto`) decides who
  approves. Everything starts in `draft`, and ad spend is capped at $0.
- **Agents cannot widen their own authority.** `queue.mjs approve --by agent`
  refuses unless the channel is `auto`, a compliance pass is recorded and the
  daily cap has room. Only the owner edits `autonomy`.
- **No invented facts.** No fabricated testimonials, results, urgency or
  identities; no outcome guarantees; contact only with a lawful basis and a
  working opt-out. Full rules: `assets/workspace/TEAM_RULES.md`.
- **No invented numbers.** A metric without a source is not recorded.

## References

- [references/operating-model.md](references/operating-model.md): the loop, bottleneck routing, cadence, scheduling, autonomy modes, workspace layout, goal arithmetic
- [assets/workspace/TEAM_RULES.md](assets/workspace/TEAM_RULES.md): rules every agent follows and the queue item format
- [assets/commands/revenue-cycle.md](assets/commands/revenue-cycle.md): the orchestrator's cycle, step by step

<!-- FILEMAP:BEGIN -->
```text
[revenue-team file map]|root: .
|.:{package.json,SKILL.md}
|assets/agents:{compliance-reviewer.md,content-engine.md,customer-success.md,funnel-optimizer.md,lead-prospector.md,market-researcher.md,offer-strategist.md,outbound-sdr.md,paid-ads-manager.md,revenue-analyst.md,sales-closer.md}
|assets/commands:{revenue-cycle.md}
|assets/workspace:{business.md,config.json,TEAM_RULES.md}
|references:{operating-model.md}
|scripts:{init.mjs,model.mjs,queue.mjs,scoreboard.mjs}
|scripts/lib:{common.mjs}
```
<!-- FILEMAP:END -->
