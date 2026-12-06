import type { Metadata } from 'next'
import { getLocale } from '@/lib/i18n-server'

const messages = {
  en: {
    title: 'Terms of Use',
    description: 'Terms of use for the WildFoxy Studios website and apps',
    introduction: 'Welcome to WildFoxy Studios. By using this website and our apps, you agree to the following terms and conditions.',
    sections: [
      ['Use of the service', 'Our apps and content are for personal, non-commercial use unless expressly authorized. Do not engage in activities that infringe copyright or violate other laws.'],
      ['Intellectual property', 'The content of the website and our apps, including text, images and trademarks, belongs to WildFoxy Studios or its licensors. Unauthorized reproduction is prohibited.'],
      ['Limitation of liability', 'WildFoxy Studios is not liable for indirect damages, loss of data or disruptions arising from the use of the website or our apps.'],
    ],
    contact: 'Contact',
    emailIntro: 'If you have questions about these terms, email us at',
    updated: 'Last updated',
  },
  fr: {
    title: 'Conditions d’utilisation',
    description: 'Conditions d’utilisation du site et des applications de WildFoxy Studios',
    introduction: 'Bienvenue chez WildFoxy Studios. En utilisant ce site et nos applications, vous acceptez les conditions suivantes.',
    sections: [
      ['Utilisation du service', 'Sauf autorisation expresse, nos applications et contenus sont réservés à un usage personnel et non commercial. Ne vous livrez à aucune activité qui porte atteinte aux droits d’auteur ou enfreint d’autres lois.'],
      ['Propriété intellectuelle', 'Le contenu du site et des applications, y compris les textes, les images et les marques, appartient à WildFoxy Studios ou à ses concédants de licence. Toute reproduction non autorisée est interdite.'],
      ['Limitation de responsabilité', 'WildFoxy Studios ne peut être tenu responsable des dommages indirects, pertes de données ou interruptions résultant de l’utilisation du site ou des applications.'],
    ],
    contact: 'Contact',
    emailIntro: 'Pour toute question sur ces conditions, écrivez-nous à',
    updated: 'Dernière mise à jour',
  },
  de: {
    title: 'Nutzungsbedingungen',
    description: 'Nutzungsbedingungen für die Website und Apps von WildFoxy Studios',
    introduction: 'Willkommen bei WildFoxy Studios. Mit der Nutzung dieser Website und unserer Apps stimmen Sie den folgenden Bedingungen zu.',
    sections: [
      ['Nutzung des Dienstes', 'Sofern nicht ausdrücklich gestattet, sind unsere Apps und Inhalte ausschließlich für den persönlichen, nicht kommerziellen Gebrauch bestimmt. Unterlassen Sie Handlungen, die Urheberrechte oder andere Gesetze verletzen.'],
      ['Geistiges Eigentum', 'Die Inhalte der Website und der Apps, darunter Texte, Bilder und Marken, gehören WildFoxy Studios oder seinen Lizenzgebern. Die Vervielfältigung ohne Genehmigung ist untersagt.'],
      ['Haftungsbeschränkung', 'WildFoxy Studios haftet nicht für mittelbare Schäden, Datenverluste oder Unterbrechungen, die durch die Nutzung der Website oder der Apps entstehen.'],
    ],
    contact: 'Kontakt',
    emailIntro: 'Bei Fragen zu diesen Bedingungen schreiben Sie uns an',
    updated: 'Zuletzt aktualisiert',
  },
  it: {
    title: 'Condizioni d’uso',
    description: 'Condizioni d’uso del sito e delle app di WildFoxy Studios',
    introduction: 'Ti diamo il benvenuto su WildFoxy Studios. Usando questo sito e le nostre app accetti le seguenti condizioni.',
    sections: [
      ['Utilizzo del servizio', 'Le nostre app e i nostri contenuti sono destinati a un uso personale e non commerciale, salvo espressa autorizzazione. Non svolgere attività che violino il diritto d’autore o altre leggi.'],
      ['Proprietà intellettuale', 'I contenuti del sito e delle app, tra cui testi, immagini e marchi, appartengono a WildFoxy Studios o ai suoi licenzianti. La riproduzione non autorizzata è vietata.'],
      ['Limitazione di responsabilità', 'WildFoxy Studios non è responsabile di danni indiretti, perdite di dati o interruzioni derivanti dall’utilizzo del sito o delle app.'],
    ],
    contact: 'Contatti',
    emailIntro: 'Per domande su queste condizioni, scrivici a',
    updated: 'Ultimo aggiornamento',
  },
  pt: {
    title: 'Termos de Uso',
    description: 'Termos de uso do site e dos aplicativos da WildFoxy Studios',
    introduction: 'Boas-vindas à WildFoxy Studios. Ao usar este site e nossos aplicativos, você aceita os termos e condições a seguir.',
    sections: [
      ['Uso do serviço', 'Nossos aplicativos e conteúdos são destinados ao uso pessoal e não comercial, salvo autorização expressa. Não pratique atividades que violem direitos autorais ou outras leis.'],
      ['Propriedade intelectual', 'O conteúdo do site e dos aplicativos, incluindo textos, imagens e marcas, pertence à WildFoxy Studios ou a seus licenciadores. A reprodução sem autorização é proibida.'],
      ['Limitação de responsabilidade', 'A WildFoxy Studios não se responsabiliza por danos indiretos, perda de dados ou interrupções decorrentes do uso do site ou dos aplicativos.'],
    ],
    contact: 'Contato',
    emailIntro: 'Se tiver dúvidas sobre estes termos, escreva para',
    updated: 'Última atualização',
  },
  es: {
    title: 'Términos de Uso',
    description: 'Términos de uso del sitio y de las aplicaciones de WildFoxy Studios',
    introduction: 'Bienvenido a WildFoxy Studios. Al usar este sitio web y nuestras aplicaciones aceptas los siguientes términos y condiciones.',
    sections: [
      ['Uso del servicio', 'Nuestras apps y contenidos son para uso personal y no comercial, salvo autorización expresa. No realices actividades que infrinjan derechos de autor u otras leyes.'],
      ['Propiedad intelectual', 'El contenido del sitio y de las aplicaciones (textos, imágenes, marcas) pertenece a WildFoxy Studios o a sus licenciantes. Queda prohibida la reproducción no autorizada.'],
      ['Limitación de responsabilidad', 'WildFoxy Studios no será responsable por daños indirectos, pérdida de datos o interrupciones derivadas del uso del sitio o las aplicaciones.'],
    ],
    contact: 'Contacto',
    emailIntro: 'Si tienes preguntas sobre estos términos, escríbenos a',
    updated: 'Última actualización',
  },
}

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = messages[await getLocale()]
  return { title: `${title} - WildFoxy Studios`, description }
}

export default async function TermsPage() {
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
