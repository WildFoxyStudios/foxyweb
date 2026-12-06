"use client"

import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { preload } from 'react-dom'

import appsList from '@/data/apps-list.json'
import { heroCopy } from '@/lib/catalogue-copy'
import type { Locale } from '@/lib/i18n'

type PublishedApp = {
  ok: boolean
  info?: { minInstalls?: number; installs?: string }
}

const foxPoster = '/brand/fox-poster.webp'

function FoxArtwork() {
  const videoRef = useRef<HTMLVideoElement>(null)
  preload(foxPoster, { as: 'image', fetchPriority: 'high' })

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const syncPlayback = () => {
      if (reducedMotion.matches) {
        if (video.hasAttribute('src')) {
          video.removeAttribute('src')
          video.load()
        }
        return
      }

      if (document.readyState === 'complete' && !video.hasAttribute('src') && video.canPlayType('video/webm; codecs="vp9"')) {
        video.src = '/brand/fox.webm'
        void video.play().catch(() => {})
      }
    }

    syncPlayback()
    window.addEventListener('load', syncPlayback, { once: true })
    reducedMotion.addEventListener('change', syncPlayback)

    return () => {
      window.removeEventListener('load', syncPlayback)
      reducedMotion.removeEventListener('change', syncPlayback)
    }
  }, [])

  return (
    <video
      ref={videoRef}
      aria-hidden="true"
      className="hero-fox h-auto object-contain"
      poster={foxPoster}
      width={384}
      height={384}
      preload="none"
      muted
      loop
      playsInline
    />
  )
}

export default function Hero({ locale }: { locale: Locale }) {
  const copy = heroCopy[locale]
  const [stats, setStats] = useState<{ downloads: number; published: number }>()

  useEffect(() => {
    const controller = new AbortController()

    async function loadStats() {
      try {
        const response = await fetch(`/api/apps?lang=${locale}`, { signal: controller.signal })
        const data = await response.json()
        if (!response.ok || !data.ok || controller.signal.aborted) return

        let downloads = 0
        let published = 0
        const results: Record<string, PublishedApp> = data.results
        for (const result of Object.values(results)) {
          if (!result.ok || !result.info) continue
          published += 1
          downloads += result.info.minInstalls ?? Number(result.info.installs?.replace(/\D/g, '') || '0')
        }
        setStats({ downloads, published })
      } catch {
        // Keep the available figures if a refresh fails.
      }
    }

    loadStats()
    return () => controller.abort()
  }, [locale])

  const numberFormat = new Intl.NumberFormat(locale)
  const compactFormat = new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 1 })
  const downloads = stats?.downloads ? `${compactFormat.format(stats.downloads)}+` : '–'

  return (
    <section id="inicio" className="site-shell hero-layout">
      <div>
        <h1 className="max-w-[12ch] text-5xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
          WildFoxy Studios
        </h1>
        <p className="section-intro mt-6">{copy.description}</p>

        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href="#apps" className="action-primary">
            {copy.appsLink}
            <ArrowDown aria-hidden="true" size={16} />
          </a>
          <a
            href={`https://play.google.com/store/apps/dev?id=7871941826580712309&hl=${locale}`}
            target="_blank"
            rel="noopener noreferrer"
            className="action-link"
          >
            Google Play
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </div>

        <dl className="mt-8 grid max-w-sm grid-cols-2 gap-x-4 text-sm text-site-muted">
          <div>
            <dt>{copy.downloads}</dt>
            <dd className="font-semibold tabular-nums text-site-ink">{downloads}</dd>
          </div>
          <div>
            <dt>{copy.published}</dt>
            <dd className="font-semibold tabular-nums text-site-ink">{numberFormat.format(stats?.published ?? appsList.length)}</dd>
          </div>
        </dl>
      </div>

      <FoxArtwork />
    </section>
  )
}
