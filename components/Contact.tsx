import { Mail } from 'lucide-react'
import type { Locale } from '@/lib/i18n'
import { contactCopy } from './home-copy'

export default function Contact({ locale }: { locale: Locale }) {
  const copy = contactCopy[locale]

  return (
    <section id="contacto" aria-labelledby="contact-title" className="site-shell site-section">
      <h2 id="contact-title" className="section-heading">{copy.title}</h2>
      <p className="section-intro mt-3">{copy.introduction}</p>
      <a href="mailto:wildfoxsuport@gmail.com" className="action-link mt-3 break-all">
        <Mail aria-hidden="true" size={18} className="shrink-0" />
        wildfoxsuport@gmail.com
      </a>
      <p className="mt-1 text-sm text-site-muted">{copy.replyTime}</p>
    </section>
  )
}
