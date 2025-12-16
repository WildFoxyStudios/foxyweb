import { readFile } from 'fs/promises'
import path from 'path'

type Props = {
  params: { id: string }
}

async function getAppInfo(id: string) {
  try {
    const p = path.join(process.cwd(), 'data', 'apps-list.json')
    const raw = await readFile(p, 'utf-8')
    const apps = JSON.parse(raw) as string[]
    return apps.includes(id) ? { id } : null
  } catch {
    return null
  }
}

export async function generateMetadata({ params }: Props) {
  const info = await getAppInfo(params.id)
  if (!info) return { title: 'App - WildFoxy Studios' }
  return {
    title: `App ${params.id} — WildFoxy Studios`,
    description: `Página de información para la app ${params.id}`,
    alternates: { canonical: `https://wildfoxy.vercel.app/apps/${params.id}` },
  }
}

export default async function Page({ params }: Props) {
  const info = await getAppInfo(params.id)
  if (!info) return <div>App no encontrada</div>

  const playUrl = `https://play.google.com/store/apps/details?id=${params.id}`

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold">Información de la app</h1>
      <p className="mt-2">Paquete: {params.id}</p>
      <p className="mt-4">
        Enlace en Google Play: <a href={playUrl} className="text-blue-600 underline">Abrir en Play Store</a>
      </p>
      <p className="mt-6 text-sm text-gray-600">Esta es una página de referencia interna para ayudar en indexación.</p>
    </main>
  )
}
