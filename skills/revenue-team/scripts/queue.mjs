#!/usr/bin/env node
// Approval queue. Anything that reaches a real person or spends money waits in
// queue/pending until the channel's autonomy mode in config.json lets it through.
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { fail, loadConfig, parseArgs, workspaceDir } from './lib/common.mjs'

export const STATES = ['pending', 'approved', 'rejected', 'done']
export const MODES = ['draft', 'batch', 'auto']
const ID_RE = /^[a-z0-9][a-z0-9-]{2,80}$/
const TRANSITIONS = { pending: ['approved', 'rejected'], approved: ['done', 'rejected'] }

export function parseItem(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!match) return { meta: {}, body: text }
  const meta = {}
  for (const line of match[1].split('\n')) {
    const i = line.indexOf(':')
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim()
  }
  return { meta, body: match[2] }
}

export function formatItem(meta, body) {
  const head = Object.entries(meta)
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n')
  return `---\n${head}\n---\n${body}`
}

export function channelPolicy(config, channel) {
  const autonomy = config.autonomy || {}
  const policy = (autonomy.channels || {})[channel] || {}
  const mode = [policy.mode, autonomy.default].find((m) => MODES.includes(m)) || 'draft'
  return { ...policy, mode }
}

function stateDir(dir, state) {
  const full = path.join(dir, 'queue', state)
  mkdirSync(full, { recursive: true })
  return full
}

function readItem(file) {
  return parseItem(readFileSync(file, 'utf8'))
}

export function list(dir, state) {
  const folder = stateDir(dir, state)
  return readdirSync(folder)
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map((f) => ({ ...readItem(path.join(folder, f)).meta, id: f.slice(0, -3), state }))
}

export function find(dir, id) {
  if (!ID_RE.test(id || '')) fail('Item id must be lowercase letters, digits and hyphens')
  for (const state of STATES) {
    const file = path.join(stateDir(dir, state), `${id}.md`)
    if (existsSync(file)) return { state, file }
  }
  return fail(`No queue item with id "${id}"`)
}

export function move(dir, id, to, extra = {}) {
  const { state, file } = find(dir, id)
  if (!(TRANSITIONS[state] || []).includes(to)) fail(`Cannot move "${id}" from ${state} to ${to}`)
  const { meta, body } = readItem(file)
  writeFileSync(file, formatItem({ ...meta, ...extra }, body))
  renameSync(file, path.join(stateDir(dir, to), `${id}.md`))
  return { id, from: state, to, ...extra }
}

// May an agent approve this item itself? Only in `auto` mode, only with a
// compliance pass on record, and only while the channel's daily cap has room.
export function autoApprovalCheck(config, dir, id, today) {
  const { state, file } = find(dir, id)
  if (state !== 'pending') return { ok: false, reason: `item is ${state}, not pending` }
  const { meta } = readItem(file)
  const policy = channelPolicy(config, meta.channel)
  if (policy.mode !== 'auto') {
    return { ok: false, reason: `channel "${meta.channel}" is in ${policy.mode} mode` }
  }
  if (meta.compliance !== 'pass') return { ok: false, reason: 'no compliance pass recorded' }
  if (typeof policy.daily_cap === 'number') {
    const used = [...list(dir, 'approved'), ...list(dir, 'done')].filter(
      (i) => i.channel === meta.channel && i.approved_on === today,
    ).length
    if (used >= policy.daily_cap) {
      return { ok: false, reason: `daily cap of ${policy.daily_cap} reached for ${meta.channel}` }
    }
  }
  return { ok: true, policy }
}

const oneLine = (value) => String(value).replace(/\s+/g, ' ').trim()

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { positional, flags } = parseArgs(process.argv.slice(2))
  const dir = workspaceDir(flags)
  const config = loadConfig(dir)
  const [command, id] = positional
  const today = typeof flags.date === 'string' ? flags.date : new Date().toISOString().slice(0, 10)
  const out = (value) => console.log(JSON.stringify(value, null, 2))

  if (command === 'list') {
    const states = typeof flags.state === 'string' ? [flags.state] : ['pending', 'approved']
    if (states.some((s) => !STATES.includes(s))) fail(`--state must be one of ${STATES.join(', ')}`)
    out(states.flatMap((s) => list(dir, s)))
  } else if (command === 'policy') {
    if (!id) fail('Usage: queue.mjs policy <channel>')
    out(channelPolicy(config, id))
  } else if (command === 'review') {
    // Recorded by the compliance-reviewer.
    if (!['pass', 'fail'].includes(flags.verdict)) fail('--verdict must be pass or fail')
    const { state, file } = find(dir, id)
    if (state !== 'pending') fail(`"${id}" is ${state}; only pending items are reviewed`)
    const { meta, body } = readItem(file)
    meta.compliance = flags.verdict
    if (typeof flags.note === 'string') meta.compliance_note = oneLine(flags.note)
    writeFileSync(file, formatItem(meta, body))
    out({ id, compliance: flags.verdict })
  } else if (command === 'approve') {
    const by = typeof flags.by === 'string' ? flags.by : 'human'
    if (by !== 'human') {
      const check = autoApprovalCheck(config, dir, id, today)
      if (!check.ok) fail(`Not auto-approvable: ${check.reason}. Leave it pending for a human.`)
    }
    out(move(dir, id, 'approved', { approved_by: by, approved_on: today }))
  } else if (command === 'reject') {
    const reason = typeof flags.reason === 'string' ? oneLine(flags.reason) : 'unspecified'
    out(move(dir, id, 'rejected', { rejected_reason: reason }))
  } else if (command === 'done') {
    out(move(dir, id, 'done', { done_on: today }))
  } else {
    fail(
      'Usage: queue.mjs list [--state S] | policy <channel>\n' +
        '       queue.mjs review <id> --verdict pass|fail [--note TEXT]\n' +
        '       queue.mjs approve <id> [--by agent] | reject <id> --reason TEXT | done <id>',
    )
  }
}
