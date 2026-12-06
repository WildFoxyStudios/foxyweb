import type { Metadata } from 'next'
import { getLocale } from '@/lib/i18n-server'

const messages = {
  en: {
    title: 'Privacy Policy',
    description: 'WildFoxy Studios Privacy Policy',
    introduction: 'At WildFoxy Studios, we respect your privacy. This policy explains what data we collect, why we collect it and how we use it.',
    sections: [
      ['Information we collect', 'We may collect information you provide directly, such as emails you send to support, and public app store data (titles, descriptions, icons, ratings and install counts) to display information about our apps.'],
      ['How we use your information', 'We use this information to improve our services, display public information about our apps, respond to support requests and comply with legal obligations. We do not share personal data with unauthorized third parties unless required by law.'],
      ['Cookies and similar technologies', 'Our site may use cookies to improve your experience. You can manage cookies in your browser settings.'],
    ],
    contact: 'Contact',
    emailIntro: 'If you have questions about this policy, email us at',
    updated: 'Last updated',
  },
  fr: {
    title: 'Politique de confidentialité',
    description: 'Politique de confidentialité de WildFoxy Studios',
    introduction: 'Chez WildFoxy Studios, nous respectons votre vie privée. Cette politique explique quelles données nous recueillons, pourquoi nous les recueillons et comment nous les utilisons.',
    sections: [
      ['Informations recueillies', 'Nous pouvons recueillir les informations que vous nous communiquez directement, comme les e-mails envoyés à notre assistance, ainsi que les données publiques des boutiques d’applications (titres, descriptions, icônes, notes et nombre d’installations) pour présenter nos applications.'],
      ['Utilisation des informations', 'Nous utilisons ces informations pour améliorer nos services, présenter des informations publiques sur nos applications, répondre aux demandes d’assistance et respecter nos obligations légales. Nous ne communiquons pas de données personnelles à des tiers non autorisés, sauf si la loi l’exige.'],
      ['Cookies et technologies similaires', 'Notre site peut utiliser des cookies pour améliorer votre expérience. Vous pouvez les gérer dans les paramètres de votre navigateur.'],
    ],
    contact: 'Contact',
    emailIntro: 'Pour toute question sur cette politique, écrivez-nous à',
    updated: 'Dernière mise à jour',
  },
  de: {
    title: 'Datenschutzerklärung',
    description: 'Datenschutzerklärung von WildFoxy Studios',
    introduction: 'WildFoxy Studios respektiert Ihre Privatsphäre. In dieser Erklärung erfahren Sie, welche Daten wir erheben, warum wir sie erheben und wie wir sie verwenden.',
    sections: [
      ['Welche Informationen wir erheben', 'Wir können Informationen erheben, die Sie uns direkt bereitstellen, etwa E-Mails an unseren Support. Um unsere Apps vorzustellen, können wir außerdem öffentliche Daten aus App-Stores verwenden, etwa Titel, Beschreibungen, Symbole, Bewertungen und Installationszahlen.'],
      ['Wie wir die Informationen verwenden', 'Wir verwenden diese Informationen, um unsere Dienste zu verbessern, öffentliche App-Informationen anzuzeigen, Supportanfragen zu beantworten und gesetzliche Pflichten zu erfüllen. Wir geben personenbezogene Daten nur dann an unbefugte Dritte weiter, wenn das Gesetz dies verlangt.'],
      ['Cookies und ähnliche Technologien', 'Unsere Website kann Cookies verwenden, um Ihr Nutzererlebnis zu verbessern. Sie können Cookies in Ihren Browsereinstellungen verwalten.'],
    ],
    contact: 'Kontakt',
    emailIntro: 'Bei Fragen zu dieser Datenschutzerklärung schreiben Sie uns an',
    updated: 'Zuletzt aktualisiert',
  },
  it: {
    title: 'Informativa sulla privacy',
    description: 'Informativa sulla privacy di WildFoxy Studios',
    introduction: 'WildFoxy Studios rispetta la tua privacy. Questa informativa spiega quali dati raccogliamo, perché li raccogliamo e come li utilizziamo.',
    sections: [
      ['Informazioni che raccogliamo', 'Possiamo raccogliere le informazioni che ci fornisci direttamente, come le e-mail che invii all’assistenza, e i dati pubblici degli store di applicazioni (titoli, descrizioni, icone, valutazioni e numero di installazioni) per presentare le nostre app.'],
      ['Come utilizziamo le informazioni', 'Utilizziamo queste informazioni per migliorare i nostri servizi, mostrare informazioni pubbliche sulle app, rispondere alle richieste di assistenza e adempiere agli obblighi di legge. Non condividiamo dati personali con terzi non autorizzati, salvo quando richiesto dalla legge.'],
      ['Cookie e tecnologie simili', 'Il nostro sito può utilizzare cookie per migliorare la tua esperienza. Puoi gestirli nelle impostazioni del browser.'],
    ],
    contact: 'Contatti',
    emailIntro: 'Per domande su questa informativa, scrivici a',
    updated: 'Ultimo aggiornamento',
  },
  pt: {
    title: 'Política de Privacidade',
    description: 'Política de Privacidade da WildFoxy Studios',
    introduction: 'Na WildFoxy Studios, respeitamos a sua privacidade. Esta política explica quais dados coletamos, por que os coletamos e como os usamos.',
    sections: [
      ['Informações que coletamos', 'Podemos coletar informações que você nos fornece diretamente, como e-mails enviados ao suporte, e dados públicos das lojas de aplicativos (títulos, descrições, ícones, avaliações e número de instalações) para apresentar nossos aplicativos.'],
      ['Como usamos as informações', 'Usamos essas informações para melhorar nossos serviços, exibir informações públicas sobre os aplicativos, responder a pedidos de suporte e cumprir obrigações legais. Não compartilhamos dados pessoais com terceiros não autorizados, salvo quando exigido por lei.'],
      ['Cookies e tecnologias semelhantes', 'Nosso site pode usar cookies para melhorar a sua experiência. Você pode gerenciá-los nas configurações do navegador.'],
    ],
    contact: 'Contato',
    emailIntro: 'Se tiver dúvidas sobre esta política, escreva para',
    updated: 'Última atualização',
  },
  es: {
    title: 'Política de Privacidad',
    description: 'Política de Privacidad de WildFoxy Studios',
    introduction: 'En WildFoxy Studios respetamos tu privacidad. Esta política describe qué datos recopilamos, por qué los recopilamos y cómo los usamos.',
    sections: [
      ['Información que recopilamos', 'Podemos recopilar información que nos proporcionas directamente, como correos electrónicos cuando contactas con soporte, y datos públicos de las tiendas de aplicaciones (títulos, descripciones, iconos, valoraciones e instalaciones) para mostrar información sobre nuestras apps.'],
      ['Uso de la información', 'Utilizamos la información para mejorar nuestros servicios, mostrar información pública de las apps, responder a solicitudes de soporte y cumplir con obligaciones legales. No compartimos datos personales con terceros no autorizados salvo cuando sea necesario para cumplir la ley.'],
      ['Cookies y tecnologías similares', 'Nuestro sitio puede usar cookies para mejorar la experiencia del usuario. Puedes controlar el uso de cookies a través de la configuración de tu navegador.'],
    ],
    contact: 'Contacto',
    emailIntro: 'Si tienes preguntas sobre esta política, contáctanos en',
    updated: 'Última actualización',
  },
}

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = messages[await getLocale()]
  return { title: `${title} - WildFoxy Studios`, description }
}

export default async function PrivacyPage() {
  const locale = await getLocale()
  const copy = messages[locale]
  const lastUpdated = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' })
    .format(new Date('2025-12-16'))

  return (
    <main className="max-w-4xl mx-auto py-20 px-4">
      <h1 className="text-3xl font-bold mb-6">{copy.title}</h1>
      <p className="mb-4 text-site-muted">{copy.introduction}</p>

      {copy.sections.map(([title, body], index) => (
        <section key={title}>
          <h2 className="text-xl font-semibold mt-6 mb-2">{index + 1}. {title}</h2>
          <p className="text-site-muted mb-4">{body}</p>
        </section>
      ))}

      <section>
        <h2 className="text-xl font-semibold mt-6 mb-2">4. {copy.contact}</h2>
        <p className="text-site-muted mb-8">
          {copy.emailIntro} <a href="mailto:wildfoxsuport@gmail.com" className="text-site-accent underline">wildfoxsuport@gmail.com</a>.
        </p>
      </section>

      <p className="text-sm text-site-muted">{copy.updated} · <time dateTime="2025-12-16">{lastUpdated}</time></p>
    </main>
  )
}
