import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'

export const STAGES = ['visitors', 'leads', 'qualified', 'sales']
export const METRIC_FIELDS = [...STAGES, 'refunds', 'cancellations', 'ad_spend']

export function parseArgs(argv) {
  const positional = []
  const flags = {}
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (!arg.startsWith('--')) {
      positional.push(arg)
      continue
    }
    const eq = arg.indexOf('=')
    if (eq > 0) {
      flags[arg.slice(2, eq)] = arg.slice(eq + 1)
    } else if (i + 1 < argv.length && !argv[i + 1].startsWith('--')) {
      flags[arg.slice(2)] = argv[++i]
    } else {
      flags[arg.slice(2)] = true
    }
  }
  return { positional, flags }
}

export function workspaceDir(flags = {}) {
  return path.resolve(flags.workspace || process.env.REVENUE_WORKSPACE || 'revenue')
}

export function loadConfig(dir) {
  const file = path.join(dir, 'config.json')
  if (!existsSync(file)) {
    fail(`No config at ${file}. Run scripts/init.mjs first, or pass --workspace <dir>.`)
  }
  let config
  try {
    config = JSON.parse(readFileSync(file, 'utf8'))
  } catch (error) {
    fail(`Invalid JSON in ${file}: ${error.message}`)
  }
  const problems = configProblems(config)
  if (problems.length) fail(`${file}:\n  - ${problems.join('\n  - ')}`)
  return config
}

export function configProblems(config) {
  const goal = config.goal || {}
  const rates = config.funnel_assumptions || {}
  const problems = []
  const positive = (v) => typeof v === 'number' && Number.isFinite(v) && v > 0
  const fraction = (v, allowZero) =>
    typeof v === 'number' && Number.isFinite(v) && v < 1 && (allowZero ? v >= 0 : v > 0)

  if (!positive(goal.target_mrr)) problems.push('goal.target_mrr must be a positive number')
  if (!positive(goal.price)) problems.push('goal.price must be a positive number')
  if (!['one_time', 'subscription'].includes(goal.billing)) {
    problems.push('goal.billing must be "one_time" or "subscription"')
  }
  if (!fraction(goal.refund_rate ?? 0, true)) problems.push('goal.refund_rate must be in [0, 1)')
  if (goal.billing === 'subscription' && !fraction(goal.monthly_churn, false)) {
    problems.push('goal.monthly_churn must be in (0, 1) for subscription billing')
  }
  for (const key of ['visitor_to_lead', 'lead_to_qualified', 'qualified_to_sale']) {
    const v = rates[key]
    if (!(typeof v === 'number' && v > 0 && v <= 1)) {
      problems.push(`funnel_assumptions.${key} must be in (0, 1]`)
    }
  }
  return problems
}

export function fail(message) {
  console.error(message)
  process.exit(1)
}

export function round(value, digits = 2) {
  const f = 10 ** digits
  return Math.round(value * f) / f
}

export function money(value) {
  return `$${Math.round(value).toLocaleString('en-US')}`
}

export function pct(value) {
  return `${round(value * 100, 1)}%`
}
