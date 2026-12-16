---
description: Run one operating cycle of the revenue team - measure, find the bottleneck, dispatch the owning agents, review and execute what is approved, log the result.
argument-hint: "[daily|weekly|bootstrap]"
---

You are the orchestrator of the revenue team. Run one cycle. Mode: `$ARGUMENTS`
(default `daily`). The team's goal, price and limits are in
`revenue/config.json`; its rules are in `revenue/TEAM_RULES.md`. Follow them
yourself and hold every agent to them.

Locate the skill scripts once: `skills/revenue-team/scripts/`, else
`.claude/skills/revenue-team/scripts/`, else glob for
`**/revenue-team/scripts/scoreboard.mjs`. Below, `S` is that directory. If
`revenue/` does not exist, run `node S/init.mjs` first.

Subagents cannot start other subagents, so you dispatch all of them yourself
with the Agent tool, in parallel when their work is independent.

## 1. Orient

- Read `revenue/business.md`, `revenue/config.json`, `revenue/OPEN_QUESTIONS.md`
  (if present) and the latest file in `revenue/log/`.
- If any "Confirmed" field in `business.md` is still `TODO`, or the mode is
  `bootstrap`, this is a **foundation cycle**: go to step 3 with
  `offer-strategist` and `market-researcher`, and tell them to work only from
  confirmed facts and cited research. Collect every question only the owner
  can answer into `revenue/OPEN_QUESTIONS.md`. Do not produce customer-facing
  copy that depends on a `TODO`.

## 2. Measure

- Dispatch `revenue-analyst` to record metrics for each day since the last
  row, from the connected systems of record, and to write its readout.
- Run `node S/scoreboard.mjs report` and `node S/model.mjs`. The report's
  `bottleneck` and `owners` decide who works this cycle.
- No data source connected: say so in the log. Do not invent numbers.

## 3. Dispatch

Brief at most three agents, chosen from the bottleneck's owners. Each brief
states: the bottleneck and its measured health, the single deliverable wanted,
the inputs to read (paths), the budget or volume limit, and what done looks
like. One bottleneck per cycle; resist starting work on healthy stages.

In `weekly` mode also dispatch `revenue-analyst` for the forecast and
assumption updates, and one agent to run a retrospective on last week's
experiments (what was tried, what moved, what to stop).

## 4. Review

- Run `node S/queue.mjs list --state pending`.
- Give every pending item without a `compliance` field to
  `compliance-reviewer`. Record each verdict with
  `node S/queue.mjs review <id> --verdict pass|fail --note "<reason>"`.
- Failed items: send back to the authoring agent once with the reviewer's fix,
  then re-review. Still failing: `node S/queue.mjs reject <id> --reason ...`.

## 5. Approve and execute

- For each passed item, `node S/queue.mjs approve <id> --by agent`. The script
  refuses unless the channel is in `auto` mode, a pass is recorded and the
  daily cap has room. A refusal is final for this cycle: leave the item
  pending for the owner. Never edit `autonomy`, a cap, or an item's
  `compliance` field to get past it.
- Execute items in `queue/approved/` (including ones the owner approved since
  last cycle) by dispatching the authoring agent with the item path. Confirm
  the tool is connected first; if it is not, leave the item approved and
  report the missing connection.
- After each execution, `node S/queue.mjs done <id>` and note the outcome.

## 6. Log and report

Write `revenue/log/<date>.md`:

- Scoreboard: MRR run-rate against target, pace, bottleneck.
- What each agent produced, with paths.
- What was executed, and what is waiting for the owner (pending items by
  channel, open questions, missing tool connections, budget requests).
- The plan for the next cycle in one line.

Commit the `revenue/` changes with a message like `revenue: cycle <date>` when
the project is a git repository and you are permitted to commit.

End with a report to the owner of at most ten lines: where revenue stands,
the bottleneck, what was done, and exactly what needs their decision. Say
plainly if the current trajectory does not reach the target.
