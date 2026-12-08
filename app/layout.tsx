import type { Metadata } from 'next'
import { cookies } from 'next/headers'
import { introBootScript } from '@/components/FoxIntro'
import Header from '@/components/Header'
import PointerHalo from '@/components/PointerHalo'
import { getLocale } from '@/lib/i18n-server'
import { profile } from '@/lib/portfolio-data'
import { SITE_URL } from '@/lib/seo'
import { siteCopy } from '@/lib/site-copy'
import { getTheme, themeCookie } from '@/lib/theme'
import './globals.css'

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale()
  const { title, description } = siteCopy[locale]

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    authors: [
      { name: profile.name, url: `${SITE_URL}/cv` },
      { name: 'WildFoxy Studios', url: SITE_URL },
    ],
    creator: profile.name,
    publisher: 'WildFoxy Studios',
    openGraph: {
      title,
      description,
      type: 'website',
      siteName: 'WildFoxy Studios · Sandy Javier Echevarria Montenegro',
      locale,
      images: [{ url: '/brand/fox-poster.webp', width: 560, height: 560, alt: 'WildFoxy Studios' }],
    },
    twitter: {
      card: 'summary',
      title,
      description,
      images: ['/brand/fox-poster.webp'],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '48x48' },
        { url: '/brand/favicon-32.png', type: 'image/png', sizes: '32x32' },
        { url: '/brand/favicon-192.png', type: 'image/png', sizes: '192x192' },
      ],
      shortcut: '/favicon.ico',
      apple: { url: '/apple-touch-icon.png', sizes: '180x180' },
    },
  }
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [locale, cookieStore] = await Promise.all([getLocale(), cookies()])
  const theme = getTheme(cookieStore.get(themeCookie)?.value)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'WildFoxy Studios',
    url: SITE_URL,
    logo: `${SITE_URL}/brand/favicon-512.png`,
    founder: {
      '@type': 'Person',
      '@id': `${SITE_URL}/cv#javier`,
      name: profile.name,
      jobTitle: 'Software Engineer',
      url: `${SITE_URL}/cv`,
      sameAs: [profile.linkedin, profile.github],
    },
    sameAs: [
      SITE_URL,
      'https://wildfoxy.dev',
      profile.github,
      profile.linkedin,
      'https://play.google.com/store/apps/dev?id=7871941826580712309',
    ],
  }
  return (
    <html lang={locale} data-theme={theme} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introBootScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <PointerHalo />
        <Header locale={locale} initialTheme={theme} />
        {children}
      </body>
    </html>
  )
}
