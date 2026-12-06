import Link from 'next/link'
import type { Locale } from '@/lib/i18n'
import { siteCopy } from '@/lib/site-copy'

export default function Footer({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale]

  return (
    <footer className="border-t border-[var(--site-line)]">
      <div className="site-shell flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 py-5 text-sm text-site-muted">
        <p>© {new Date().getFullYear()} WildFoxy Studios. {copy.rights}</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/privacy" className="leading-8 hover:text-site-ink hover:underline">{copy.privacy}</Link>
          <Link href="/terms" className="leading-8 hover:text-site-ink hover:underline">{copy.terms}</Link>
        </div>
      </div>
    </footer>
  )
}
