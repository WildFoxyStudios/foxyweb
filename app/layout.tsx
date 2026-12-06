import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { cookies } from 'next/headers'
import Header from '@/components/Header'
import PointerHalo from '@/components/PointerHalo'
import { getLocale } from '@/lib/i18n-server'
import { siteCopy } from '@/lib/site-copy'
import { getTheme, themeCookie } from '@/lib/theme'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = siteCopy[await getLocale()]

  return {
    title,
    description,
    authors: [{ name: 'WildFoxy Studios' }],
    openGraph: { title, description, type: 'website' },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-video-preview': -1 },
    },
    icons: { icon: '/favicon.svg', shortcut: '/favicon.svg' },
  }
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [locale, cookieStore] = await Promise.all([getLocale(), cookies()])
  const theme = getTheme(cookieStore.get(themeCookie)?.value)
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://wildfoxy.vercel.app'
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "WildFoxy Studios",
    "url": SITE_URL,
    "logo": SITE_URL + '/favicon.svg',
    "sameAs": [
      "https://wildfoxy.vercel.app"
    ]
  }
  return (
    <html lang={locale} data-theme={theme}>
      <body className={inter.className}>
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
