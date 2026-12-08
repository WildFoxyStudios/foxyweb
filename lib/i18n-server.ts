import { cache } from 'react'
import { cookies, headers } from 'next/headers'
import { localeCookie, matchLocale, negotiateLocale, type Locale } from './i18n'

export const getLocale = cache(async () => {
  const [cookieStore, requestHeaders] = await Promise.all([cookies(), headers()])
  const fromLink = matchLocale(requestHeaders.get('x-wildfoxy-locale') ?? '')
  if (fromLink) return fromLink
  return negotiateLocale(cookieStore.get(localeCookie)?.value, requestHeaders.get('accept-language') ?? '')
})

export async function resolveLocale(langParam?: string | string[]): Promise<Locale> {
  const raw = Array.isArray(langParam) ? langParam[0] : langParam
  const fromQuery = raw ? matchLocale(raw) : undefined
  return fromQuery ?? getLocale()
}
