import { readFile } from 'fs/promises'
import path from 'path'
import type { Metadata } from 'next'
import { getLocale } from '@/lib/i18n-server'
import { SITE_URL } from '@/lib/seo'

const messages = {
  en: {
    title: 'App information',
    description: 'Information about the app',
    notFound: 'App not found',
    package: 'Package',
    open: 'Open in Google Play',
    note: 'This reference page helps search engines index the app.',
  },
  fr: {
    title: 'Informations sur l’application',
    description: 'Informations sur l’application',
    notFound: 'Application introuvable',
    package: 'Nom du package',
    open: 'Ouvrir sur Google Play',
    note: 'Cette page de référence aide les moteurs de recherche à indexer l’application.',
  },
  de: {
    title: 'App-Informationen',
    description: 'Informationen zur App',
    notFound: 'App nicht gefunden',
    package: 'Paketname',
    open: 'In Google Play öffnen',
    note: 'Diese Referenzseite hilft Suchmaschinen, die App zu indexieren.',
  },
  it: {
    title: 'Informazioni sull’app',
    description: 'Informazioni sull’app',
    notFound: 'App non trovata',
    package: 'Nome del pacchetto',
    open: 'Apri in Google Play',
    note: 'Questa pagina di riferimento aiuta i motori di ricerca a indicizzare l’app.',
  },
  pt: {
    title: 'Informações do aplicativo',
    description: 'Informações sobre o aplicativo',
    notFound: 'Aplicativo não encontrado',
    package: 'Nome do pacote',
    open: 'Abrir no Google Play',
    note: 'Esta página de referência ajuda os mecanismos de busca a indexar o aplicativo.',
  },
  es: {
    title: 'Información de la app',
    description: 'Información sobre la app',
    notFound: 'App no encontrada',
    package: 'Paquete',
    open: 'Abrir en Google Play',
    note: 'Esta página de referencia ayuda a los motores de búsqueda a indexar la app.',
  },
}

type Props = {
  params: Promise<{ id: string }>
}

async function hasApp(id: string) {
  try {
    const p = path.join(process.cwd(), 'data', 'apps-list.json')
    const raw = await readFile(p, 'utf-8')
    const apps = JSON.parse(raw) as string[]
    return apps.includes(id)
  } catch {
    return false
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const copy = messages[await getLocale()]
  if (!await hasApp(id)) return { title: `${copy.notFound} - WildFoxy Studios` }

  return {
    title: `${copy.title} · ${id} — WildFoxy Studios`,
    description: `${copy.description} ${id}`,
    alternates: { canonical: `${SITE_URL}/apps/${id}` },
  }
}

export default async function Page({ params }: Props) {
  const { id } = await params
  const copy = messages[await getLocale()]
  if (!await hasApp(id)) {
    return (
      <main className="max-w-3xl mx-auto px-6 py-24">
        <h1 className="text-2xl font-bold">{copy.notFound}</h1>
      </main>
    )
  }

  return (
    <main className="max-w-3xl mx-auto px-6 py-24">
      <h1 className="text-2xl font-bold">{copy.title}</h1>
      <dl className="mt-2">
        <dt className="font-semibold">{copy.package}</dt>
        <dd>{id}</dd>
      </dl>
      <p className="mt-4">
        <a href={`https://play.google.com/store/apps/details?id=${id}`} className="text-site-accent underline">
          {copy.open}
        </a>
      </p>
      <p className="mt-6 text-sm text-site-muted">{copy.note}</p>
    </main>
  )
}
