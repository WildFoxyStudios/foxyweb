import { NextResponse, type NextRequest } from 'next/server'
import { localeCookie, matchLocale } from '@/lib/i18n'

export const LOCALE_HEADER = 'x-wildfoxy-locale'

// A ?lang= link wins over the saved preference, so the menu and the page
// always speak the same language, and the choice is remembered.
export function proxy(request: NextRequest) {
  const locale = matchLocale(request.nextUrl.searchParams.get('lang') ?? '')
  if (!locale) return NextResponse.next()

  const headers = new Headers(request.headers)
  headers.set(LOCALE_HEADER, locale)
  const response = NextResponse.next({ request: { headers } })
  response.cookies.set(localeCookie, locale, { path: '/', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' })
  return response
}

export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)'],
}
