import Link from 'next/link'
import type { Locale } from '@/lib/i18n'
import { profile } from '@/lib/portfolio-data'
import { siteCopy } from '@/lib/site-copy'

const FOUNDED_YEAR = 2020

export default function Footer({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale]
  const currentYear = new Date().getFullYear()
  const years = currentYear > FOUNDED_YEAR ? `${FOUNDED_YEAR}–${currentYear}` : `${FOUNDED_YEAR}`

  return (
    <footer className="border-t border-[var(--site-line)]">
      <div className="site-shell flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 py-5 text-sm text-site-muted">
        <p>© {years} WildFoxy Studios. {copy.rights}</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/privacy" className="leading-8 hover:text-site-ink hover:underline">{copy.privacy}</Link>
          <Link href="/terms" className="leading-8 hover:text-site-ink hover:underline">{copy.terms}</Link>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="leading-8 hover:text-site-ink hover:underline">LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="leading-8 hover:text-site-ink hover:underline">GitHub</a>
        </div>
      </div>
    </footer>
  )
}
