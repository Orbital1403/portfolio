function createMenu(host: HTMLElement) {
  const template = document.querySelector<HTMLTemplateElement>('#media-share-template')
  const original = template?.content.querySelector<HTMLDetailsElement>('details')
  if (!original)
    return

  const menu = original.cloneNode(true) as HTMLDetailsElement
  const trigger = menu.querySelector('summary')!
  const copy = menu.querySelector<HTMLButtonElement>('[data-share-copy]')!
  const more = menu.querySelector<HTMLButtonElement>('[data-share-more]')!
  const submenu = menu.querySelector<HTMLElement>('[data-share-submenu]')!
  const email = menu.querySelector<HTMLAnchorElement>('[data-share-email]')!
  const system = menu.querySelector<HTMLButtonElement>('[data-share-system]')!
  const manual = menu.querySelector<HTMLInputElement>('[data-share-manual]')!
  const status = menu.querySelector<HTMLElement>('[role="status"]')!
  const copiedMessage = status.textContent ?? ''
  let url = ''
  let title = ''

  function showLink() {
    manual.hidden = false
    manual.focus()
    manual.select()
  }

  function clearFeedback() {
    status.textContent = ''
    manual.hidden = true
  }

  function setMore(open: boolean) {
    submenu.hidden = !open
    more.setAttribute('aria-expanded', String(open))
  }

  more.addEventListener('click', () => {
    clearFeedback()
    setMore(submenu.hidden)
  })
  email.addEventListener('click', () => {
    menu.open = false
  })

  copy.addEventListener('click', async () => {
    setMore(false)
    const copiedUrl = url
    try {
      await navigator.clipboard.writeText(copiedUrl)
      if (menu.open && copiedUrl === url)
        status.textContent = copiedMessage
    }
    catch {
      if (menu.open && copiedUrl === url)
        showLink()
    }
  })

  system.hidden = typeof navigator.share !== 'function'
  system.addEventListener('click', async () => {
    setMore(false)
    const sharedUrl = url
    try {
      await navigator.share({ title, url: sharedUrl })
      if (sharedUrl === url)
        menu.open = false
    }
    catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError') && menu.open && sharedUrl === url)
        showLink()
    }
  })

  menu.addEventListener('toggle', () => {
    if (!menu.open) {
      clearFeedback()
      setMore(false)
    }
  })
  menu.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) {
      event.stopPropagation()
      event.preventDefault()
      // The first Escape closes the "More" list, the next one the whole menu.
      if (!submenu.hidden) {
        setMore(false)
        more.focus()
      }
      else {
        menu.open = false
        trigger.focus()
      }
    }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight')
      event.stopPropagation()
  })

  clearFeedback()
  host.append(menu)
  return (media: HTMLElement | null) => {
    menu.open = false
    clearFeedback()
    url = media?.dataset.shareUrl ?? ''
    title = media?.getAttribute('alt') || media?.getAttribute('aria-label') || document.title
    menu.hidden = !url
    manual.value = url
    if (url)
      email.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`
  }
}

const videoMenus = new WeakSet<HTMLVideoElement>()
const openedMedia = new WeakSet<HTMLElement>()
let setGalleryMedia: ReturnType<typeof createMenu>
document.addEventListener('portfolio:gallery-media', (event) => {
  const slot = document.querySelector<HTMLElement>('[data-gallery-share]')
  if (!slot)
    return
  setGalleryMedia ??= createMenu(slot)
  setGalleryMedia?.((event as CustomEvent<HTMLElement | null>).detail)
})

function openLinkedMedia() {
  const id = new URLSearchParams(location.search).get('media')
  if (!id)
    return
  const media = Array.from(document.querySelectorAll<HTMLElement>('main [data-media-id]'))
    .find(element => element.dataset.mediaId === id)
  if (!media || openedMedia.has(media))
    return
  // Wait for the deferred gallery script: some images already carry role="button" in the HTML,
  // so only the gallery's own flag shows that its click handler is listening.
  if (media instanceof HTMLImageElement && !(window as Window & { __portfolioGallery?: boolean }).__portfolioGallery)
    return

  openedMedia.add(media)
  let disclosure = media.parentElement?.closest('details')
  while (disclosure) {
    disclosure.open = true
    disclosure = disclosure.parentElement?.closest('details')
  }

  const stage = media.closest('.mila-video-stage') ?? media
  stage.scrollIntoView({ block: 'center', behavior: 'instant' })
  if (media instanceof HTMLImageElement)
    media.click()
  else media.focus({ preventScroll: true })
}

function initMediaShare() {
  document.querySelectorAll<HTMLVideoElement>('main video[data-share-url]').forEach((video) => {
    if (videoMenus.has(video))
      return
    const host = document.createElement('div')
    host.className = 'video-share'
    const setMedia = createMenu(host)
    if (!setMedia)
      return
    videoMenus.add(video)
    setMedia(video)
    const controls = video.closest('.mila-video-stage')?.querySelector('.mila-video-controls')
    if (controls)
      controls.append(host)
    else
      video.after(host)
  })
  openLinkedMedia()
}

document.addEventListener('click', (event) => {
  if (!(event.target instanceof Node))
    return
  document.querySelectorAll<HTMLDetailsElement>('.media-share[open]').forEach((menu) => {
    if (!menu.contains(event.target as Node))
      menu.open = false
  })
})
document.addEventListener('portfolio:gallery-ready', openLinkedMedia)
document.addEventListener('astro:page-load', initMediaShare)
if (document.readyState === 'loading')
  document.addEventListener('DOMContentLoaded', initMediaShare, { once: true })
else initMediaShare()
