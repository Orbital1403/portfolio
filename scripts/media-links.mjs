import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { basename, dirname, join } from 'node:path'
import sharp from 'sharp'

const articles = /^\/(?:projects|hobbies)\/[^/]+\/$/
const main = /<main\b[^>]*>[\s\S]*?<\/main>/i
const mediaTags = /<video\b(?:[^"'<>]|"[^"]*"|'[^']*')*>[\s\S]*?<\/video>|<img\b(?:[^"'<>]|"[^"]*"|'[^']*')*>/gi
const startTag = /^<(?:[^"'<>]|"[^"]*"|'[^']*')*>/
const attributes = /(?:^|\s)([\w:-]+)(?:=(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g
const sourceTag = /<source\b(?:[^"'<>]|"[^"]*"|'[^']*')*>/i
const titleTag = /<title>([^<]+)<\/title>/i
const slashEnd = /\s*\/?>$/
const extension = /\.[^.]+$/
const languageSuffix = /-(?:en|hr)$/
const slugSeparators = /[^a-z0-9]+/g
const slugEdges = /^-|-$/g

function readAttributes(tag, decode) {
  return new Map(Array.from(tag.matchAll(attributes), ([, name, double, single, bare]) =>
    [name, decode(double ?? single ?? bare ?? '')]))
}

function assetUrl(src, origin) {
  if (!src?.startsWith('/') || src.startsWith('//'))
    return null
  const url = new URL(src, origin)
  if (url.origin !== origin)
    return null
  return url
}

function slug(value) {
  return value.toLowerCase().replace(slugSeparators, '-').replace(slugEdges, '')
}

export function annotateMedia(path, english, croatian, { origin, decode }) {
  const entries = []
  if (!articles.test(path))
    return { english, croatian, entries }

  const defaults = []
  const ids = new Set()
  function annotate(html, language) {
    const prefix = language === 'hr' ? '/hr' : ''
    const article = prefix + path
    const description = decode(html.match(titleTag)?.[1] ?? 'Gordan Grgić')
    let index = 0
    const markup = html.replace(main, block => block.replace(mediaTags, (tag) => {
      const opening = tag.match(startTag)?.[0] ?? ''
      const props = readAttributes(opening, decode)
      const video = tag.startsWith('<video')
      if (props.has('data-nozoom') || props.get('role') === 'presentation')
        return tag
      const name = video ? props.get('aria-label') : props.get('alt') || props.get('data-title')
      const videoSource = video ? readAttributes(tag.match(sourceTag)?.[0] ?? '', decode) : undefined
      const source = video ? videoSource?.get('src') || props.get('src') : props.get('data-src') || props.get('src')
      const asset = assetUrl(source, origin)
      const image = video ? assetUrl(props.get('poster'), origin) : asset
      if (!name || !asset || !image)
        return tag

      const kind = video ? 'video' : 'photo'
      if (language === 'en') {
        const file = basename(asset.pathname).replace(extension, '').replace(languageSuffix, '')
        const key = props.get('data-share-key') || [props.get('data-group'), file].filter(Boolean).join('-')
        const id = slug(`${kind}-${key}`)
        if (ids.has(id))
          throw new Error(`Duplicate media ID ${id} in ${path}`)
        ids.add(id)
        defaults.push({ id, kind, localizedSource: props.get('data-hr-src') || videoSource?.get('data-hr-src') || source })
      }
      const original = defaults[index++]
      if (!original || original.kind !== kind || (language === 'hr' && original.localizedSource !== source)) {
        throw new Error(`Media order or source differs at ${article} (${name})`)
      }

      const link = `${prefix}/share${path}${original.id}/`
      const target = `${article}?media=${original.id}`
      entries.push({ link, target, language, name, description: props.get('data-title') || description, image, origin })

      const standalone = !video && !props.has('data-index') && props.get('data-group') !== 'cover'
      const shareAttributes = ` data-media-id="${original.id}" data-share-url="${origin + link}"${standalone ? ' data-share-standalone' : ''}`
      return opening.replace(slashEnd, end => shareAttributes + end) + tag.slice(opening.length)
    }))
    if (index !== defaults.length)
      throw new Error(`Media count differs at ${article}`)
    return markup
  }

  return { english: annotate(english, 'en'), croatian: annotate(croatian, 'hr'), entries }
}

export async function writeMediaPages(root, entries, escape) {
  if (!entries.length)
    return
  const previewPath = '/share/previews/'
  await mkdir(join(root, previewPath.slice(1)), { recursive: true })
  const previews = new Map()
  const generated = new Set()
  for (const entry of entries) {
    const pathname = entry.image.pathname
    if (!previews.has(pathname)) {
      const file = await readFile(join(root, decodeURIComponent(pathname).slice(1)))
      const hash = createHash('sha256').update(file).digest('hex').slice(0, 20)
      const preview = `${previewPath}${hash}.jpg`
      if (!generated.has(preview)) {
        await sharp(file).rotate().resize(1200, 630, {
          fit: 'contain',
          background: '#24313b',
        }).flatten({ background: '#24313b' }).jpeg({ quality: 82 }).toFile(join(root, preview.slice(1)))
      }
      generated.add(preview)
      previews.set(pathname, preview)
    }
    const title = escape(entry.name)
    const poster = entry.origin + previews.get(pathname)
    const href = escape(entry.target)
    const label = entry.language === 'hr' ? 'Otvorite u portfoliju' : 'Open in portfolio'
    const output = join(root, entry.link.slice(1), 'index.html')
    await mkdir(dirname(output), { recursive: true })
    // A static page exposes its preview before browser JavaScript opens the original article.
    await writeFile(output, `<!doctype html>
<html lang="${entry.language}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, follow">
<title>${title} · Gordan Grgić</title>
<meta property="og:type" content="website">
<meta property="og:locale" content="${entry.language === 'hr' ? 'hr_HR' : 'en_US'}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${escape(entry.description)}">
<meta property="og:url" content="${entry.origin + entry.link}">
<meta property="og:image" content="${poster}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${title}">
<meta name="twitter:card" content="summary_large_image">
</head>
<body><main><h1>${title}</h1><p><a id="open-media" href="${href}">${label}</a></p></main>
<script>location.replace(document.getElementById('open-media').href)</script>
</body>
</html>
`)
  }
}
