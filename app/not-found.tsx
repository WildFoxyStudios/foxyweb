import Link from 'next/link'
import { getLocale } from '@/lib/i18n-server'
import { siteCopy } from '@/lib/site-copy'

export default async function NotFound() {
  const copy = siteCopy[await getLocale()]

  return (
    <main className="mx-auto max-w-4xl px-4 py-24">
      <h1 className="mb-6 text-3xl font-bold">{copy.notFound}</h1>
      <Link href="/" className="text-site-accent underline">{copy.backHome}</Link>
    </main>
  )
}
