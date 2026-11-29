import type { APIRoute, GetStaticPaths } from 'astro'
import { renderProbeMap } from '~/lib/probe-map'

export const getStaticPaths: GetStaticPaths = () =>
  ['en', 'hr'].map(language => ({ params: { language } }))

export const GET: APIRoute = async ({ params }) =>
  new Response(new Uint8Array(await renderProbeMap(params.language!)), { headers: { 'Content-Type': 'image/webp' } })
