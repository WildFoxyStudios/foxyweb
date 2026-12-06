import Hero from '@/components/Hero'
import WebProjects from '@/components/WebProjects'
import Apps from '@/components/Apps'
import Features from '@/components/Features'
import About from '@/components/About'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import { getLocale } from '@/lib/i18n-server'

export const metadata = {
  alternates: { canonical: process.env.NEXT_PUBLIC_SITE_URL || 'https://wildfoxy.vercel.app' },
}

export default async function Home() {
  const locale = await getLocale()

  return (
    <>
      <main className="min-h-screen">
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
