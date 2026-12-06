"use client"

import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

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
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const syncPlayback = () => {
      if (reducedMotion.matches) {
        setPlaying(false)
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
    <div className="hero-fox" data-playing={playing}>
      <picture>
        <source media="(max-width: 47.99rem)" srcSet="/brand/fox-poster-mobile.webp" />
        <img src={foxPoster} alt="" width={384} height={384} fetchPriority="high" className="h-auto w-full" />
      </picture>
      <video
        ref={videoRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-contain"
        width={384}
        height={384}
        preload="none"
        style={{ opacity: playing ? 1 : 0 }}
        onPlaying={() => setPlaying(true)}
        onError={() => setPlaying(false)}
        muted
        loop
        playsInline
      />
    </div>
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
