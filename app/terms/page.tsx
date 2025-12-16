import React from 'react'

export const metadata = {
  title: 'Términos de Uso - WildFoxy Studios',
  description: 'Términos de uso del sitio y de las aplicaciones de WildFoxy Studios',
}

export default function TermsPage() {
  return (
    <main className="max-w-4xl mx-auto py-20 px-4">
      <h1 className="text-3xl font-bold mb-6">Términos de Uso</h1>

      <p className="mb-4 text-gray-400">
        Bienvenido a WildFoxy Studios. Al usar este sitio web y nuestras aplicaciones aceptas los siguientes términos y condiciones.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">1. Uso del servicio</h2>
      <p className="text-gray-400 mb-4">
        Nuestras apps y contenidos son para uso personal y no comercial, salvo autorización expresa. No te comprometas a realizar actividades que infrinjan derechos de autor u otras leyes.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">2. Propiedad intelectual</h2>
      <p className="text-gray-400 mb-4">
        El contenido del sitio y de las aplicaciones (textos, imágenes, marcas) pertenece a WildFoxy Studios o a sus licenciantes. Queda prohibida la reproducción no autorizada.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">3. Limitación de responsabilidad</h2>
      <p className="text-gray-400 mb-4">
        WildFoxy Studios no será responsable por daños indirectos, pérdida de datos o interrupciones derivadas del uso del sitio o las aplicaciones.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">4. Contacto</h2>
      <p className="text-gray-400 mb-8">
        Si tienes preguntas sobre estos términos, escríbenos a <a href="mailto:wildfoxsuport@gmail.com" className="text-fox-orange">wildfoxsuport@gmail.com</a>.
      </p>

      <p className="text-sm text-gray-500">Última actualización: 16 de diciembre de 2025</p>
    </main>
  )
}
