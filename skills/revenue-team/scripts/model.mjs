#!/usr/bin/env node
// Back-solves the funnel from the revenue goal: how many sales, qualified
// conversations, leads and visitors the team must produce per month and per day.
import { fileURLToPath } from 'node:url'
import { fail, loadConfig, money, parseArgs, pct, round, workspaceDir } from './lib/common.mjs'

const DAYS_PER_MONTH = 30

export function buildModel(config) {
  const { goal, funnel_assumptions: rates } = config
  const refund = goal.refund_rate ?? 0
  const margin = goal.gross_margin ?? 1
  const customersAtTarget = Math.ceil(goal.target_mrr / goal.price)

  let netSalesPerMonth
  let sales
  if (goal.billing === 'one_time') {
    // Nothing recurs: the whole target has to be re-sold every month.
    netSalesPerMonth = customersAtTarget
    sales = {
      basis: 'One-time purchases do not recur, so the full target is new sales every month.',
      net_sales_per_month: netSalesPerMonth,
      ltv: round(goal.price * (1 - refund) * margin),
    }
  } else {
    const churn = goal.monthly_churn
    const rampMonths = goal.ramp_months ?? 12
    const maintain = Math.ceil(customersAtTarget * churn)
    // Active subscribers after M months of n net sales/month: n * (1 - (1-c)^M) / c
    const ramp = Math.ceil((customersAtTarget * churn) / (1 - (1 - churn) ** rampMonths))
    netSalesPerMonth = ramp
    sales = {
      basis: `Subscribers accumulate; ${pct(churn)} monthly churn must be replaced.`,
      active_subscribers_at_target: customersAtTarget,
      ramp_months: rampMonths,
      net_sales_per_month: ramp,
      net_sales_per_month_to_hold_target: maintain,
      ltv: round((goal.price * margin) / churn),
    }
  }

  const grossSales = Math.ceil(netSalesPerMonth / (1 - refund))
  const qualified = Math.ceil(grossSales / rates.qualified_to_sale)
  const leads = Math.ceil(qualified / rates.lead_to_qualified)
  const visitors = Math.ceil(leads / rates.visitor_to_lead)
  const monthly = { visitors, leads, qualified, sales: grossSales, net_sales: netSalesPerMonth }
  const daily = Object.fromEntries(
    Object.entries(monthly).map(([k, v]) => [k, Math.ceil(v / DAYS_PER_MONTH)]),
  )

  // Ceiling keeps LTV:CAC at 3:1 unless the config sets its own ratio.
  const ltvToCac = goal.ltv_to_cac_ratio ?? 3
  const cacCeiling = round(sales.ltv / ltvToCac)
  const economics = {
    ltv: sales.ltv,
    ltv_to_cac_ratio: ltvToCac,
    cac_ceiling: cacCeiling,
    max_cost_per_lead: round(cacCeiling * rates.lead_to_qualified * rates.qualified_to_sale),
    max_acquisition_spend_per_month: round(cacCeiling * grossSales),
  }

  return {
    goal: {
      target_mrr: goal.target_mrr,
      price: goal.price,
      billing: goal.billing,
      refund_rate: refund,
    },
    sales,
    assumptions: {
      ...rates,
      lead_to_sale: round(rates.lead_to_qualified * rates.qualified_to_sale, 4),
    },
    required: { monthly, daily },
    economics,
  }
}

export function renderMarkdown(model) {
  const { goal, sales, required, economics, assumptions } = model
  const n = (v) => v.toLocaleString('en-US')
  const row = (label, key) => `| ${label} | ${n(required.monthly[key])} | ${n(required.daily[key])} |`
  const lines = [
    `# Revenue model: ${money(goal.target_mrr)}/month at ${money(goal.price)} (${goal.billing})`,
    '',
    sales.basis,
    '',
    '| Stage | Per month | Per day |',
    '|---|---:|---:|',
    row('Visitors', 'visitors'),
    row('Leads', 'leads'),
    row('Qualified conversations', 'qualified'),
    row('Gross sales', 'sales'),
    row('Net sales (after refunds)', 'net_sales'),
    '',
    `Assumed rates: visitor→lead ${pct(assumptions.visitor_to_lead)}, lead→qualified ${pct(assumptions.lead_to_qualified)}, qualified→sale ${pct(assumptions.qualified_to_sale)}, refunds ${pct(goal.refund_rate)}.`,
    'These are planning assumptions from config.json, not measurements. Replace them with real rates as data arrives.',
    '',
    `- LTV per customer: ${money(economics.ltv)}`,
    `- CAC ceiling (${economics.ltv_to_cac_ratio}:1 LTV:CAC): ${money(economics.cac_ceiling)}`,
    `- Max cost per lead: $${economics.max_cost_per_lead}`,
    `- Max acquisition spend per month at that ceiling: ${money(economics.max_acquisition_spend_per_month)}`,
  ]
  if (goal.billing === 'subscription') {
    lines.push(
      `- Ramp: ${n(sales.net_sales_per_month)} net sales/month reaches ${n(sales.active_subscribers_at_target)} subscribers in ${sales.ramp_months} months; holding it then needs ${n(sales.net_sales_per_month_to_hold_target)}/month.`,
    )
  }
  return lines.join('\n')
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { flags } = parseArgs(process.argv.slice(2))
  const config = loadConfig(workspaceDir(flags))
  if (flags.billing) {
    if (!['one_time', 'subscription'].includes(flags.billing)) {
      fail('--billing must be one_time or subscription')
    }
    config.goal.billing = flags.billing
  }
  const model = buildModel(config)
  console.log(flags.md ? renderMarkdown(model) : JSON.stringify(model, null, 2))
}
