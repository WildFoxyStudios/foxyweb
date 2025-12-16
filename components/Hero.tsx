"use client"

import Image from 'next/image'
import { Sparkles, Download, Smartphone } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function Hero() {
  const [downloadsText, setDownloadsText] = useState<string | undefined>(undefined)
  const [publishedCount, setPublishedCount] = useState<number>(0)
  const [moreComingText, setMoreComingText] = useState<string>('+')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    async function loadStats() {
      try {
        const res = await fetch('/api/apps')
        const json = await res.json()
        const results = (json && json.results) || {}

        // Count published apps and total installs (approx)
        let totalInstalls = 0
        let published = 0
        let upcoming = 0

        Object.keys(results).forEach((id) => {
          const r = results[id]
          if (r && r.ok && r.info) {
            published += 1
            const i = r.info
            // Prefer minInstalls, fallback to parsing 'installs' string
            let n = 0
            if (typeof i.minInstalls === 'number') n = i.minInstalls
            else if (i.installs) {
              const digits = String(i.installs).replace(/[^0-9]/g, '')
              n = digits ? Number(digits) : 0
            }
            totalInstalls += n
            // detect upcoming via a custom flag (if present)
            if (i.isNew) upcoming += 1
          }
        })

        if (!mounted) return

        // Format total installs compact (ej: 1K+)
        if (totalInstalls > 0) {
          try {
            const formatted = new Intl.NumberFormat('es', { notation: 'compact', maximumFractionDigits: 1 }).format(totalInstalls)
            setDownloadsText(formatted + '+')
          } catch (e) {
            setDownloadsText(String(totalInstalls))
          }
        } else {
          setDownloadsText('—')
        }

        setPublishedCount(published)
        setMoreComingText(upcoming > 0 ? `+${upcoming}` : '+')
      } catch (e) {
        if (!mounted) return
        setDownloadsText('—')
        setPublishedCount(0)
        setMoreComingText('+')
      } finally {
        if (mounted) setLoading(false)
      }
    }

    loadStats()
    return () => { mounted = false }
  }, [])
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-fox-darker via-fox-dark to-fox-darker" />
      
      {/* Animated background elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-fox-orange/20 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-fox-accent/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
              <Sparkles className="w-4 h-4 text-fox-orange" />
              <span className="text-sm text-gray-300">Desarrolladores de Apps Android</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">WildFoxy</span>
              <br />
              <span className="text-white">Studios</span>
            </h1>
            
            <p className="text-lg text-gray-400 mb-8 max-w-xl">
              Creamos aplicaciones móviles innovadoras y de alta calidad. 
              Nuestro objetivo es ofrecer herramientas útiles que mejoren tu experiencia digital.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#apps"
                className="btn-glow inline-flex items-center justify-center gap-2 px-8 py-4 bg-fox-orange hover:bg-fox-accent text-white font-semibold rounded-xl transition-all duration-300 animate-glow"
              >
                <Smartphone className="w-5 h-5" />
                Ver Nuestras Apps
              </a>
              <a
                href="https://play.google.com/store/apps/dev?id=7871941826580712309"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 glass hover:bg-white/10 text-white font-semibold rounded-xl transition-all duration-300"
              >
                <Download className="w-5 h-5" />
                Google Play
              </a>
            </div>

            {/* Stats (dinámicos desde /api/apps) */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/10">
              <div>
                <div className="text-2xl sm:text-3xl font-bold gradient-text">{String(typeof downloadsText === 'undefined' ? '—' : downloadsText)}</div>
                <div className="text-sm text-gray-500">Descargas</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold gradient-text">{loading ? '—' : publishedCount}</div>
                <div className="text-sm text-gray-500">App Publicada</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold gradient-text">{moreComingText}</div>
                <div className="text-sm text-gray-500">Más en Camino</div>
              </div>
            </div>
          </div>

          {/* Logo Animation */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 animate-float">
              <div className="absolute inset-0 bg-fox-orange/30 rounded-full blur-3xl" />
                <Image
                  src="/logo_fox_image.png"
                alt="WildFoxy Studios"
                fill
                className="object-contain drop-shadow-2xl relative z-10"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-fox-orange/50 flex justify-center pt-2">
          <div className="w-1 h-3 bg-fox-orange rounded-full" />
        </div>
      </div>
    </section>
  )
}
