import { catalogueCopy } from '@/lib/catalogue-copy'
import { directApps, directCopy } from '@/lib/direct-downloads'
import type { Locale } from '@/lib/i18n'
import { featuresCopy } from './home-copy'
import { projectFeaturesCopy } from './project-features-copy'

export default function Features({ locale }: { locale: Locale }) {
  const copy = featuresCopy[locale]
  const projects = projectFeaturesCopy[locale]
  const apps = catalogueCopy[locale].fallback
  const inDevelopment = directCopy[locale].apps
  const groups = [
    { id: 'foxy-downloader', name: apps['com.wildfoxy.downloader'].name, items: copy.items },
    { id: 'spin-bottle', name: apps['com.wildfoxy.spin_bottle'].name, items: projects.spinBottle },
    { id: 'astra', name: apps['com.wildfoxy.astra'].name, items: projects.astra },
    { id: 'cruising-now', name: 'Cruising Now', items: projects.cruisingNow },
    { id: 'foxy-ads', name: 'Foxy Ads', items: projects.foxyAds },
    ...directApps.map(({ id, name }) => ({ id, name, items: inDevelopment[id].features })),
  ]

  return (
    <section id="caracteristicas" aria-labelledby="features-title" className="site-shell site-section">
      <h2 id="features-title" className="section-heading">{copy.title.join(' ')}</h2>

      <div className="mt-7 divide-y divide-[var(--site-line)]">
        {groups.map(({ id, name, items }) => (
          <section
            key={id}
            aria-labelledby={`features-${id}`}
            className="grid gap-3 py-5 first:pt-0 last:pb-0 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-8"
          >
            <h3 id={`features-${id}`} className="text-lg font-semibold leading-tight">{name}</h3>
            <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {items.map(([title, description]) => (
                <div key={title}>
                  <dt className="font-medium">{title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-site-muted">{description}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </section>
  )
}
