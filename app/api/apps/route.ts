import fs from 'fs'
import path from 'path'
import { NextResponse } from 'next/server'
import { defaultLocale, matchLocale, type Locale } from '@/lib/i18n'

const TTL = 1000 * 60 * 5 // 5 minutes
const cache = new Map<Locale, { ts: number; data: Record<string, unknown> }>()

async function fetchAppInfo(appId: string, gplay: any, locale: Locale) {
  try {
    const info = await gplay.app({ appId, lang: locale })
    return { ok: true, info }
  } catch (err) {
    return { ok: false, error: String(err) }
  }
}

export async function GET(request: Request) {
  const requestedLocale = new URL(request.url).searchParams.get('lang')
  const locale = matchLocale(requestedLocale ?? '') ?? defaultLocale
  const now = Date.now()
  const cached = cache.get(locale)
  if (cached && now - cached.ts < TTL) {
    return NextResponse.json({ ok: true, cached: true, results: cached.data })
  }

  // load apps list from repo
  const listPath = path.join(process.cwd(), 'data', 'apps-list.json')
  let ids: string[] = []
  try {
    const content = fs.readFileSync(listPath, 'utf-8')
    ids = JSON.parse(content)
  } catch (e) {
    return NextResponse.json({ ok: false, error: 'apps-list.json not found or invalid' }, { status: 500 })
  }

  // import google-play-scraper dynamically
  let gplay: any
  try {
    const mod = await import('google-play-scraper')
    gplay = (mod as any).default || mod
  } catch (e) {
    return NextResponse.json({ ok: false, error: 'google-play-scraper import failed' }, { status: 500 })
  }

  const promises = ids.map((id) => fetchAppInfo(id, gplay, locale))
  const settled = await Promise.all(promises)

  const results = ids.reduce<Record<string, any>>((acc, id, idx) => {
    acc[id] = settled[idx]
    return acc
  }, {})

  cache.set(locale, { ts: now, data: results })
  return NextResponse.json({ ok: true, cached: false, results })
}
