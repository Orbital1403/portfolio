import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { localizeBuild } from '../scripts/localize.mjs'

test('all five public garden links follow the portfolio language', async () => {
  const root = await mkdtemp(join(tmpdir(), 'grgagrow-portfolio-languages-'))
  try {
    await mkdir(join(root, 'scripts'))
    await writeFile(join(root, 'scripts/gallery.js'), '')
    const pages = [
      ['index.astro', 'index.html', 1],
      ['projects.astro', 'projects/index.html', 1],
      ['projects/grgagrow.astro', 'projects/grgagrow/index.html', 3],
    ]
    const target = '/demos/my-garden/?public=grgagrow'
    for (const [source, page, count] of pages) {
      const template = await readFile(new URL(`../src/pages/${source}`, import.meta.url), 'utf8')
      const links = [...template.matchAll(/<a\b[^>]+href="\/demos\/my-garden\/\?public=grgagrow"[^>]*>/g)]
      assert.equal(links.length, count, source)
      const html = `<html lang="en"><head></head><body>${links.map(([tag]) => `${tag}</a>`).join('')}</body></html>`
      await mkdir(dirname(join(root, page)), { recursive: true })
      await writeFile(join(root, page), html)
    }
    await localizeBuild(root)
    for (const [, page, count] of pages) {
      const en = await readFile(join(root, page), 'utf8')
      const hr = await readFile(join(root, 'hr', page), 'utf8')
      const gardenLinks = html => Array.from(html.matchAll(/href="([^"]*\?public=grgagrow[^"]*)"/g), m => m[1].replaceAll('&amp;', '&'))
      assert.deepEqual(gardenLinks(en), Array.from({ length: count }).fill(target))
      assert.deepEqual(gardenLinks(hr), Array.from({ length: count }).fill(`${target}&lang=hr`))
    }
  }
  finally { await rm(root, { recursive: true, force: true }) }
})
