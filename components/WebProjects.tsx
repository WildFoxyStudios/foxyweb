import Image from 'next/image'
import { ExternalLink } from 'lucide-react'
import type { Locale } from '@/lib/i18n'
import { projectsCopy } from './home-copy'

const projects = [
  {
    name: 'Cruising Now',
    descriptionKey: 'cruisingNow',
    url: 'https://www.cruisingnow.app/',
    icon: '/projects/cruising-now.png',
  },
  {
    name: 'Foxy Ads',
    descriptionKey: 'foxyAds',
    url: 'https://foxyads.app/',
    icon: '/projects/foxy-ads.png',
  },
] as const

export default function WebProjects({ locale }: { locale: Locale }) {
  const copy = projectsCopy[locale]

  return (
    <section id="proyectos" aria-labelledby="web-projects-title" className="relative scroll-mt-16 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="web-projects-title" className="mb-12 text-center text-3xl font-bold sm:text-4xl">
          {copy.title[0] && `${copy.title[0]} `}<span className="gradient-text">{copy.title[1]}</span>
        </h2>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map(({ name, descriptionKey, url, icon }) => (
            <article key={url} className="glass flex flex-col items-start rounded-2xl p-6 transition-[background-color,translate] duration-500 hover:bg-white/10 motion-safe:hover:-translate-y-2">
              <div className="mb-6 flex items-start gap-4">
                <Image
                  src={icon}
                  alt=""
                  width={80}
                  height={80}
                  className="h-20 w-20 shrink-0 rounded-2xl bg-fox-darker object-cover"
                />
                <h3 className="mb-1 text-xl font-bold text-white">{name}</h3>
              </div>
              <p className="mb-6 text-gray-400">{copy[descriptionKey]}</p>
              <a
                href={url}
                aria-label={`${copy.visit} · ${name}`}
                className="btn-glow mt-auto inline-flex items-center gap-2 rounded-xl bg-fox-orange px-6 py-3 font-semibold text-white transition-colors hover:bg-fox-accent"
              >
                <ExternalLink aria-hidden="true" className="h-4 w-4" />
                {copy.visit}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
