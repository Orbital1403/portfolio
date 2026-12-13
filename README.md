# Gordan Grgić - personal portfolio

Bilingual (English/Croatian) portfolio of Gordan Grgić, published at https://gordangrgic.com/. It presents his experience in systems testing and integration and three hardware/software projects: MILA\* (a Raspberry Pi audio streamer, Pi 1.0), grgaGrow (soil monitoring with RS485 probes and an ESP32, with a public Live view) and Our laundry (washer and dryer status for a shared laundry room), plus hands-on projects and this website itself. The design keeps the Typography theme's technical-paper background and display font.

Croatian pages are generated from the English build with `scripts/hr.json`; the build fails if any text has no Croatian translation. See LICENSE for what the MIT License covers.

## Development

Use Node.js 22.23.3 (see `.node-version`) or a newer compatible version and npm. Run `npm ci`, then `npm run dev`.
`npm run lint` checks source files, including gallery code in `public/`.
`npm run typecheck` synchronises Astro types and checks TypeScript.
Installation registers the pre-commit hook; it only formats supported source files.

Page transitions use Astro’s built-in client router.

## Production hosting: Cloudflare only

The only public hosting destination is https://gordangrgic.com/ and its www
variant, served by the existing Cloudflare Pages project `portfolio`. GitHub
Pages is retired. Keep the build command `node scripts/prepare-cloudflare.mjs`
and output directory `cloudflare-dist`; `npm run build:cloudflare` performs the
same local build, including TypeScript/Astro checks and gallery content hashes.
Canonical/share URLs, sitemaps and robots.txt use the main domain.

Keep this repository and `public/` assets in Git: Cloudflare builds from the main
branch. The former generated `docs/` Pages copy and its build command have been
removed; they are no longer maintained or needed by the production build.
Old publications remain in Git history. This cleanup does not remove source,
public application assets or the separate grgaGrow project's documentation.

Publication acceptance checks the exact commit's **Cloudflare Pages** result
and the main domain. Do not wait for GitHub Pages or verify the former
`orbital1403.github.io` address as a second public target.

## Photographs and share images

After adding photographs under `public/images/hobbies/`, run `npm run optimize:images`. It removes camera metadata (including GPS location), limits photographs to 1600 px and writes the 800 px `-800` copies used by cards and photo grids.

Link previews use the 1200×630 images in `public/og/`: `default.jpg` for most pages and one per hobby page.

`public/_redirects` sends the former blog, category and archive addresses to Skills or Contact on Cloudflare Pages.

## Contact form

The form keeps the recipient address outside the public website. Set PUBLIC_CONTACT_FORM_ENDPOINT to the form-ID endpoint from a verified Formspree account before building. The approved Formspree form-ID endpoint is configured in the contact page; the environment variable can override it. No API key or email password belongs in this repository.

## Theme credit

Based on https://github.com/moeyua/astro-theme-typography. Original licence retained.

## My Garden application

`public/demos/my-garden/` contains the grgaGrow static application built from the separate Vrt project using `npm run build:hosted`. Its production address is `https://gordangrgic.com/demos/my-garden/`. Keep this package in Git for the Cloudflare build. Follow the Vrt project’s `docs/releasing.md` and run its `npm run verify:release -- /path/to/portfolio/public/demos/my-garden` against the prepared package and main domain. Copy only the build output when updating; never copy local environment files, sessions or server/device secrets. The browser bundle intentionally contains the Supabase project URL and publishable key; authenticated data access remains subject to RLS.

The simulated Demo mode was removed from grgaGrow on 22 November 2026; old `?mode=demo` links open the public garden. The owner app (`?mode=live`) supports email/password login, assigned sensor records and Open-Meteo weather with city search and opt-in browser geolocation. History includes up to 30 days, metric/sensor filters, statistics and a quality-labelled measurement log. Alerts include an owner-scoped cloud event log and opt-in device push, backed by a five-minute Supabase worker. The service worker is push-only and caches no private data. Physical sensor ingestion runs from both lawn probes since 24 November 2026; probe calibration and automatic irrigation remain open (status checked 12 December 2026 against the grgaGrow repository's `docs/current-status.md`). City preferences currently stay in the user's browser.

Garden profiles and zones (v0.5) are stored in the existing Supabase project. Users can edit name/soil/plants/area/notes, explicitly save weather location across devices, create zones and assign sensor names/depths/current positions. Protected version checks reject stale edits. The direct signed-in entry is `/demos/my-garden/?view=garden`. No historical zone snapshots or new hardware readings are inferred.

### Public Live projection (v0.13)

The project page is `/projects/grgagrow/`. The former `/projects/smart-lawn/` address redirects to it on the main domain, preserving existing section links. Media stays at its existing paths so previously shared image URLs continue to work.

The grgaGrow project links to `/demos/my-garden/?public=grgagrow` (anonymous read-only selected readings, seven-day history, regional forecast and provisional sun/shade model). Owners use `?mode=live` then Garden → Portfolio Live to manage publication. Exact coordinates and private controls stay outside the public feed. Both probes have been in the lawn since 24 November 2026, so Live shows real, uncalibrated readings and no example readings are presented as Live (checked 12 December 2026).

Public Live starts with Visual sensor cards showing the grass-and-roots illustration. The Visual / Compact switch changes presentation only; missing, stale and unverified readings keep their existing data-quality treatment. The illustration does not represent measured root growth or inferred soil conditions.
