import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { localizeBuild } from '../scripts/localize.mjs'

const enTitlePattern = /<h1>Our laundry<\/h1>/
const hrTitlePattern = /<h1>Naša praonica<\/h1>/
const enFramePattern = /<iframe src="\/demos\/praonica\/"/
const enLinkPattern = /class="open-demo" href="\/demos\/praonica\/"/
const hrFramePattern = /<iframe src="\/demos\/praonica\/hr\/"/
const hrLinkPattern = /class="open-demo" href="\/demos\/praonica\/hr\/"/
const gardenFramePattern = /<iframe src="\/demos\/my-garden\/"/

test('project iframe and standalone demo link follow EN/HR without changing other demos', async () => {
  const root = await mkdtemp(join(tmpdir(), 'praonica-language-'))
  try {
    await mkdir(join(root, 'scripts'))
    await writeFile(join(root, 'scripts/gallery.js'), '')
    await writeFile(join(root, 'index.html'), '<html lang="en"><head><title>Our laundry</title></head><body><h1>Our laundry</h1><div class="site-tools"></div><iframe src="/demos/praonica/" title="Simulated mobile laundry prototype"></iframe><a class="open-demo" href="/demos/praonica/">Open the demo ↗</a><iframe src="/demos/my-garden/"></iframe></body></html>')
    await localizeBuild(root)
    const en = await readFile(join(root, 'index.html'), 'utf8')
    const hr = await readFile(join(root, 'hr/index.html'), 'utf8')
    assert.match(en, enTitlePattern)
    assert.match(hr, hrTitlePattern)
    assert.match(en, enFramePattern)
    assert.match(en, enLinkPattern)
    assert.match(hr, hrFramePattern)
    assert.match(hr, hrLinkPattern)
    assert.match(hr, gardenFramePattern)
  }
  finally {
    await rm(root, { recursive: true, force: true })
  }
})
