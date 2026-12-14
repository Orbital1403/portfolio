import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { cpSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import process from 'node:process'

const galleryScriptPath = /\/scripts\/gallery\.js(?:\?[^"']*)?/g
const textFile = /\.(?:html|css|js|xml|txt)$/

/** Build the single Cloudflare publication directly from source. */
export function buildSite() {
  const output = 'cloudflare-dist'
  // Embedded demos must match their provenance records (demo-source.json). Cloudflare
  // builds main without waiting for GitHub Actions, so a package that does not match
  // (for example after two parallel merges) stops the publication here and the
  // previous deployment stays live.
  const demos = spawnSync(process.execPath, ['--test', 'tests/grgagrow-demo-source.test.mjs', 'tests/laundry-demo-source.test.mjs'], {
    stdio: 'inherit',
  })
  if (demos.status !== 0) {
    console.error('Embedded demo does not match its demo-source.json; re-package it from its source repository.')
    process.exit(demos.status ?? 1)
  }
  const result = spawnSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['run', 'build'], {
    stdio: 'inherit',
  })
  if (result.status !== 0)
    process.exit(result.status ?? 1)

  function walk(directory, transform) {
    for (const name of readdirSync(directory)) {
      const path = join(directory, name)
      if (statSync(path).isDirectory()) {
        walk(path, transform)
      }
      else if (textFile.test(name)) {
        writeFileSync(path, transform(readFileSync(path, 'utf8'), name))
      }
    }
  }

  const gallery = readFileSync('dist/scripts/gallery.js')
  const name = `gallery.${createHash('sha256').update(gallery).digest('hex').slice(0, 12)}.js`
  writeFileSync(join('dist/scripts', name), gallery)
  walk('dist', (content, filename) => filename.endsWith('.html')
    ? `${content.replace(galleryScriptPath, `/scripts/${name}`).trimEnd()}\n`
    : content)

  rmSync(output, { recursive: true, force: true })
  cpSync('dist', output, { recursive: true })
  console.log(`Cloudflare publication prepared in ${output}/`)
}
