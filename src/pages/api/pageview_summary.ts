import type { APIRoute } from 'astro'

import { integrationConfig } from '@/site-config'

export const prerender = false

export const GET: APIRoute = async () => {
  const response = await fetch(`${integrationConfig.waline.server}/api/pageview_summary`)
  if (!response.ok) throw new Error(`Pageview summary failed: ${response.status}`)

  return Response.json(await response.json(), {
    headers: { 'Cache-Control': 'public, max-age=0, s-maxage=300, stale-while-revalidate=3600' }
  })
}
