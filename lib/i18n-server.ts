import { cache } from 'react'
import { cookies, headers } from 'next/headers'
import { localeCookie, negotiateLocale } from './i18n'

export const getLocale = cache(async () => {
  const [cookieStore, requestHeaders] = await Promise.all([cookies(), headers()])
  return negotiateLocale(cookieStore.get(localeCookie)?.value, requestHeaders.get('accept-language') ?? '')
})
