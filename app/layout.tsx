import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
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
  return (
    <html lang="es">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
