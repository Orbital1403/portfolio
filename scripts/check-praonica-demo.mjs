import { execFileSync } from 'node:child_process'
// Compares the portfolio's Praonica demo with a local Praonica checkout.
// Usage: npm run check:praonica-demo -- ../praonica
import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

const praonica = resolve(process.argv[2] || '../praonica')
const demo = fileURLToPath(new URL('../public/demos/praonica/', import.meta.url))
const manifest = JSON.parse(readFileSync(join(demo, 'demo-source.json'), 'utf8'))
const sha256 = path => createHash('sha256').update(readFileSync(path)).digest('hex')
const problems = []
if (!existsSync(join(praonica, manifest.protocol.file))) {
  console.error(`✗ ${praonica} is not a Praonica checkout (no ${manifest.protocol.file}).`)
  process.exit(1)
}

const shared = sha256(join(praonica, manifest.protocol.file))
if (sha256(join(praonica, 'praonica/web/reservation-core.js')) !== shared)
  problems.push('praonica/web/reservation-core.js differs from the shared protocol in the Praonica checkout')
if (shared !== manifest.protocol.sha256)
  problems.push(`${manifest.protocol.file} in ${praonica} differs from the protocol the demo was exported with`)
if (sha256(join(demo, 'reservation-core.js')) !== shared)
  problems.push('public/demos/praonica/reservation-core.js differs from the Praonica shared protocol')

let head = null
try {
  head = execFileSync('git', ['-C', praonica, 'rev-parse', 'HEAD'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
}
catch {
  problems.push(`${praonica} is not a Praonica Git checkout`)
}
if (head && head !== manifest.source_commit)
  console.log(`Note: demo was exported from ${manifest.source_commit.slice(0, 7)}, Praonica checkout is at ${head.slice(0, 7)}.`)

if (problems.length) {
  for (const problem of problems) console.error(`✗ ${problem}`)
  console.error(`Re-export: python3 ${join(praonica, 'export_praonica_demo.py')} public/demos/praonica`)
  process.exit(1)
}
console.log('✓ Praonica demo uses the same shared booking protocol as the app.')
