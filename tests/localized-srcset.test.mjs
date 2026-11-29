import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { localizeBuild } from '../scripts/localize.mjs'

const imageTag = /<img\s[^>]*id="lawn-map"[^>]*>/
const srcsetAttribute = /\ssrcset="([^"]+)"/
const croatianSetImage = /<img\s[^>]*data-hr-srcset="[^"]+"[^>]*>/
const whitespace = /\s+/g
const englishSmall = /probe-map-en-480\.webp/
const croatianSmall = /probe-map-hr-480\.webp/
const anyEnglish = /probe-map-en/
const anyCroatian = /probe-map-hr/
const croatianFull = /\ssrc="\/images\/grgagrow\/probe-map-hr\.webp/

test('responsive probe map uses the Croatian image set on Croatian pages', async () => {
  const template = await readFile(new URL('../src/pages/projects/grgagrow.astro', import.meta.url), 'utf8')
  const image = template.match(croatianSetImage)?.[0]
  assert.ok(image, 'the probe map declares a Croatian srcset')
  const root = await mkdtemp(join(tmpdir(), 'portfolio-srcset-'))
  try {
    await mkdir(join(root, 'scripts'))
    await writeFile(join(root, 'scripts/gallery.js'), '')
    await mkdir(join(root, 'projects/grgagrow'), { recursive: true })
    const tag = image.replace('<img', '<img id="lawn-map"').replace(whitespace, ' ')
    await writeFile(join(root, 'projects/grgagrow/index.html'), `<html lang="en"><head></head><body>${tag}</body></html>`)
    await localizeBuild(root)
    const english = (await readFile(join(root, 'projects/grgagrow/index.html'), 'utf8')).match(imageTag)[0]
    const croatian = (await readFile(join(root, 'hr/projects/grgagrow/index.html'), 'utf8')).match(imageTag)[0]
    const en = english.match(srcsetAttribute)[1]
    const hr = croatian.match(srcsetAttribute)[1]
    assert.match(en, englishSmall)
    assert.doesNotMatch(en, anyCroatian)
    assert.match(hr, croatianSmall)
    assert.doesNotMatch(hr, anyEnglish)
    assert.match(croatian, croatianFull)
  }
  finally {
    await rm(root, { recursive: true, force: true })
  }
})
