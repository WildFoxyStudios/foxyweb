import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, FileDown, Mail } from 'lucide-react'
import Footer from '@/components/Footer'
import SpotlightCard from '@/components/SpotlightCard'
import type { Locale } from '@/lib/i18n'
import { resolveLocale } from '@/lib/i18n-server'
import {
  cvPageCopy,
  education,
  experience,
  profile,
  regionNames,
  selectedProjects,
  skillGroups,
  spokenLanguages,
} from '@/lib/portfolio-data'
import { buildAlternates, parseLangParam, SITE_URL } from '@/lib/seo'

const portraitDesktop = '/brand/javier-portrait.webp'
const portraitMobile = '/brand/javier-portrait-mobile.webp'
const mobileScreen = '(max-width: 47.99rem)'

type PageProps = {
  searchParams: Promise<{ lang?: string | string[] }>
}

function formatYearMonth(ym: string, locale: Locale) {
  const [y, m] = ym.split('-').map(Number)
  const date = new Date(Date.UTC(y, (m || 1) - 1, 15))
  return new Intl.DateTimeFormat(locale, {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2m5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-2.99 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.65-.15.27.1 1.7.8 1.99.95.29.15.48.22.56.34.07.12.07.7-.17 1.38Z" />
    </svg>
  )
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const sp = await searchParams
  const explicitLang = parseLangParam(sp.lang)
  const locale = await resolveLocale(sp.lang)
  const copy = cvPageCopy[locale]
  const alternates = buildAlternates('/cv', explicitLang)

  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    keywords: copy.keywords,
    authors: [{ name: profile.name, url: `${SITE_URL}/cv` }],
    creator: profile.name,
    alternates,
    openGraph: {
      title: copy.metaTitle,
      description: copy.metaDescription,
      type: 'profile',
      url: alternates.canonical,
      siteName: `${profile.name} · WildFoxy Studios`,
      locale,
      images: [{ url: portraitDesktop, width: 640, height: 640, alt: profile.name }],
    },
    twitter: {
      card: 'summary',
      title: copy.metaTitle,
      description: copy.metaDescription,
      images: [portraitDesktop],
    },
  }
}

export default async function CvPage({ searchParams }: PageProps) {
  const sp = await searchParams
  const locale = await resolveLocale(sp.lang)
  const copy = cvPageCopy[locale]
  const featuredExperience = experience.filter((item) => item.featured)
  const earlierExperience = experience.filter((item) => !item.featured)
  const allSkills = skillGroups.flatMap((group) => group.items)

  const profilePageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${SITE_URL}/cv#profilepage`,
    url: `${SITE_URL}/cv`,
    name: copy.metaTitle,
    description: copy.metaDescription,
    inLanguage: locale,
    mainEntity: {
      '@type': 'Person',
      '@id': `${SITE_URL}/cv#javier`,
      name: profile.name,
      image: `${SITE_URL}${portraitDesktop}`,
      jobTitle: [
        'Software Engineer',
        'Backend & AI Engineer',
        'Full-Stack Developer',
        'Python, Rust, Next.js & Svelte Developer',
      ],
      description: copy.intro,
      email: `mailto:${profile.email}`,
      url: `${SITE_URL}/cv`,
      sameAs: [
        profile.linkedin,
        profile.github,
        'https://wildfoxy.dev',
        'https://play.google.com/store/apps/dev?id=7871941826580712309',
      ],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Mede',
        addressRegion: 'Lombardia',
        addressCountry: 'IT',
      },
      knowsAbout: allSkills,
      knowsLanguage: ['es', 'en', 'it'],
      founder: {
        '@type': 'Organization',
        name: 'WildFoxy Studios',
        url: SITE_URL,
      },
      alumniOf: [
        { '@type': 'CollegeOrUniversity', name: 'Universidad de La Habana' },
        { '@type': 'CollegeOrUniversity', name: 'CUJAE' },
      ],
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageJsonLd) }}
      />
      <main lang={locale} className="min-h-screen">
        {/* Hero */}
        <section id="perfil" className="site-shell hero-layout">
          <div>
            <h1 className="text-5xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
              {profile.name}
            </h1>
            <p className="mt-3 text-sm text-site-muted">{copy.roleLine}</p>
            <p className="section-intro mt-5">{copy.intro}</p>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="action-primary"
              >
                <WhatsAppIcon />
                {copy.whatsappCta}
              </a>
              <a
                href={profile.cv}
                download="Javier_Echevarria_CV_EN.pdf"
                className="action-link"
              >
                {copy.downloadCv}
                <FileDown aria-hidden="true" size={16} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="action-link"
              >
                LinkedIn
                <ArrowUpRight aria-hidden="true" size={16} />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="action-link"
              >
                GitHub
                <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </div>
          </div>

          <div className="hero-portrait">
            <link rel="preload" as="image" href={portraitMobile} media={mobileScreen} fetchPriority="high" />
            <link rel="preload" as="image" href={portraitDesktop} media="(min-width: 48rem)" fetchPriority="high" />
            <picture>
              <source media={mobileScreen} srcSet={portraitMobile} />
              <img
                src={portraitDesktop}
                alt={profile.name}
                width={352}
                height={352}
                fetchPriority="high"
                className="h-full w-full rounded-full border border-[var(--site-line)] object-cover object-top"
              />
            </picture>
          </div>
        </section>

        {/* Technologies */}
        <section id="habilidades" aria-labelledby="cv-skills-title" className="site-shell site-section">
          <h2 id="cv-skills-title" className="section-heading">{copy.skillsTitle}</h2>

          <dl className="mt-6 divide-y divide-[var(--site-line)]">
            {skillGroups.map((group) => (
              <div
                key={group.id}
                className="grid gap-1.5 py-4 first:pt-0 last:pb-0 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-8"
              >
                <dt className="font-semibold text-site-ink">{group.title[locale]}</dt>
                <dd className="text-sm leading-relaxed text-site-secondary">
                  {group.items.join(' · ')}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Experience */}
        <section id="experiencia" aria-labelledby="cv-exp-title" className="site-shell site-section">
          <h2 id="cv-exp-title" className="section-heading">{copy.experienceTitle}</h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {featuredExperience.map((item) => {
              const period = `${formatYearMonth(item.start, locale)} – ${
                item.end ? formatYearMonth(item.end, locale) : copy.present
              }`
              const place = item.city
                ? `${item.city}, ${regionNames[item.region][locale]}`
                : regionNames[item.region][locale]

              return (
                <SpotlightCard key={item.id}>
                  <h3 className="text-lg font-semibold leading-snug">
                    {item.role[locale]} · {item.company}
                  </h3>
                  <p className="mt-1 text-sm text-site-muted">
                    {period} · {place}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-site-secondary">
                    {item.summary[locale]}
                  </p>
                  <p className="mt-3 text-sm text-site-muted">{item.stack.join(' · ')}</p>

                  {item.link && (
                    <div className="mt-auto pt-3">
                      <a
                        href={item.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="action-link text-sm"
                      >
                        {item.link.label}
                        <ArrowUpRight aria-hidden="true" size={16} />
                      </a>
                    </div>
                  )}
                </SpotlightCard>
              )
            })}
          </div>

          <h3 className="mt-10 text-lg font-semibold">{copy.earlierTitle}</h3>
          <div className="mt-4 divide-y divide-[var(--site-line)]">
            {earlierExperience.map((item) => {
              const period = `${formatYearMonth(item.start, locale)} – ${
                item.end ? formatYearMonth(item.end, locale) : copy.present
              }`
              const place = item.city
                ? `${item.city}, ${regionNames[item.region][locale]}`
                : regionNames[item.region][locale]

              return (
                <article
                  key={item.id}
                  className="grid gap-1.5 py-4 first:pt-0 last:pb-0 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-8"
                >
                  <p className="text-sm tabular-nums text-site-muted">
                    {period}
                    <span className="block">
                      {place}
                      {item.remote ? ` · ${copy.remote}` : ''}
                    </span>
                  </p>
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-semibold">
                        {item.role[locale]} · {item.company}
                      </h4>
                      {item.link && (
                        <a
                          href={item.link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm text-site-accent hover:underline"
                        >
                          {item.link.label}
                          <ArrowUpRight aria-hidden="true" size={14} />
                        </a>
                      )}
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-site-secondary">
                      {item.summary[locale]}
                    </p>
                    <p className="mt-1.5 text-sm text-site-muted">{item.stack.join(' · ')}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        {/* Education & Languages */}
        <section id="formacion" aria-labelledby="cv-edu-title" className="site-shell site-section">
          <div className="grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:gap-12">
            <div>
              <h2 id="cv-edu-title" className="section-heading">{copy.educationTitle}</h2>
              <dl className="mt-5 divide-y divide-[var(--site-line)]">
                {education.map((item) => (
                  <div key={item.id} className="py-3.5 first:pt-0 last:pb-0">
                    <dt className="font-semibold">{item.title[locale]}</dt>
                    <dd className="mt-0.5 text-sm text-site-muted">
                      {item.school} · {item.year}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h2 className="section-heading">{copy.spokenLanguagesTitle}</h2>
              <dl className="mt-5 divide-y divide-[var(--site-line)]">
                {spokenLanguages.map((lang) => (
                  <div
                    key={lang.code}
                    className="flex items-baseline justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                  >
                    <dt className="font-medium">{lang.name[locale]}</dt>
                    <dd className="text-sm text-site-muted">{lang.level[locale]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Selected Projects */}
        <section id="proyectos-cv" aria-labelledby="cv-selected-title" className="site-shell site-section">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 id="cv-selected-title" className="section-heading">{copy.selectedProjectsTitle}</h2>
            <Link href="/#proyectos" className="action-link text-sm">
              {copy.studioLink}
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>

          <dl className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {selectedProjects.map((project) => (
              <div key={project.id}>
                <dt className="font-medium">{project.title[locale]}</dt>
                <dd className="mt-0.5 text-sm text-site-muted">{project.tech}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Contact */}
        <section id="contacto-cv" aria-labelledby="cv-contact-title" className="site-shell site-section">
          <h2 id="cv-contact-title" className="section-heading">{copy.contactTitle}</h2>
          <p className="section-intro mt-3">{copy.contactIntro}</p>

          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="action-primary"
            >
              <WhatsAppIcon />
              {copy.whatsappCta}
            </a>
            <a href={`mailto:${profile.email}`} className="action-link break-all">
              <Mail aria-hidden="true" size={18} className="shrink-0" />
              {profile.email}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="action-link"
            >
              LinkedIn
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="action-link"
            >
              GitHub
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  )
}
