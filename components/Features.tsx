import { ChevronDown } from 'lucide-react'
import { catalogueCopy } from '@/lib/catalogue-copy'
import { directApps, directCopy } from '@/lib/direct-downloads'
import type { Locale } from '@/lib/i18n'
import { featuresCopy } from './home-copy'
import { projectFeaturesCopy } from './project-features-copy'

const VISIBLE_GROUPS = 4
const MAX_ITEMS = 6

const moreLabels: Record<Locale, { more: string; less: string }> = {
  en: { more: 'Show features of more apps', less: 'Show fewer' },
  fr: { more: 'Voir les fonctionnalités d’autres apps', less: 'Voir moins' },
  de: { more: 'Funktionen weiterer Apps anzeigen', less: 'Weniger anzeigen' },
  it: { more: 'Mostra le funzionalità di altre app', less: 'Mostra meno' },
  pt: { more: 'Ver recursos de mais apps', less: 'Ver menos' },
  es: { more: 'Ver características de más apps', less: 'Ver menos' },
}

export default function Features({ locale }: { locale: Locale }) {
  const copy = featuresCopy[locale]
  const projects = projectFeaturesCopy[locale]
  const apps = catalogueCopy[locale].fallback
  const inDevelopment = directCopy[locale].apps
  const groups = [
    { id: 'foxy-downloader', name: apps['com.wildfoxy.downloader'].name, items: copy.items },
    { id: 'uniconverter', name: 'UniConverter', items: projects.uniconverter },
    { id: 'spin-bottle', name: apps['com.wildfoxy.spin_bottle'].name, items: projects.spinBottle },
    { id: 'astra', name: apps['com.wildfoxy.astra'].name, items: projects.astra },
    { id: 'cruising-now', name: 'Cruising Now', items: projects.cruisingNow },
    { id: 'foxy-ads', name: 'Foxy Ads', items: projects.foxyAds },
    ...directApps.map(({ id, name }) => ({ id, name, items: inDevelopment[id].features })),
  ]

  const renderGroup = ({ id, name, items }: (typeof groups)[number]) => (
    <section
      key={id}
      aria-labelledby={`features-${id}`}
      className="grid gap-3 py-5 first:pt-0 last:pb-0 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-8"
    >
      <h3 id={`features-${id}`} className="text-lg font-semibold leading-tight">{name}</h3>
      <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.slice(0, MAX_ITEMS).map(([title, description]) => (
          <div key={title}>
            <dt className="font-medium">{title}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-site-muted">{description}</dd>
          </div>
        ))}
      </dl>
    </section>
  )

  return (
    <section id="caracteristicas" aria-labelledby="features-title" className="site-shell site-section">
      <h2 id="features-title" className="section-heading">{copy.title.join(' ')}</h2>

      <div className="mt-7 divide-y divide-[var(--site-line)]">
        {groups.slice(0, VISIBLE_GROUPS).map(renderGroup)}
      </div>

      <details className="features-more mt-5">
        <summary className="action-link text-sm">
          <span className="features-more-open">{moreLabels[locale].more}</span>
          <span className="features-more-close">{moreLabels[locale].less}</span>
          <ChevronDown aria-hidden="true" size={16} className="features-more-icon" />
        </summary>
        <div className="mt-5 divide-y divide-[var(--site-line)] border-t border-[var(--site-line)] pt-5">
          {groups.slice(VISIBLE_GROUPS).map(renderGroup)}
        </div>
      </details>
    </section>
  )
}
