'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { Globe, Menu, Moon, Sun, X } from 'lucide-react'
import { localeCookie, localeNames, type Locale } from '@/lib/i18n'
import { navigation, siteCopy } from '@/lib/site-copy'
import { themeCookie, type Theme } from '@/lib/theme'

function savePreference(key: string, value: string) {
  const secure = window.location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${key}=${value}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`
}

export default function Header({ locale, initialTheme }: { locale: Locale; initialTheme: Theme }) {
  const [isOpen, setIsOpen] = useState(false)
  const [theme, setTheme] = useState(initialTheme)
  const copy = siteCopy[locale]
  const nextTheme = theme === 'dark' ? 'light' : 'dark'
  const themeLabel = nextTheme === 'light' ? copy.lightTheme : copy.darkTheme
  const ThemeIcon = nextTheme === 'light' ? Sun : Moon

  function changeLanguage(language: string) {
    savePreference(localeCookie, language)
    window.location.reload()
  }

  function changeTheme() {
    document.documentElement.dataset.theme = nextTheme
    savePreference(themeCookie, nextTheme)
    setTheme(nextTheme)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--site-line)] bg-[var(--site-bg)]">
      <nav className="site-shell">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Logo */}
          <Link href="/" aria-label="WildFoxy Studios" className="flex shrink-0 items-center gap-2">
            <div className="relative h-9 w-8">
              <Image
                src="/brand/logo.webp"
                alt=""
                fill
                className="object-contain"
                unoptimized
                loading="eager"
              />
            </div>
            <span className="hidden text-base font-semibold tracking-tight min-[460px]:block">
              WildFoxy Studios
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-5 xl:flex">
            {navigation.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className="text-sm font-medium text-site-secondary hover:text-site-accent"
              >
                {copy[label]}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <label className="flex items-center gap-1.5 rounded-md border border-[var(--site-line)] px-2 text-site-secondary">
              <Globe aria-hidden="true" className="h-4 w-4" />
              <span className="sr-only">{copy.language}</span>
              <select
                value={locale}
                onChange={(event) => changeLanguage(event.currentTarget.value)}
                className="min-h-10 rounded-sm bg-[var(--site-bg)] pr-1 text-sm"
              >
                {Object.entries(localeNames).map(([code, name]) => (
                  <option key={code} value={code} lang={code}>{name}</option>
                ))}
              </select>
            </label>
            <button
              type="button"
              onClick={changeTheme}
              aria-label={themeLabel}
              title={themeLabel}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-[var(--site-line)] text-site-muted transition-colors hover:bg-site-panel hover:text-site-accent"
            >
              <ThemeIcon size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={copy.menu}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-site-secondary hover:text-site-accent xl:hidden"
            >
              {isOpen ? <X aria-hidden="true" size={24} /> : <Menu aria-hidden="true" size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div id="mobile-navigation" hidden={!isOpen} className="border-t border-[var(--site-line)] py-3 xl:hidden">
          {navigation.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setIsOpen(false)}
              className="block py-2.5 text-site-secondary hover:text-site-accent"
            >
              {copy[label]}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  )
}
