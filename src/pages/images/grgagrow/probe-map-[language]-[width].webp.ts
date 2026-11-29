import type { APIRoute, GetStaticPaths } from 'astro'
import { probeMapWidths, renderProbeMap } from '~/lib/probe-map'

export const getStaticPaths: GetStaticPaths = () =>
  ['en', 'hr'].flatMap(language => probeMapWidths.map(width => ({ params: { language, width: String(width) } })))

export const GET: APIRoute = async ({ params }) =>
  new Response(new Uint8Array(await renderProbeMap(params.language!, Number(params.width))), { headers: { 'Content-Type': 'image/webp' } })
