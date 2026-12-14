import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

// public/demos/my-garden is the hosted build of Orbital1403/grgagrow, copied in by
// `npm run package:release` there. demo-source.json records the source commit and
// the hash of every file of that build, so a hand edit or a partial copy fails here.
// Older hashed files in assets/ stay for already-open tabs and are not in the record.
const root = fileURLToPath(new URL('../public/demos/my-garden/', import.meta.url))
const manifest = JSON.parse(readFileSync(join(root, 'demo-source.json'), 'utf8'))
const read = file => readFileSync(join(root, file))
const sha256 = file => createHash('sha256').update(read(file)).digest('hex')
function files(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry =>
    entry.isDirectory() ? files(join(dir, entry.name)) : [relative(root, join(dir, entry.name)).split('\\').join('/')])
}

test('app comes from a clean, recorded grgaGrow commit', () => {
  assert.equal(manifest.source, 'Orbital1403/grgagrow')
  assert.match(manifest.source_commit, /^[0-9a-f]{40}$/)
  assert.equal(manifest.source_dirty, false, 'package a committed grgaGrow version')
  assert.equal(manifest.generator, 'scripts/package-release.mjs')
})

test('every recorded file is exactly the built one', () => {
  for (const [file, digest] of Object.entries(manifest.files)) assert.equal(sha256(file), digest, file)
})

test('outside assets/ there is nothing but the recorded build', () => {
  const extra = files(root).filter(file => !file.startsWith('assets/') && file !== 'demo-source.json' && !(file in manifest.files))
  assert.deepEqual(extra, [])
})

test('the current app loads only recorded files', () => {
  const names = new Set(readdirSync(join(root, 'assets')))
  const seen = new Set()
  const queue = [read('index.html').toString(), read('manifest.webmanifest').toString()]
  while (queue.length) {
    for (const [name] of queue.pop().matchAll(/[\w.-]+\.[a-z0-9]+/gi)) {
      if (!names.has(name) || seen.has(name))
        continue
      seen.add(name)
      assert.ok(`assets/${name}` in manifest.files, `index.html loads assets/${name}, which is not in demo-source.json`)
      if (/\.(?:js|css)$/.test(name))
        queue.push(read(`assets/${name}`).toString())
    }
  }
  assert.ok(seen.size > 0)
})

test('the build carries the public cloud config (portfolio #75)', () => {
  const origin = manifest.public_config.supabase_origin
  assert.match(origin, /^https:\/\/[a-z0-9]+\.supabase\.co$/)
  const js = Object.keys(manifest.files).filter(file => /^assets\/.+\.js$/.test(file))
  assert.ok(js.some(file => read(file).toString().includes(origin)), `no current chunk contains ${origin}`)
})
