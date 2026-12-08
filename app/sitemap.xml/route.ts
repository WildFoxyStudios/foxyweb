import { readFile } from 'fs/promises'
import path from 'path'
import { ALL_LOCALES, SITE_URL } from '@/lib/seo'

const localizedRoutes: Array<{ path: string; priority: string; changefreq: string }> = [
  { path: '/cv', priority: '1.0', changefreq: 'weekly' },
  { path: '/', priority: '0.9', changefreq: 'weekly' },
  { path: '/privacy', priority: '0.4', changefreq: 'yearly' },
  { path: '/terms', priority: '0.4', changefreq: 'yearly' },
]

function xmlEscape(value: string) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function renderHreflangLinks(routePath: string) {
  const clean = routePath === '/' ? '/' : routePath
  const defaultHref = `${SITE_URL}${clean}`
  const links = [
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${xmlEscape(defaultHref)}" />`,
    ...ALL_LOCALES.map(
      (loc) =>
        `    <xhtml:link rel="alternate" hreflang="${loc}" href="${xmlEscape(`${defaultHref}?lang=${loc}`)}" />`
    ),
  ]
  return links.join('\n')
}

async function generateSitemap() {
  const now = new Date().toISOString()
  let apps: string[] = []
  try {
    const p = path.join(process.cwd(), 'data', 'apps-list.json')
    apps = JSON.parse(await readFile(p, 'utf-8')) as string[]
  } catch {
    apps = []
  }

  const entries: string[] = []

  for (const { path: routePath, priority, changefreq } of localizedRoutes) {
    const clean = routePath === '/' ? '/' : routePath
    const baseLoc = `${SITE_URL}${clean}`
    const alternates = renderHreflangLinks(routePath)

    entries.push(
      `  <url>\n    <loc>${xmlEscape(baseLoc)}</loc>\n${alternates}\n    <lastmod>${now}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`
    )

    if (routePath === '/cv' || routePath === '/') {
      for (const loc of ALL_LOCALES) {
        const langLoc = `${baseLoc}?lang=${loc}`
        entries.push(
          `  <url>\n    <loc>${xmlEscape(langLoc)}</loc>\n${alternates}\n    <lastmod>${now}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`
        )
      }
    }
  }

  for (const pkg of apps) {
    const loc = `${SITE_URL}/apps/${pkg}`
    entries.push(
      `  <url>\n    <loc>${xmlEscape(loc)}</loc>\n    <lastmod>${now}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>`
    )
  }

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>`
}

export async function GET() {
  const sitemap = await generateSitemap()
  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600',
    },
  })
}
