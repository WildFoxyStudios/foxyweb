import fs from 'fs'
import path from 'path'
import { NextResponse } from 'next/server'

// Simple in-memory cache to avoid hammering Play Store
let CACHE: { ts: number; data: any } | null = null
const TTL = 1000 * 60 * 5 // 5 minutes

async function fetchAppInfo(appId: string, gplay: any) {
  try {
    const info = await gplay.app({ appId })
    return { ok: true, info }
  } catch (err) {
    return { ok: false, error: String(err) }
  }
}

export async function GET() {
  const now = Date.now()
  if (CACHE && now - CACHE.ts < TTL) {
    return NextResponse.json({ cached: true, results: CACHE.data })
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

  const promises = ids.map((id) => fetchAppInfo(id, (gplay as any)))
  const settled = await Promise.all(promises)

  const results = ids.reduce<Record<string, any>>((acc, id, idx) => {
    acc[id] = settled[idx]
    return acc
  }, {})

  CACHE = { ts: now, data: results }
  return NextResponse.json({ ok: true, cached: false, results })
}
