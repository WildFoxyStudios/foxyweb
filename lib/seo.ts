import { localeNames, matchLocale, type Locale } from './i18n'

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://wildfoxy.vercel.app'

export const ALL_LOCALES = Object.keys(localeNames) as Locale[]

export function parseLangParam(param?: string | string[]): Locale | undefined {
  const raw = Array.isArray(param) ? param[0] : param
  return raw ? matchLocale(raw) : undefined
}

export function buildAlternates(pathname: string, explicitLang?: Locale) {
  const cleanPath = pathname === '/' ? '' : pathname
  const baseUrl = `${SITE_URL}${cleanPath || '/'}`
  const languages: Record<string, string> = {
    'x-default': baseUrl,
  }
  for (const loc of ALL_LOCALES) {
    languages[loc] = `${SITE_URL}${cleanPath || '/'}?lang=${loc}`
  }

  return {
    canonical: explicitLang ? `${SITE_URL}${cleanPath || '/'}?lang=${explicitLang}` : baseUrl,
    languages,
  }
}
