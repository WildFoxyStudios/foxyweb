"use client"

import { ArrowUpRight, Download, Globe, Monitor, Star } from 'lucide-react'
import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import SpotlightCard from '@/components/SpotlightCard'
import { catalogueCopy } from '@/lib/catalogue-copy'
import { directApps, directCopy, playApkDownloads } from '@/lib/direct-downloads'
import type { Locale } from '@/lib/i18n'

type AppInfo = {
  id: string
  name: string
  description: string
  icon: string
  downloads?: string
  rating?: string
  category?: string
  features?: string[]
  isNew?: boolean
}

type StoreResult = {
  ok: boolean
  info?: {
    title?: string
    summary?: string
    description?: string
    icon?: string
    installs?: string
    score?: number
    genre?: string
    isNew?: boolean
  }
}

const DEFAULT_ICON = '/brand/logo.webp'
const catalogueIcons: Record<string, string> = {
  'com.wildfoxy.downloader': '/catalogue/com.wildfoxy.downloader.webp',
  'com.wildfoxy.spin_bottle': '/catalogue/com.wildfoxy.spin_bottle.webp',
  'com.wildfoxy.astra': '/catalogue/com.wildfoxy.astra.webp',
}

export default function Apps({ locale }: { locale: Locale }) {
  const copy = catalogueCopy[locale]
  const direct = directCopy[locale]
  const [results, setResults] = useState<{ locale: Locale; items: Record<string, StoreResult> }>()
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')
  const request = useRef<AbortController | null>(null)
  const section = useRef<HTMLElement | null>(null)

  const loadApps = useCallback(async () => {
    request.current?.abort()
    const controller = new AbortController()
    request.current = controller
    setStatus('loading')

    try {
      const response = await fetch(`/api/apps?lang=${locale}`, { signal: controller.signal })
      const data = await response.json()
      if (controller.signal.aborted) return
      if (!response.ok || !data.ok) {
        setStatus('error')
        return
      }

      setResults({ locale, items: data.results })
      setStatus('idle')
    } catch {
      if (!controller.signal.aborted) setStatus('error')
    }
  }, [locale])

  useEffect(() => {
    const catalogue = section.current
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect()
        loadApps()
      }
    }, { rootMargin: '240px' })

    function handleHashChange() {
      if (window.location.hash === '#apps') {
        observer.disconnect()
        loadApps()
      }
    }

    if (window.location.hash === '#apps') handleHashChange()
    else if (catalogue) observer.observe(catalogue)
    window.addEventListener('hashchange', handleHashChange)
    return () => {
      observer.disconnect()
      request.current?.abort()
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [loadApps])

  const storeItems = results?.locale === locale ? results.items : undefined
  const ratingFormat = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 })
  const apps: AppInfo[] = Object.keys(storeItems ?? copy.fallback).map((id) => {
    const storeItem = storeItems?.[id]
    const info = storeItem?.ok ? storeItem.info : undefined
    const fallback = copy.fallback[id]
    return {
      id,
      name: info?.title || fallback?.name || id,
      description: (info?.summary || info?.description)?.replace(/&amp;/g, '&') || fallback?.description || '',
      icon: catalogueIcons[id] || (info?.icon?.startsWith('https://play-lh.googleusercontent.com/') ? info.icon : DEFAULT_ICON),
      downloads: info?.installs,
      rating: info?.score ? ratingFormat.format(info.score) : undefined,
      category: info?.genre || fallback?.category,
      features: info ? undefined : fallback?.features,
      isNew: info?.isNew,
    }
  })

  return (
    <section ref={section} id="apps" aria-labelledby="apps-title" className="site-shell site-section">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div>
          <h2 id="apps-title" className="section-heading">{copy.titleBefore} {copy.titleHighlight}</h2>
          <p className="section-intro mt-3">{copy.intro}</p>
        </div>
        <div className="flex min-h-11 flex-wrap items-center gap-x-4 text-sm">
          {status === 'loading' && <span role="status" className="text-site-muted">{copy.loading}</span>}
          {status === 'error' && <span role="status" className="text-site-error">{copy.error}</span>}
          {status !== 'loading' && (
            <button type="button" onClick={loadApps} className="action-link">
              {copy.refresh}
            </button>
          )}
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {apps.map((app) => (
          <SpotlightCard key={app.id}>
            <div className="flex w-full items-center gap-3">
              <Image src={app.icon} alt="" width={56} height={56} className="h-14 w-14 shrink-0 rounded-lg bg-site-icon-bg object-cover" unoptimized={app.icon.startsWith('/')} />
              <div className="min-w-0">
                <h3 className="break-words text-lg font-semibold leading-tight">{app.name}</h3>
                {app.category && <p className="mt-1 text-sm text-site-muted">{app.category}</p>}
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-site-secondary">{app.description}</p>
            {(app.downloads || app.rating) && (
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm tabular-nums text-site-muted">
                {app.downloads && (
                  <span className="inline-flex items-center gap-1.5">
                    <Download aria-hidden="true" size={15} />
                    {app.downloads}
                  </span>
                )}
                {app.rating && (
                  <span className="inline-flex items-center gap-1.5">
                    <Star aria-hidden="true" size={15} />
                    {app.rating}
                  </span>
                )}
              </div>
            )}
            {app.features?.length ? (
              <p className="mt-3 text-sm text-site-muted">{app.features.join(' · ')}</p>
            ) : null}

            <div className="mt-auto flex flex-wrap gap-x-5 pt-3">
              {app.isNew ? (
                <p className="text-sm text-site-muted">{copy.upcoming}</p>
              ) : (
                <a
                  href={`https://play.google.com/store/apps/details?id=${app.id}&hl=${locale}`}
                  aria-label={`${copy.storeLink} · ${app.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="action-link text-sm"
                >
                  {copy.storeLink}
                  <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              )}
              {playApkDownloads[app.id] && (
                <a href={playApkDownloads[app.id]} download aria-label={`${direct.apk} · ${app.name}`} className="action-link text-sm">
                  {direct.apk}
                  <Download aria-hidden="true" size={16} />
                </a>
              )}
            </div>
          </SpotlightCard>
        ))}
      </div>

      <div className="mt-12">
        <h3 id="direct-downloads-title" className="text-xl font-semibold">{direct.title}</h3>
        <p className="section-intro mt-2">{direct.intro}</p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {directApps.map((app) => {
          const info = direct.apps[app.id]
          return (
            <SpotlightCard key={app.id}>
              <div className="flex w-full items-center gap-3">
                <Image src={app.icon} alt="" width={56} height={56} className="h-14 w-14 shrink-0 rounded-lg bg-site-icon-bg object-cover" unoptimized />
                <div className="min-w-0">
                  <h4 className="break-words text-lg font-semibold leading-tight">{app.name}</h4>
                  <p className="mt-1 text-sm text-site-muted">{info.category} · {direct.beta}</p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-site-secondary">{info.description}</p>

              <div className="mt-auto flex flex-wrap gap-x-5 pt-3">
                <a href={app.apk} download aria-label={`${direct.apk} · ${app.name}`} className="action-link text-sm">
                  {direct.apk}
                  <Download aria-hidden="true" size={16} />
                </a>
                {app.windows && (
                  <a href={app.windows} download aria-label={`${direct.windows} · ${app.name}`} className="action-link text-sm">
                    {direct.windows}
                    <Monitor aria-hidden="true" size={16} />
                  </a>
                )}
                {app.web && (
                  <a href={app.web} target="_blank" rel="noopener noreferrer" aria-label={`${direct.web} · ${app.name}`} className="action-link text-sm">
                    {direct.web}
                    <Globe aria-hidden="true" size={16} />
                  </a>
                )}
              </div>
            </SpotlightCard>
          )
        })}
      </div>
    </section>
  )
}
