"use client"

import Image from 'next/image'
import { Download, Star, ExternalLink } from 'lucide-react'
import { useEffect, useState } from 'react'

type AppInfo = {
  id: string
  name: string
  description: string
  icon: string
  playStoreUrl: string
  downloads: string
  rating: string
  category?: string
  features?: string[]
  isNew?: boolean
}

const FALLBACK_APPS: AppInfo[] = [
  {
    id: 'com.wildfoxy.downloader',
    name: 'Foxy - Descargador Profesional',
    description:
      'Tu solución definitiva para descargar vídeos y música. Descarga en HD, 4K, convierte a MP3, navegador integrado con AdBlock y gestor de descargas potente.',
    icon: '/logo_fox_image.png',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.wildfoxy.downloader',
    downloads: '—',
    rating: '—',
    category: 'Herramientas',
    features: ['Descarga HD/4K', 'Convertidor MP3', 'AdBlock integrado', 'Descargas simultáneas'],
    isNew: false,
  },
]

export default function Apps() {
  const [apps, setApps] = useState<AppInfo[]>(FALLBACK_APPS)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function loadApps() {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/apps')
      const json = await res.json()
      if (!res.ok || !json.ok) {
        setError(json.error || 'Error fetching apps')
        setLoading(false)
        return
      }

      const results = json.results || {}
      const parsed: AppInfo[] = Object.keys(results).map((id) => {
        const r = results[id]
        if (r && r.ok && r.info) {
          const i = r.info
          return {
            id,
            name: i.title || id,
            description: i.summary || i.description || '',
            icon: i.icon || '/logo_fox_image.png',
            playStoreUrl: `https://play.google.com/store/apps/details?id=${id}`,
            downloads: i.installs || '—',
            rating: i.score ? String(i.score) : '—',
            category: i.genre || undefined,
            features: [],
            isNew: false,
          }
        }
        return {
          id,
          name: id,
          description: '',
          icon: '/logo_fox_image.png',
          playStoreUrl: `https://play.google.com/store/apps/details?id=${id}`,
          downloads: '—',
          rating: '—',
        }
      })

      setApps(parsed)
    } catch (e: any) {
      setError(String(e))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Load apps on mount so icons appear immediately,
      // also reload when navigating to `#apps`.
      loadApps()
      const onHash = () => {
        if (window.location.hash === '#apps') loadApps()
      }
      window.addEventListener('hashchange', onHash)
      return () => window.removeEventListener('hashchange', onHash)
    }
  }, [])

  return (
    <section id="apps" className="relative py-24 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-fox-orange/5 rounded-full blur-[150px]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Nuestras <span className="gradient-text">Aplicaciones</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Descubre las aplicaciones que hemos creado con pasión y dedicación para mejorar tu experiencia móvil.
          </p>
        </div>

        {/* Controls */}
        <div className="mb-6 text-center">
          {loading && <span className="text-sm text-gray-400">Actualizando datos desde Google Play...</span>}
          {error && <span className="text-sm text-red-400">Error: {error}</span>}
          {!loading && (
            <button
              onClick={() => loadApps()}
              className="ml-2 px-3 py-1 bg-fox-orange text-white rounded-md text-sm"
            >
              Actualizar ahora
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
                  PRÓXIMAMENTE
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
                  href={app.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glow inline-flex items-center gap-2 px-6 py-3 bg-fox-orange hover:bg-fox-accent text-white font-semibold rounded-xl transition-all duration-300"
                >
                  <ExternalLink className="w-4 h-4" />
                  Ver en Google Play
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
