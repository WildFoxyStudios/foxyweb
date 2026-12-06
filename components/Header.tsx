'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { Globe, Menu, X } from 'lucide-react'
import { localeCookie, localeNames, type Locale } from '@/lib/i18n'
import { navigation, siteCopy } from '@/lib/site-copy'

export default function Header({ locale }: { locale: Locale }) {
  const [isOpen, setIsOpen] = useState(false)
  const copy = siteCopy[locale]

  function changeLanguage(language: string) {
    const secure = window.location.protocol === 'https:' ? '; Secure' : ''
    document.cookie = `${localeCookie}=${language}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`
    window.location.reload()
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Logo */}
          <Link href="/" aria-label="WildFoxy Studios" className="group flex shrink-0 items-center gap-3">
            <div className="relative w-10 h-10 transition-transform group-hover:scale-110">
              <Image
                src="/logo_fox_image.png"
                alt=""
                fill
                className="object-contain"
                priority
              />
            </div>
            <span className="text-xl font-bold gradient-text hidden sm:block">
              WildFoxy Studios
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-5 xl:flex">
            {navigation.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className="text-gray-300 hover:text-fox-orange transition-colors duration-300 text-sm font-medium"
              >
                {copy[label]}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <label className="flex items-center gap-2 rounded-lg border border-white/10 bg-fox-darker px-2 text-gray-200">
              <Globe aria-hidden="true" className="h-4 w-4" />
              <span className="sr-only">{copy.language}</span>
              <select
                value={locale}
                onChange={(event) => changeLanguage(event.currentTarget.value)}
                className="min-h-10 rounded-md bg-fox-darker pr-1 text-sm"
              >
                {Object.entries(localeNames).map(([code, name]) => (
                  <option key={code} value={code} lang={code}>{name}</option>
                ))}
              </select>
            </label>
            <button
              type="button"
              aria-label={copy.menu}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-300 transition-colors hover:text-fox-orange xl:hidden"
            >
              {isOpen ? <X aria-hidden="true" size={24} /> : <Menu aria-hidden="true" size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div id="mobile-navigation" hidden={!isOpen} className="border-t border-white/10 py-4 xl:hidden">
          {navigation.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setIsOpen(false)}
              className="block py-2 text-gray-300 hover:text-fox-orange transition-colors"
            >
              {copy[label]}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  )
}
