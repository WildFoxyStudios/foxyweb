import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Header from '@/components/Header'
import { getLocale } from '@/lib/i18n-server'
import { siteCopy } from '@/lib/site-copy'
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
  const locale = await getLocale()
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
    <html lang={locale}>
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header locale={locale} />
        {children}
      </body>
    </html>
  )
}
