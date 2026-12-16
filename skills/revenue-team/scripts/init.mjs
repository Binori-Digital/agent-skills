#!/usr/bin/env node
// Installs the team into a project: subagents and the /revenue-cycle command
// under .claude/, and a revenue/ workspace. Never overwrites workspace files.
import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from './lib/common.mjs'

const skillRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const WORK_DIRS = ['queue/pending', 'queue/approved', 'queue/rejected', 'queue/done', 'log', 'work']

export function init(projectDir) {
  const assets = path.join(skillRoot, 'assets')
  const result = { installed: [], kept: [] }
  const copyDir = (from, to, overwrite) => {
    mkdirSync(to, { recursive: true })
    for (const name of readdirSync(from)) {
      const target = path.join(to, name)
      if (!overwrite && existsSync(target)) {
        result.kept.push(path.relative(projectDir, target))
        continue
      }
      cpSync(path.join(from, name), target)
      result.installed.push(path.relative(projectDir, target))
    }
  }
  // Agent and command definitions track the skill; workspace files belong to the user.
  copyDir(path.join(assets, 'agents'), path.join(projectDir, '.claude', 'agents'), true)
  copyDir(path.join(assets, 'commands'), path.join(projectDir, '.claude', 'commands'), true)
  copyDir(path.join(assets, 'workspace'), path.join(projectDir, 'revenue'), false)
  for (const sub of WORK_DIRS) {
    const dir = path.join(projectDir, 'revenue', sub)
    mkdirSync(dir, { recursive: true })
    // Keeps the empty folders in git so scheduled sessions find them.
    const keep = path.join(dir, '.gitkeep')
    if (!existsSync(keep)) writeFileSync(keep, '')
  }
  return result
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { flags } = parseArgs(process.argv.slice(2))
  const projectDir = path.resolve(typeof flags.project === 'string' ? flags.project : process.cwd())
  console.log(JSON.stringify({ project: projectDir, ...init(projectDir) }, null, 2))
}
