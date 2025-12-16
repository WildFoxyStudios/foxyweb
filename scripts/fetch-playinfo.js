#!/usr/bin/env node
/**
 * fetch-playinfo.js
 * Consulta Google Play (web) usando la librería google-play-scraper
 * Uso:
 *  node scripts/fetch-playinfo.js com.wildfoxy.downloader
 *  node scripts/fetch-playinfo.js com.wildfoxy.*    (busca varios ids listados abajo)
 */
const gplayModule = require('google-play-scraper')
const gplay = gplayModule.default || gplayModule

async function fetchInfo(packageName) {
  try {
    const info = await gplay.app({ appId: packageName })
    return { ok: true, info }
  } catch (err) {
    return { ok: false, error: String(err) }
  }
}

async function main() {
  const args = process.argv.slice(2)
  if (args.length === 0) {
    console.error('Uso: node scripts/fetch-playinfo.js <appId> [appId2 ...]')
    process.exit(2)
  }

  const results = {}
  for (const id of args) {
    console.log(`Consultando ${id} ...`)
    const r = await fetchInfo(id)
    results[id] = r
    if (r.ok) {
      const i = r.info
      console.log(`> ${id}: ${i.title} — ${i.score} stars — ${i.installs}`)
    } else {
      console.log(`> ${id}: ERROR -> ${r.error}`)
    }
  }

  // también escribir JSON con todos los resultados
  const fs = require('fs')
  const out = { queried: args, results }
  fs.writeFileSync('playinfo-results.json', JSON.stringify(out, null, 2))
  console.log('Resultados guardados en playinfo-results.json')
}

main()
