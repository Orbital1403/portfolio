import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import sharp from 'sharp'
import { annotateMedia, writeMediaPages } from '../scripts/media-links.mjs'

const previewMetadata = /property="og:image" content="https:\/\/gordangrgic\.com\/(share\/previews\/[a-f0-9]+\.jpg)"/
const origin = 'https://gordangrgic.com'
const decode = value => value.replaceAll('&amp;', '&')
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
const site = (title, media) => `<title>${title}</title><main>${media}</main>`

test('media IDs survive the language switch and distinguish separate gallery groups', () => {
  const english = site('Hi-Fi', '<img data-index="0" data-group="hardware" src="/images/cables.webp?v=10" alt="Cables"><img data-index="0" data-group="setup" src="/images/cables.webp" alt="Cables in use"><img src="/images/microphone.webp" alt="Microphone" /><img data-nozoom src="/images/icon.svg" alt="Logo">')
  const croatian = english.replace('Cables in use', 'Kabeli u uporabi').replace('Cables', 'Kabeli').replace('Microphone', 'Mikrofon')
  const result = annotateMedia('/hobbies/hifi/', english, croatian, { origin, decode })

  assert.deepEqual(result.entries.map(entry => entry.target), [
    '/hobbies/hifi/?media=photo-hardware-cables',
    '/hobbies/hifi/?media=photo-setup-cables',
    '/hobbies/hifi/?media=photo-microphone',
    '/hr/hobbies/hifi/?media=photo-hardware-cables',
    '/hr/hobbies/hifi/?media=photo-setup-cables',
    '/hr/hobbies/hifi/?media=photo-microphone',
  ])
  assert.ok(result.croatian.includes('data-share-url="https://gordangrgic.com/hr/share/hobbies/hifi/photo-setup-cables/"'))
  assert.ok(result.english.includes('data-media-id="photo-microphone" data-share-url="https://gordangrgic.com/share/hobbies/hifi/photo-microphone/" data-share-standalone />'))
  assert.ok(result.english.includes('<img data-nozoom src="/images/icon.svg" alt="Logo">'))
  assert.deepEqual(annotateMedia('/hobbies/', english, croatian, { origin, decode }).entries, [])
})

test('each localized video link points to its article and serves the poster as static metadata', async () => {
  const root = await mkdtemp(join(tmpdir(), 'portfolio-media-'))
  try {
    const images = join(root, 'images')
    await mkdir(images)
    await sharp({
      create: { width: 30, height: 50, channels: 3, background: '#24313b' },
    }).jpeg().toFile(join(images, 'recording.jpg'))

    const english = site('Hi-Fi', '<video data-share-key="listening-2" poster="/images/recording.jpg" aria-label="Listening &amp; music"><source src="/videos/listening-en.mp4" data-hr-src="/videos/listening-hr.mp4"></video>')
    const croatian = english.replace('Listening &amp; music', 'Slušanje &amp; glazba').replace('src="/videos/listening-en.mp4"', 'src="/videos/listening-hr.mp4"')
    const { entries } = annotateMedia('/hobbies/hifi/', english, croatian, { origin, decode })
    assert.equal(entries.length, 2)
    await writeMediaPages(root, entries, escape)

    const html = await readFile(join(root, 'hr/share/hobbies/hifi/video-listening-2/index.html'), 'utf8')
    assert.ok(html.includes('property="og:title" content="Slušanje &amp; glazba"'))
    assert.ok(html.includes('id="open-media" href="/hr/hobbies/hifi/?media=video-listening-2"'))
    assert.ok(html.includes('location.replace'))
    const preview = html.match(previewMetadata)?.[1]
    assert.ok(preview)
    const image = await sharp(join(root, preview)).metadata()
    assert.deepEqual([image.format, image.width, image.height], ['jpeg', 1200, 630])
  }
  finally {
    await rm(root, { recursive: true, force: true })
  }
})
