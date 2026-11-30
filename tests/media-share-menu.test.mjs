import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const submenuPattern = /data-share-submenu[^>]*hidden>([\s\S]*?)<\/div>/
const whatsappPattern = /whatsapp/i
const whatsappLinkPattern = /wa\.me/
const emailPattern = /data-share-email/
const systemPattern = /data-share-system/
const copyPattern = /data-share-copy/
const morePattern = /aria-expanded="false"\s+data-share-more/
const nativeSharePattern = /navigator\.share\(/g
const systemClickPattern = /system\.addEventListener\('click'/

test('share menu shows Copy and More; email and the system sheet sit behind More', async () => {
  const template = await readFile(new URL('../src/components/MediaShare.astro', import.meta.url), 'utf8')
  const script = await readFile(new URL('../src/lib/media-share.ts', import.meta.url), 'utf8')
  assert.doesNotMatch(template, whatsappPattern)
  assert.doesNotMatch(script, whatsappLinkPattern)
  const submenu = template.match(submenuPattern)?.[1] ?? ''
  assert.match(submenu, emailPattern)
  assert.match(submenu, systemPattern)
  assert.match(template, copyPattern)
  assert.match(template, morePattern)
  // The native share sheet opens only from its own explicit option.
  assert.equal(script.match(nativeSharePattern)?.length, 1)
  assert.match(script, systemClickPattern)
})

const galleryFlagPattern = /__portfolioGallery/
const roleGuardPattern = /getAttribute\('role'\) !== 'button'/

test('a shared photo link waits for the gallery script before opening the photo', async () => {
  const script = await readFile(new URL('../src/lib/media-share.ts', import.meta.url), 'utf8')
  const gallery = await readFile(new URL('../public/scripts/gallery.js', import.meta.url), 'utf8')
  // Some images have role="button" in the HTML, so the role alone does not prove the gallery is listening.
  assert.doesNotMatch(script, roleGuardPattern)
  assert.match(script, galleryFlagPattern)
  assert.ok(gallery.indexOf('window.__portfolioGallery = true') < gallery.indexOf('document.addEventListener(\'click\''))
  assert.ok(gallery.indexOf('document.addEventListener(\'click\'') < gallery.lastIndexOf('prepare()'))
})
