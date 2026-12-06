export const localeNames = {
  en: 'English',
  fr: 'Français',
  de: 'Deutsch',
  it: 'Italiano',
  pt: 'Português',
  es: 'Español',
} as const

export type Locale = keyof typeof localeNames

export const defaultLocale: Locale = 'en'
export const localeCookie = 'wildfoxy_locale'

export function matchLocale(value: string): Locale | undefined {
  const language = value.trim().toLowerCase().split('-')[0]
  if (Object.hasOwn(localeNames, language)) return language as Locale
}

export function negotiateLocale(preference?: string, acceptLanguage = ''): Locale {
  const saved = matchLocale(preference ?? '')
  if (saved) return saved

  const preferences = acceptLanguage.split(',').map((entry) => {
    const [language, ...parameters] = entry.split(';')
    const quality = parameters.map((parameter) => parameter.trim()).find((parameter) => parameter.startsWith('q='))
    return { locale: matchLocale(language), weight: quality ? Number(quality.slice(2)) : 1 }
  })

  return preferences
    .filter(({ locale, weight }) => locale && weight > 0 && weight <= 1)
    .sort((a, b) => b.weight - a.weight)[0]?.locale ?? defaultLocale
}
