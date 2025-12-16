import React from 'react'

export const metadata = {
  title: 'Política de Privacidad - WildFoxy Studios',
  description: 'Política de Privacidad de WildFoxy Studios',
}

export default function PrivacyPage() {
  return (
    <main className="max-w-4xl mx-auto py-20 px-4">
      <h1 className="text-3xl font-bold mb-6">Política de Privacidad</h1>

      <p className="mb-4 text-gray-400">
        En WildFoxy Studios respetamos tu privacidad. Esta política describe qué datos recopilamos, por qué los recopilamos y cómo los usamos.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">1. Información que recopilamos</h2>
      <p className="text-gray-400 mb-4">
        Podemos recopilar información que nos proporcionas directamente, como correos electrónicos cuando contactas con soporte, y datos públicos de las tiendas de aplicaciones (títulos, descripciones, iconos, valoraciones e instalaciones) para mostrar información sobre nuestras apps.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">2. Uso de la información</h2>
      <p className="text-gray-400 mb-4">
        Utilizamos la información para mejorar nuestros servicios, mostrar información pública de las apps, responder a solicitudes de soporte y cumplir con obligaciones legales. No compartimos datos personales con terceros no autorizados salvo cuando sea necesario para cumplir la ley.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">3. Cookies y tecnologías similares</h2>
      <p className="text-gray-400 mb-4">
        Nuestro sitio puede usar cookies para mejorar la experiencia del usuario. Puedes controlar el uso de cookies a través de la configuración de tu navegador.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">4. Contacto</h2>
      <p className="text-gray-400 mb-8">
        Si tienes preguntas sobre esta política, contáctanos en <a href="mailto:wildfoxsuport@gmail.com" className="text-fox-orange">wildfoxsuport@gmail.com</a>.
      </p>

      <p className="text-sm text-gray-500">Última actualización: 16 de diciembre de 2025</p>
    </main>
  )
}
