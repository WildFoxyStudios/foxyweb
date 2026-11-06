import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'WildFoxy Studios - Desarrolladores de Apps Móviles',
  description: 'WildFoxy Studios es un estudio de desarrollo de aplicaciones móviles. Creamos apps innovadoras y de alta calidad para Android.',
  keywords: 'WildFoxy Studios, desarrollo apps, Android, Foxy Downloader, aplicaciones móviles',
  authors: [{ name: 'WildFoxy Studios' }],
  openGraph: {
    title: 'WildFoxy Studios - Desarrolladores de Apps Móviles',
    description: 'Creamos apps innovadoras y de alta calidad para Android',
    type: 'website',
  },
  alternates: {
    canonical: 'https://wildfoxy.vercel.app',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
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
    <html lang="es">
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
