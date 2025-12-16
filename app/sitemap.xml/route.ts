import { NextRequest } from 'next/server'
import { readFile } from 'fs/promises'
import path from 'path'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://wildfoxy.vercel.app'

const baseRoutes = ['/', '/privacy', '/terms']

async function getAppRoutes() {
  try {
    const p = path.join(process.cwd(), 'data', 'apps-list.json')
    const raw = await readFile(p, 'utf-8')
    const apps = JSON.parse(raw) as string[]
    // Return Play Store URLs for each package id
    return apps.map((pkg) => `https://play.google.com/store/apps/details?id=${pkg}`)
  } catch (err) {
    return []
  }
}

async function generateSitemap() {
  const now = new Date().toISOString()
  const apps = await (async () => {
    try {
      const p = path.join(process.cwd(), 'data', 'apps-list.json')
      const raw = await readFile(p, 'utf-8')
      return JSON.parse(raw) as string[]
    } catch {
      return []
    }
  })()

  // Use internal app pages under /apps/<package> (required: sitemap host must match URLs)
  const appRoutes = apps.map((pkg) => `${SITE_URL}/apps/${pkg}`)
  const allUrls = [...baseRoutes.map((r) => `${SITE_URL}${r}`), ...appRoutes]

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allUrls
    .map(
      (loc) => `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${now}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>`
    )
    .join('\n')}\n</urlset>`
}

export async function GET(_request: NextRequest) {
  const sitemap = await generateSitemap()
  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=0, s-maxage=3600',
    },
  })
}
