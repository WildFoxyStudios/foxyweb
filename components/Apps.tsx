"use client"

import { Download, Star, ExternalLink } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { catalogueCopy } from '@/lib/catalogue-copy'
import type { Locale } from '@/lib/i18n'

type AppInfo = {
  id: string
  name: string
  description: string
  icon: string
  downloads: string
  rating: string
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

const DEFAULT_ICON = '/logo_fox_image.png'

export default function Apps({ locale }: { locale: Locale }) {
  const copy = catalogueCopy[locale]
  const [results, setResults] = useState<{ locale: Locale; items: Record<string, StoreResult> }>()
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')
  const request = useRef<AbortController | null>(null)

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
    loadApps()
    function handleHashChange() {
      if (window.location.hash === '#apps') loadApps()
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => {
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
      icon: info?.icon || DEFAULT_ICON,
      downloads: info?.installs || '—',
      rating: info?.score ? ratingFormat.format(info.score) : '—',
      category: info?.genre || fallback?.category,
      features: info ? undefined : fallback?.features,
      isNew: info?.isNew,
    }
  })

  return (
    <section id="apps" className="relative py-24 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-fox-orange/5 rounded-full blur-[150px]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            {copy.titleBefore} <span className="gradient-text">{copy.titleHighlight}</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            {copy.intro}
          </p>
        </div>

        {/* Controls */}
        <div className="mb-6 text-center">
          {status === 'loading' && <span role="status" className="text-sm text-gray-400">{copy.loading}</span>}
          {status === 'error' && <span role="status" className="text-sm text-red-400">{copy.error}</span>}
          {status !== 'loading' && (
            <button
              onClick={loadApps}
              className="ml-2 px-3 py-1 bg-fox-orange text-white rounded-md text-sm"
            >
              {copy.refresh}
            </button>
          )}
        </div>

        {/* Apps grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {apps.map((app) => (
            <div
              key={app.id}
              className="group relative glass rounded-2xl p-6 hover:bg-white/10 transition-all duration-500 hover:-translate-y-2"
            >
              {app.isNew && (
                <div className="absolute -top-3 -right-3 px-3 py-1 bg-fox-orange text-white text-xs font-bold rounded-full">
                  {copy.upcoming}
                </div>
              )}

              <div className="flex items-start gap-4 mb-6">
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-fox-darker flex-shrink-0">
                  <img src={app.icon} alt={app.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-1">{app.name}</h3>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <Download className="w-4 h-4" />
                      {app.downloads}
                    </span>
                    {app.rating !== '—' && (
                      <span className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        {app.rating}
                      </span>
                    )}
                    {app.category && (
                      <span className="px-2 py-0.5 bg-fox-orange/20 text-fox-orange rounded-full text-xs">
                        {app.category}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <p className="text-gray-400 mb-6">{app.description}</p>

              {/* Features */}
              <div className="flex flex-wrap gap-2 mb-6">
                {(app.features || []).map((feature, index) => (
                  <span key={index} className="px-3 py-1 bg-white/5 text-gray-300 text-sm rounded-lg">{feature}</span>
                ))}
              </div>

              {/* CTA */}
              {!app.isNew && (
                <a
                  href={`https://play.google.com/store/apps/details?id=${app.id}&hl=${locale}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glow inline-flex items-center gap-2 px-6 py-3 bg-fox-orange hover:bg-fox-accent text-white font-semibold rounded-xl transition-all duration-300"
                >
                  <ExternalLink className="w-4 h-4" />
                  {copy.storeLink}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
