import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import SpotlightCard from '@/components/SpotlightCard'
import type { Locale } from '@/lib/i18n'
import { projectsCopy } from './home-copy'

const projects = [
  {
    name: 'Cruising Now',
    descriptionKey: 'cruisingNow',
    url: 'https://www.cruisingnow.app/',
    icon: '/projects/cruising-now.webp',
  },
  {
    name: 'Foxy Ads',
    descriptionKey: 'foxyAds',
    url: 'https://foxyads.app/',
    icon: '/projects/foxy-ads.webp',
  },
  {
    name: 'UniConverter',
    descriptionKey: 'uniconverter',
    url: 'https://www.uniconverter.app/',
    icon: '/projects/uniconverter.webp',
  },
] as const

export default function WebProjects({ locale }: { locale: Locale }) {
  const copy = projectsCopy[locale]

  return (
    <section id="proyectos" aria-labelledby="web-projects-title" className="site-shell site-section">
      <h2 id="web-projects-title" className="section-heading">{copy.title.filter(Boolean).join(' ')}</h2>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map(({ name, descriptionKey, url, icon }) => (
          <SpotlightCard key={url}>
            <div className="flex items-center gap-3">
              <Image src={icon} alt="" width={56} height={56} className="h-14 w-14 shrink-0 rounded-lg object-cover" unoptimized />
              <h3 className="text-lg font-semibold">{name}</h3>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-site-secondary">{copy[descriptionKey]}</p>
            <div className="mt-auto pt-3">
              <a href={url} aria-label={`${copy.visit} · ${name}`} className="action-link text-sm">
                {copy.visit}
                <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  )
}
