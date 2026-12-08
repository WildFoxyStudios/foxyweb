'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ChevronDown, Globe, Menu, Moon, Sun, X } from 'lucide-react'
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
  const pathname = usePathname()
  const copy = siteCopy[locale]
  const nextTheme = theme === 'dark' ? 'light' : 'dark'
  const themeLabel = nextTheme === 'light' ? copy.lightTheme : copy.darkTheme
  const ThemeIcon = nextTheme === 'light' ? Sun : Moon

  useEffect(() => {
    if (!isOpen) return
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 80rem)')
    const closeOnDesktop = () => desktop.matches && setIsOpen(false)
    window.addEventListener('keydown', close)
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      window.removeEventListener('keydown', close)
      desktop.removeEventListener('change', closeOnDesktop)
    }
  }, [isOpen])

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
    <header className="site-header fixed inset-x-0 top-0 z-50">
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
          <div className="hidden items-center gap-4 xl:flex 2xl:gap-5">
            {navigation.map(([href, label]) => {
              const active = href === '/cv' && pathname === '/cv'
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={active ? 'nav-link text-sm font-semibold !text-site-accent' : 'nav-link text-sm font-medium'}
                >
                  {copy[label]}
                </Link>
              )
            })}
          </div>

          <div className="flex items-center gap-2">
            <div className="lang-select">
              <Globe aria-hidden="true" className="lang-select-icon" />
              <span className="lang-select-value" aria-hidden="true">
                <span className="lang-select-long">{localeNames[locale]}</span>
                <span className="lang-select-short">{locale.toUpperCase()}</span>
              </span>
              <select
                aria-label={copy.language}
                title={copy.language}
                value={locale}
                onChange={(event) => changeLanguage(event.currentTarget.value)}
              >
                {Object.entries(localeNames).map(([code, name]) => (
                  <option key={code} value={code} lang={code}>{name}</option>
                ))}
              </select>
              <ChevronDown aria-hidden="true" className="lang-select-chevron" />
            </div>
            <button
              type="button"
              onClick={changeTheme}
              aria-label={themeLabel}
              title={themeLabel}
              data-magnetic
              className="icon-button"
            >
              <ThemeIcon size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={copy.menu}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsOpen(!isOpen)}
              className="icon-button xl:hidden"
            >
              {isOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div id="mobile-navigation" hidden={!isOpen} className="border-t border-[var(--site-line)] py-2 xl:hidden">
          {navigation.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setIsOpen(false)}
              className="nav-link flex min-h-11 items-center"
            >
              {copy[label]}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  )
}
