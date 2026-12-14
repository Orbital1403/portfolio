// Compares the portfolio's grgaGrow app with a local grgaGrow checkout.
// Usage: npm run check:grgagrow-demo -- ../grgagrow
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

const grgagrow = resolve(process.argv[2] || '../grgagrow')
const app = fileURLToPath(new URL('../public/demos/my-garden/', import.meta.url))
const manifest = JSON.parse(readFileSync(join(app, 'demo-source.json'), 'utf8'))
const commit = manifest.source_commit
const short = commit.slice(0, 7)
// Files that change the hosted build.
const APP_PATHS = ['src', 'public', 'index.html', 'vite.config.ts', 'package.json', 'package-lock.json', 'tsconfig.json']

if (!existsSync(join(grgagrow, 'scripts/release-assets-report.mjs'))) {
  console.error(`✗ ${grgagrow} is not a grgaGrow checkout.`)
  process.exit(1)
}
const git = (...args) => execFileSync('git', ['-C', grgagrow, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
function ok(...args) {
  try {
    git(...args)
    return true
  }
  catch {
    return false
  }
}

if (!ok('cat-file', '-e', `${commit}^{commit}`)) {
  console.error(`✗ The app was packaged from ${short}, which this checkout does not have. Run git fetch (not shallow) and retry.`)
  process.exit(1)
}
const main = ok('rev-parse', '--verify', '-q', 'origin/main') ? 'origin/main' : 'HEAD'
if (!ok('merge-base', '--is-ancestor', commit, main)) {
  console.error(`✗ The app was packaged from ${short}, which is not on ${main} of grgaGrow.`)
  process.exit(1)
}
const changed = git('diff', '--name-only', commit, main, '--', ...APP_PATHS).split('\n').filter(Boolean)
if (changed.length) {
  console.log(`Note: ${changed.length} app file(s) changed on ${main} since the published build ${short}; an approved release is pending:`)
  for (const file of changed) console.log(`  ${file}`)
}
else {
  console.log(`✓ The grgaGrow app is the build of ${short}; ${main} has no app changes since (run git fetch in grgaGrow first for the latest main).`)
}
