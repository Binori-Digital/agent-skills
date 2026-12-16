import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const skill = path.join(repoRoot, 'skills', 'revenue-team')
const scripts = path.join(skill, 'scripts')
const { buildModel } = await import(path.join(scripts, 'model.mjs'))
const { buildReport, OWNERS } = await import(path.join(scripts, 'scoreboard.mjs'))
const { configProblems } = await import(path.join(scripts, 'lib', 'common.mjs'))
const { init } = await import(path.join(scripts, 'init.mjs'))

const defaults = () =>
  JSON.parse(readFileSync(path.join(skill, 'assets', 'workspace', 'config.json'), 'utf8'))

function project() {
  const dir = mkdtempSync(path.join(tmpdir(), 'revenue-team-'))
  init(dir)
  return dir
}

function run(script, args, cwd) {
  return spawnSync(process.execPath, [path.join(scripts, script), ...args], {
    cwd,
    encoding: 'utf8',
  })
}

function queueItem(dir, id, meta) {
  const head = Object.entries({ id, ...meta })
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n')
  writeFileSync(
    path.join(dir, 'revenue', 'queue', 'pending', `${id}.md`),
    `---\n${head}\n---\n\nHello.\n`,
  )
}

function setMode(dir, channel, patch) {
  const file = path.join(dir, 'revenue', 'config.json')
  const config = JSON.parse(readFileSync(file, 'utf8'))
  Object.assign(config.autonomy.channels[channel], patch)
  writeFileSync(file, JSON.stringify(config, null, 2))
}

test('default config is valid and targets $1M at $997', () => {
  const config = defaults()
  assert.deepEqual(configProblems(config), [])
  assert.equal(config.goal.target_mrr, 1000000)
  assert.equal(config.goal.price, 997)
  for (const policy of Object.values(config.autonomy.channels)) assert.equal(policy.mode, 'draft')
  assert.equal(config.autonomy.channels.paid_ads.daily_budget_cap_usd, 0)
})

test('one-time model re-sells the whole target every month', () => {
  const model = buildModel(defaults())
  const { monthly } = model.required
  assert.equal(monthly.net_sales, 1004)
  assert.ok(monthly.net_sales * 997 >= 1000000)
  assert.equal(monthly.sales, Math.ceil(1004 / 0.95))
  assert.ok(monthly.visitors > monthly.leads && monthly.leads > monthly.qualified)
  assert.ok(monthly.qualified > monthly.sales)
  assert.equal(model.economics.ltv, 805.08)
})

test('subscription model accumulates subscribers and replaces churn', () => {
  const config = defaults()
  config.goal.billing = 'subscription'
  const { sales } = buildModel(config)
  assert.equal(sales.active_subscribers_at_target, 1004)
  assert.equal(sales.net_sales_per_month_to_hold_target, Math.ceil(1004 * 0.06))
  // Simulate the ramp: n new subscribers a month, 6% of the base leaving.
  let active = 0
  for (let m = 0; m < sales.ramp_months; m++) active = active * 0.94 + sales.net_sales_per_month
  assert.ok(active >= 1004 * 0.94, `ramp reached ${active}`)
  assert.ok(sales.net_sales_per_month < 1004 / 5)
})

test('config validation rejects bad goals', () => {
  const config = defaults()
  config.goal.billing = 'weekly'
  config.goal.price = 0
  config.funnel_assumptions.lead_to_qualified = 1.5
  assert.equal(configProblems(config).length, 3)
})

test('report with no metrics routes to the foundation agents', () => {
  const report = buildReport(defaults(), [])
  assert.equal(report.bottleneck, 'no_data')
  assert.deepEqual(report.owners, OWNERS.no_data)
})

test('report finds the weakest constraint and its owners', () => {
  const config = defaults()
  const need = buildModel(config).required.daily
  const day = (date, over = {}) => ({
    date,
    visitors: need.visitors,
    leads: need.leads,
    qualified: need.qualified,
    sales: need.sales,
    refunds: 0,
    ad_spend: 0,
    ...over,
  })

  const onPlan = buildReport(config, [day('2026-01-01'), day('2026-01-02')])
  assert.ok(onPlan.pace >= 1, `pace ${onPlan.pace}`)

  const weakClose = buildReport(config, [day('2026-01-01', { sales: 4 })])
  assert.equal(weakClose.bottleneck, 'qualified_to_sale')
  assert.deepEqual(weakClose.owners, ['sales-closer', 'offer-strategist'])

  const lowTraffic = buildReport(config, [
    day('2026-01-01', { visitors: 1000, leads: 200, qualified: 30, sales: 4 }),
  ])
  assert.equal(lowTraffic.bottleneck, 'traffic')

  const refunds = buildReport(config, [day('2026-01-01', { refunds: 18 })])
  assert.equal(refunds.bottleneck, 'retention')
  assert.deepEqual(refunds.owners, ['customer-success'])

  const costly = buildReport(config, [day('2026-01-01', { ad_spend: need.sales * 2000 })])
  assert.equal(costly.bottleneck, 'unit_economics')
})

test('one-time MRR is a run-rate; subscription MRR is the active base', () => {
  const config = defaults()
  const rows = [
    { date: '2026-01-01', sales: 10, refunds: 1 },
    { date: '2026-01-02', sales: 12, refunds: 1, cancellations: 2 },
  ]
  assert.equal(buildReport(config, rows).mrr, (20 / 2) * 30 * 997)
  config.goal.billing = 'subscription'
  assert.equal(buildReport(config, rows).mrr, 18 * 997)
})

test('report window excludes rows outside the trailing days', () => {
  const rows = [
    { date: '2025-11-01', sales: 500 },
    { date: '2026-01-02', sales: 3 },
  ]
  const report = buildReport(defaults(), rows, { days: 30 })
  assert.equal(report.totals.sales, 3)
  assert.equal(report.window.days_with_data, 1)
})

test('init installs every agent with valid frontmatter and keeps workspace edits', () => {
  const dir = project()
  const agents = readdirSync(path.join(dir, '.claude', 'agents'))
  assert.equal(agents.length, 11)
  const owners = new Set(Object.values(OWNERS).flat())
  for (const file of agents) {
    const text = readFileSync(path.join(dir, '.claude', 'agents', file), 'utf8')
    const front = text.match(/^---\n([\s\S]*?)\n---\n/)
    assert.ok(front, `${file} has frontmatter`)
    assert.match(front[1], new RegExp(`^name: ${file.slice(0, -3)}$`, 'm'))
    assert.match(front[1], /^description: .{40,}$/m)
    assert.match(text, /TEAM_RULES\.md/)
    owners.delete(file.slice(0, -3))
  }
  assert.deepEqual([...owners], [], 'every routed owner has an agent file')

  const business = path.join(dir, 'revenue', 'business.md')
  writeFileSync(business, 'edited by the owner')
  const second = init(dir)
  assert.equal(readFileSync(business, 'utf8'), 'edited by the owner')
  assert.ok(second.kept.includes(path.join('revenue', 'business.md')))
})

test('the copy installed in this repository matches the skill assets', () => {
  for (const kind of ['agents', 'commands']) {
    const source = path.join(skill, 'assets', kind)
    for (const file of readdirSync(source)) {
      assert.equal(
        readFileSync(path.join(repoRoot, '.claude', kind, file), 'utf8'),
        readFileSync(path.join(source, file), 'utf8'),
        `.claude/${kind}/${file} is stale; run node skills/revenue-team/scripts/init.mjs`,
      )
    }
  }
})

test('scoreboard CLI records, replaces and reports', () => {
  const dir = project()
  const add = (args) => run('scoreboard.mjs', ['add', ...args], dir)
  assert.equal(add(['--date', '2026-01-01', '--visitors', '100', '--sales', '1']).status, 0)
  assert.equal(add(['--date', '2026-01-01', '--visitors', '250', '--sales', '2']).status, 0)
  const rows = readFileSync(path.join(dir, 'revenue', 'metrics.jsonl'), 'utf8').trim().split('\n')
  assert.equal(rows.length, 1)
  assert.equal(JSON.parse(rows[0]).visitors, 250)

  assert.notEqual(add(['--date', 'yesterday', '--sales', '1']).status, 0)
  assert.notEqual(add(['--date', '2026-01-02', '--sales', '-3']).status, 0)
  assert.notEqual(add(['--date', '2026-01-02']).status, 0)

  const report = JSON.parse(run('scoreboard.mjs', ['report'], dir).stdout)
  assert.equal(report.totals.sales, 2)
  assert.match(run('scoreboard.mjs', ['report', '--md'], dir).stdout, /Bottleneck: \*\*/)
  assert.match(run('model.mjs', ['--md'], dir).stdout, /1,004/)
})

test('queue: agents cannot approve in draft mode; humans can', () => {
  const dir = project()
  queueItem(dir, 'item-one', { channel: 'email_outbound', compliance: 'pass' })
  const denied = run('queue.mjs', ['approve', 'item-one', '--by', 'agent'], dir)
  assert.notEqual(denied.status, 0)
  assert.match(denied.stderr, /draft mode/)
  assert.equal(run('queue.mjs', ['approve', 'item-one'], dir).status, 0)
  assert.equal(run('queue.mjs', ['done', 'item-one'], dir).status, 0)
  const done = readFileSync(path.join(dir, 'revenue', 'queue', 'done', 'item-one.md'), 'utf8')
  assert.match(done, /approved_by: human/)
  assert.match(done, /Hello\./)
})

test('queue: auto mode needs a compliance pass and respects the daily cap', () => {
  const dir = project()
  setMode(dir, 'email_outbound', { mode: 'auto', daily_cap: 1 })
  const agentApprove = (id) =>
    run('queue.mjs', ['approve', id, '--by', 'agent', '--date', '2026-01-05'], dir)

  queueItem(dir, 'no-review', { channel: 'email_outbound' })
  assert.match(agentApprove('no-review').stderr, /no compliance pass/)

  queueItem(dir, 'failed-review', { channel: 'email_outbound' })
  run('queue.mjs', ['review', 'failed-review', '--verdict', 'fail', '--note', 'fake urgency'], dir)
  assert.match(agentApprove('failed-review').stderr, /no compliance pass/)

  queueItem(dir, 'good-one', { channel: 'email_outbound' })
  queueItem(dir, 'good-two', { channel: 'email_outbound' })
  for (const id of ['good-one', 'good-two']) {
    assert.equal(run('queue.mjs', ['review', id, '--verdict', 'pass'], dir).status, 0)
  }
  assert.equal(agentApprove('good-one').status, 0)
  assert.match(agentApprove('good-two').stderr, /daily cap of 1/)

  // A channel missing from the config falls back to the default mode.
  queueItem(dir, 'unknown-channel', { channel: 'carrier_pigeon', compliance: 'pass' })
  assert.match(agentApprove('unknown-channel').stderr, /draft mode/)
})

test('queue: rejects bad ids and illegal transitions', () => {
  const dir = project()
  queueItem(dir, 'item-two', { channel: 'whatsapp' })
  assert.notEqual(run('queue.mjs', ['approve', '../../config'], dir).status, 0)
  assert.notEqual(run('queue.mjs', ['done', 'item-two'], dir).status, 0)
  assert.equal(run('queue.mjs', ['reject', 'item-two', '--reason', 'off brand'], dir).status, 0)
  assert.notEqual(run('queue.mjs', ['approve', 'item-two'], dir).status, 0)
  const listed = JSON.parse(run('queue.mjs', ['list', '--state', 'rejected'], dir).stdout)
  assert.equal(listed[0].rejected_reason, 'off brand')
})

test('SKILL.md frontmatter names the skill', () => {
  const text = readFileSync(path.join(skill, 'SKILL.md'), 'utf8')
  const front = text.match(/^---\n([\s\S]*?)\n---\n/)[1]
  assert.match(front, /^name: revenue-team$/m)
  const description = front.match(/^description: (.*)$/m)[1]
  assert.ok(description.length <= 1024)
  for (const file of ['init.mjs', 'model.mjs', 'queue.mjs', 'scoreboard.mjs']) {
    execFileSync(process.execPath, ['--check', path.join(scripts, file)])
  }
})
