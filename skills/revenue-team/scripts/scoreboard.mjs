#!/usr/bin/env node
// Daily metrics log and pace report. `report` names the funnel bottleneck and
// the agents that own it, which is what /revenue-cycle dispatches on.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildModel } from './model.mjs'
import {
  METRIC_FIELDS,
  fail,
  loadConfig,
  money,
  parseArgs,
  pct,
  round,
  workspaceDir,
} from './lib/common.mjs'

export const OWNERS = {
  no_data: ['offer-strategist', 'market-researcher', 'revenue-analyst'],
  traffic: ['paid-ads-manager', 'content-engine', 'lead-prospector'],
  visitor_to_lead: ['funnel-optimizer', 'content-engine'],
  lead_to_qualified: ['outbound-sdr', 'funnel-optimizer'],
  qualified_to_sale: ['sales-closer', 'offer-strategist'],
  retention: ['customer-success'],
  unit_economics: ['paid-ads-manager', 'revenue-analyst'],
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/
const DAY_MS = 86400000

export function readMetrics(dir) {
  const file = path.join(dir, 'metrics.jsonl')
  if (!existsSync(file)) return []
  return readFileSync(file, 'utf8')
    .split('\n')
    .filter((line) => line.trim())
    .map((line, i) => {
      try {
        return JSON.parse(line)
      } catch {
        return fail(`${file}: line ${i + 1} is not valid JSON`)
      }
    })
    .sort((a, b) => a.date.localeCompare(b.date))
}

export function upsertMetric(dir, entry) {
  if (!DATE_RE.test(entry.date || '')) fail('--date must be YYYY-MM-DD')
  const rows = readMetrics(dir).filter((r) => r.date !== entry.date)
  rows.push(entry)
  rows.sort((a, b) => a.date.localeCompare(b.date))
  const file = path.join(dir, 'metrics.jsonl')
  writeFileSync(file, rows.map((r) => JSON.stringify(r)).join('\n') + '\n')
  return entry
}

function sum(rows, field) {
  return rows.reduce((total, r) => total + (Number(r[field]) || 0), 0)
}

export function buildReport(config, rows, { asOf, days = 30 } = {}) {
  const model = buildModel(config)
  const { goal } = config
  const end = asOf || (rows.length ? rows[rows.length - 1].date : null)
  if (!end || rows.length === 0) {
    return {
      status: 'no_data',
      bottleneck: 'no_data',
      owners: OWNERS.no_data,
      message: 'No metrics recorded yet. Validate the offer, stand up tracking, record day one.',
      required: model.required,
    }
  }

  const endMs = Date.parse(`${end}T00:00:00Z`)
  const startMs = endMs - (days - 1) * DAY_MS
  const inWindow = rows.filter((r) => {
    const t = Date.parse(`${r.date}T00:00:00Z`)
    return t >= startMs && t <= endMs
  })
  const daysWithData = inWindow.length
  const totals = Object.fromEntries(METRIC_FIELDS.map((f) => [f, sum(inWindow, f)]))
  const netSales = totals.sales - totals.refunds

  let mrr
  if (goal.billing === 'one_time') {
    // Run-rate: net sales over the observed days, scaled to a 30-day month.
    mrr = daysWithData ? (netSales / daysWithData) * 30 * goal.price : 0
  } else {
    const upTo = rows.filter((r) => r.date <= end)
    const active = sum(upTo, 'sales') - sum(upTo, 'refunds') - sum(upTo, 'cancellations')
    mrr = Math.max(active, 0) * goal.price
  }

  const rate = (num, den) => (den > 0 ? num / den : null)
  const actual = {
    visitor_to_lead: rate(totals.leads, totals.visitors),
    lead_to_qualified: rate(totals.qualified, totals.leads),
    qualified_to_sale: rate(totals.sales, totals.qualified),
    refund_rate: rate(totals.refunds, totals.sales),
    cac: rate(totals.ad_spend, totals.sales),
  }

  // Health per constraint: 1.0 means on plan, lower is worse.
  const assumed = config.funnel_assumptions
  const versus = (key) => (actual[key] === null ? null : actual[key] / assumed[key])
  const health = {
    traffic: rate(totals.visitors, model.required.daily.visitors * daysWithData),
    visitor_to_lead: versus('visitor_to_lead'),
    lead_to_qualified: versus('lead_to_qualified'),
    qualified_to_sale: versus('qualified_to_sale'),
  }
  const allowedLoss =
    (goal.refund_rate ?? 0) + (goal.billing === 'subscription' ? goal.monthly_churn : 0)
  if (totals.sales > 0 && allowedLoss > 0) {
    const lossRate = (totals.refunds + totals.cancellations) / totals.sales
    health.retention = lossRate > 0 ? Math.min(allowedLoss / lossRate, 5) : 5
  }
  if (actual.cac !== null && actual.cac > 0) {
    health.unit_economics = Math.min(model.economics.cac_ceiling / actual.cac, 5)
  }

  const scored = Object.entries(health)
    .filter(([, v]) => v !== null && Number.isFinite(v))
    .sort((a, b) => a[1] - b[1])
  const bottleneck = scored.length ? scored[0][0] : 'no_data'

  return {
    status: 'ok',
    window: { end, days, days_with_data: daysWithData },
    mrr: round(mrr),
    target_mrr: goal.target_mrr,
    pace: round(mrr / goal.target_mrr, 4),
    gap: round(goal.target_mrr - mrr),
    totals,
    net_sales: netSales,
    actual_rates: Object.fromEntries(
      Object.entries(actual).map(([k, v]) => [k, v === null ? null : round(v, 4)]),
    ),
    health: Object.fromEntries(scored.map(([k, v]) => [k, round(v, 3)])),
    bottleneck,
    owners: OWNERS[bottleneck],
    required: model.required,
  }
}

export function renderReport(report) {
  if (report.status === 'no_data') {
    return `# Scoreboard\n\n${report.message}\n\nOwners: ${report.owners.join(', ')}`
  }
  return [
    `# Scoreboard — ${report.window.end} (trailing ${report.window.days}d, ${report.window.days_with_data} days of data)`,
    '',
    `MRR run-rate: **${money(report.mrr)}** of ${money(report.target_mrr)} (${pct(report.pace)}). Gap: ${money(report.gap)}.`,
    '',
    '| Constraint | Health (1.0 = on plan) |',
    '|---|---:|',
    ...Object.entries(report.health).map(([k, v]) => `| ${k} | ${v} |`),
    '',
    `Bottleneck: **${report.bottleneck}** → ${report.owners.join(', ')}`,
  ].join('\n')
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { positional, flags } = parseArgs(process.argv.slice(2))
  const dir = workspaceDir(flags)
  const config = loadConfig(dir)
  const command = positional[0] || 'report'

  if (command === 'add') {
    const entry = { date: flags.date }
    for (const field of METRIC_FIELDS) {
      if (flags[field] === undefined) continue
      const value = Number(flags[field])
      if (flags[field] === true || !Number.isFinite(value) || value < 0) {
        fail(`--${field} must be a non-negative number`)
      }
      entry[field] = value
    }
    if (typeof flags.source === 'string') entry.source = flags.source
    if (!METRIC_FIELDS.some((f) => f in entry)) {
      fail(`Give at least one of: ${METRIC_FIELDS.map((f) => `--${f}`).join(' ')}`)
    }
    console.log(JSON.stringify(upsertMetric(dir, entry)))
  } else if (command === 'report') {
    const days = flags.days ? Number(flags.days) : 30
    if (!Number.isInteger(days) || days < 1) fail('--days must be a positive integer')
    if (flags['as-of'] && !DATE_RE.test(flags['as-of'])) fail('--as-of must be YYYY-MM-DD')
    const report = buildReport(config, readMetrics(dir), { asOf: flags['as-of'], days })
    console.log(flags.md ? renderReport(report) : JSON.stringify(report, null, 2))
  } else {
    fail(
      'Usage: scoreboard.mjs add --date YYYY-MM-DD [--visitors N --leads N --qualified N --sales N\n' +
        '         --refunds N --cancellations N --ad_spend N --source TEXT]\n' +
        '       scoreboard.mjs report [--days N] [--as-of YYYY-MM-DD] [--md]',
    )
  }
}
