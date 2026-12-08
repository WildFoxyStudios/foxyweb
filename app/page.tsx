import type { Metadata } from 'next'
import FoxIntro from '@/components/FoxIntro'
import Hero from '@/components/Hero'
import WebProjects from '@/components/WebProjects'
import Apps from '@/components/Apps'
import Features from '@/components/Features'
import About from '@/components/About'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import { resolveLocale } from '@/lib/i18n-server'
import { buildAlternates, parseLangParam } from '@/lib/seo'
import { siteCopy } from '@/lib/site-copy'

type HomeProps = {
  searchParams: Promise<{ lang?: string | string[] }>
}

export async function generateMetadata({ searchParams }: HomeProps): Promise<Metadata> {
  const sp = await searchParams
  const explicitLang = parseLangParam(sp.lang)
  const locale = await resolveLocale(sp.lang)
  const { title, description } = siteCopy[locale]
  const alternates = buildAlternates('/', explicitLang)

  return {
    title,
    description,
    alternates,
    openGraph: {
      title,
      description,
      type: 'website',
      url: alternates.canonical,
      locale,
    },
  }
}

export default async function Home({ searchParams }: HomeProps) {
  const sp = await searchParams
  const locale = await resolveLocale(sp.lang)

  return (
    <>
      <FoxIntro />
      <main lang={locale} className="min-h-screen">
        <Hero locale={locale} />
        <WebProjects locale={locale} />
        <Apps locale={locale} />
        <Features locale={locale} />
        <About locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  )
}
