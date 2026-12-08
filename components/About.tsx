import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { Locale } from '@/lib/i18n'
import { aboutCopy } from './home-copy'

export default function About({ locale }: { locale: Locale }) {
  const copy = aboutCopy[locale]

  return (
    <section id="nosotros" aria-labelledby="about-title" className="site-shell site-section">
      <div className="grid gap-4 md:grid-cols-[minmax(12rem,1fr)_2fr] md:gap-10">
        <h2 id="about-title" className="section-heading">{copy.title.join(' ')}</h2>
        <div>
          <p className="section-intro">{copy.introduction}</p>
          <p className="section-intro mt-3">{copy.mission}</p>
          <Link href="/cv" className="action-link mt-4 text-sm">
            {copy.founderLink}
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
