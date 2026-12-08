import type { Locale } from '@/lib/i18n'

type MessagePair = readonly [title: string, description: string]

type AboutCopy = {
  title: readonly [lead: string, emphasis: string]
  introduction: string
  mission: string
  founderLink: string
}

export const aboutCopy = {
  en: {
    title: ['About', 'us'],
    introduction: 'WildFoxy Studios is an independent mobile app studio founded by Sandy Javier Echevarria Montenegro, building useful, accessible tools for Android users.',
    mission: 'We build apps that solve everyday problems, with a focus on user experience, performance, and privacy. We believe technology should be simple, powerful, and accessible.',
    founderLink: 'View Sandy Javier Echevarria Montenegro’s portfolio & CV',
  },
  fr: {
    title: ['À propos de', 'nous'],
    introduction: 'WildFoxy Studios est un studio indépendant fondé par Sandy Javier Echevarria Montenegro, qui développe des outils mobiles utiles et accessibles pour Android.',
    mission: 'Nous créons des applications qui répondent aux besoins du quotidien en privilégiant l’expérience utilisateur, les performances et la confidentialité. Pour nous, la technologie doit être simple, puissante et accessible.',
    founderLink: 'Voir le portfolio et le CV de Sandy Javier Echevarria Montenegro',
  },
  de: {
    title: ['Über', 'uns'],
    introduction: 'WildFoxy Studios ist ein unabhängiges, von Sandy Javier Echevarria Montenegro gegründetes Studio für mobile Apps, das nützliche und zugängliche Tools für Android entwickelt.',
    mission: 'Wir entwickeln Apps für den Alltag und legen Wert auf Benutzerfreundlichkeit, Leistung und Datenschutz. Technologie soll einfach, leistungsstark und für alle zugänglich sein.',
    founderLink: 'Portfolio & Lebenslauf von Sandy Javier Echevarria Montenegro ansehen',
  },
  it: {
    title: ['Chi', 'siamo'],
    introduction: 'WildFoxy Studios è uno studio indipendente fondato da Sandy Javier Echevarria Montenegro che sviluppa strumenti mobili utili e accessibili per chi usa Android.',
    mission: 'Creiamo app che risolvono problemi quotidiani, con attenzione all’esperienza utente, alle prestazioni e alla privacy. Crediamo che la tecnologia debba essere semplice, potente e accessibile.',
    founderLink: 'Vedi il portfolio e il CV di Sandy Javier Echevarria Montenegro',
  },
  pt: {
    title: ['Sobre', 'nós'],
    introduction: 'WildFoxy Studios é um estúdio independente fundado por Sandy Javier Echevarria Montenegro que cria ferramentas móveis úteis e acessíveis para quem usa Android.',
    mission: 'Criamos apps para resolver problemas do dia a dia, com atenção à experiência do usuário, ao desempenho e à privacidade. Acreditamos que a tecnologia deve ser simples, poderosa e acessível.',
    founderLink: 'Ver o portfólio e o CV de Sandy Javier Echevarria Montenegro',
  },
  es: {
    title: ['Sobre', 'nosotros'],
    introduction: 'WildFoxy Studios es un estudio independiente fundado por Sandy Javier Echevarria Montenegro, enfocado en crear aplicaciones móviles y herramientas web útiles y accesibles.',
    mission: 'Nuestra misión es desarrollar aplicaciones que resuelvan problemas reales del día a día, con un enfoque en la experiencia del usuario, el rendimiento y la privacidad. Creemos que la tecnología debe ser simple, potente y accesible.',
    founderLink: 'Ver portafolio y currículum de Sandy Javier Echevarria Montenegro',
  },
} satisfies Record<Locale, AboutCopy>

type FeaturesCopy = {
  title: readonly [lead: string, emphasis: string]
  items: readonly [MessagePair, MessagePair, MessagePair, MessagePair, MessagePair, MessagePair, MessagePair, MessagePair]
}

export const featuresCopy = {
  en: {
    title: ['Key', 'features'],
    items: [
      ['HD and 4K downloads', 'Download videos in the highest available quality, from standard definition to 4K.'],
      ['MP3 converter', 'Extract audio from videos and convert it to high-quality MP3 or M4A.'],
      ['Built-in browser', 'Browse your favorite sites in the app with automatic video detection.'],
      ['Built-in ad blocker', 'Block intrusive ads, browse faster, and save mobile data.'],
      ['Fast downloads', 'The multithreaded download engine speeds up your downloads.'],
      ['SD card support', 'Save files directly to external storage to free up space.'],
      ['Built-in player', 'Play downloaded videos in the app using gesture controls.'],
      ['Security and privacy', 'We do not share data with third parties. Your privacy is our priority.'],
    ],
  },
  fr: {
    title: ['Fonctionnalités', 'principales'],
    items: [
      ['Téléchargements HD et 4K', 'Téléchargez les vidéos dans la meilleure qualité disponible, de la définition standard à la 4K.'],
      ['Convertisseur MP3', 'Extrayez le son de vos vidéos et convertissez-le en MP3 ou M4A de haute qualité.'],
      ['Navigateur intégré', 'Consultez vos sites préférés dans l’application avec la détection automatique des vidéos.'],
      ['Bloqueur de publicités', 'Bloquez les publicités intrusives, naviguez plus vite et économisez des données mobiles.'],
      ['Téléchargements rapides', 'Le moteur de téléchargement parallèle accélère vos téléchargements.'],
      ['Prise en charge des cartes SD', 'Enregistrez vos fichiers sur un support externe pour libérer de l’espace.'],
      ['Lecteur intégré', 'Lisez les vidéos téléchargées dans l’application grâce aux commandes gestuelles.'],
      ['Sécurité et confidentialité', 'Nous ne partageons pas vos données avec des tiers. Votre vie privée est notre priorité.'],
    ],
  },
  de: {
    title: ['Die wichtigsten', 'Funktionen'],
    items: [
      ['HD- und 4K-Downloads', 'Laden Sie Videos in der besten verfügbaren Qualität herunter, von Standardauflösung bis 4K.'],
      ['MP3-Konverter', 'Extrahieren Sie die Tonspur aus Videos und wandeln Sie sie in hochwertige MP3- oder M4A-Dateien um.'],
      ['Integrierter Browser', 'Öffnen Sie Ihre Lieblingsseiten direkt in der App. Videos werden automatisch erkannt.'],
      ['Integrierter Werbeblocker', 'Blockieren Sie aufdringliche Werbung, surfen Sie schneller und sparen Sie mobile Daten.'],
      ['Schnelle Downloads', 'Parallele Verbindungen beschleunigen Ihre Downloads.'],
      ['SD-Karten-Unterstützung', 'Speichern Sie Dateien direkt auf einem externen Speicher und schaffen Sie Platz.'],
      ['Integrierter Player', 'Spielen Sie heruntergeladene Videos in der App ab und steuern Sie die Wiedergabe mit Gesten.'],
      ['Sicherheit und Datenschutz', 'Wir geben keine Daten an Dritte weiter. Ihre Privatsphäre hat für uns Vorrang.'],
    ],
  },
  it: {
    title: ['Funzionalità', 'principali'],
    items: [
      ['Download in HD e 4K', 'Scarica video alla massima qualità disponibile, dalla definizione standard al 4K.'],
      ['Convertitore MP3', 'Estrai l’audio dai video e convertilo in MP3 o M4A di alta qualità.'],
      ['Browser integrato', 'Naviga sui tuoi siti preferiti direttamente dall’app, con rilevamento automatico dei video.'],
      ['Blocco degli annunci', 'Blocca gli annunci invasivi, naviga più velocemente e risparmia dati mobili.'],
      ['Download rapidi', 'Il motore di download multithread accelera lo scaricamento dei file.'],
      ['Supporto per schede SD', 'Salva i file direttamente su una memoria esterna per liberare spazio.'],
      ['Lettore integrato', 'Guarda i video scaricati nell’app con i comandi gestuali.'],
      ['Sicurezza e privacy', 'Non condividiamo dati con terze parti. La tua privacy è la nostra priorità.'],
    ],
  },
  pt: {
    title: ['Principais', 'recursos'],
    items: [
      ['Downloads em HD e 4K', 'Baixe vídeos na melhor qualidade disponível, da resolução padrão até 4K.'],
      ['Conversor de MP3', 'Extraia o áudio dos vídeos e converta-o em MP3 ou M4A de alta qualidade.'],
      ['Navegador integrado', 'Acesse seus sites favoritos no app, com detecção automática de vídeos.'],
      ['Bloqueador de anúncios', 'Bloqueie anúncios invasivos, navegue mais rápido e economize dados móveis.'],
      ['Downloads rápidos', 'O sistema de downloads usa conexões paralelas para acelerar a transferência.'],
      ['Suporte a cartões SD', 'Salve seus arquivos diretamente no armazenamento externo para liberar espaço.'],
      ['Reprodutor integrado', 'Assista aos vídeos baixados no app com controles por gestos.'],
      ['Segurança e privacidade', 'Não compartilhamos dados com terceiros. Sua privacidade é nossa prioridade.'],
    ],
  },
  es: {
    title: ['Características', 'destacadas'],
    items: [
      ['Descarga HD/4K', 'Descarga vídeos en la máxima calidad disponible, desde resoluciones estándar hasta 4K.'],
      ['Convertidor MP3', 'Extrae el audio de cualquier vídeo y conviértelo a MP3 o M4A de alta fidelidad.'],
      ['Navegador integrado', 'Navega por tus sitios favoritos directamente desde la app con detección automática de vídeos.'],
      ['AdBlock incluido', 'Elimina anuncios molestos y navega más rápido ahorrando datos móviles.'],
      ['Descargas rápidas', 'El motor de descarga multihilo acelera la descarga de archivos.'],
      ['Soporte para tarjetas SD', 'Guarda tus archivos directamente en almacenamiento externo para liberar espacio.'],
      ['Reproductor integrado', 'Mira tus vídeos descargados sin salir de la app con controles gestuales.'],
      ['Seguridad y privacidad', 'No compartimos datos con terceros. Tu privacidad es nuestra prioridad.'],
    ],
  },
} satisfies Record<Locale, FeaturesCopy>

type ContactCopy = {
  title: string
  introduction: string
  replyTime: string
}

export const contactCopy = {
  en: {
    title: 'Contact',
    introduction: 'Email us for app support, feedback or project inquiries.',
    replyTime: 'We reply within 24–48 hours.',
  },
  fr: {
    title: 'Contact',
    introduction: 'Écrivez-nous pour obtenir de l’aide, partager vos suggestions ou discuter d’un projet.',
    replyTime: 'Nous répondons sous 24 à 48 heures.',
  },
  de: {
    title: 'Kontakt',
    introduction: 'Schreib uns bei Fragen zu unseren Apps, für Feedback oder für Projektanfragen.',
    replyTime: 'Wir antworten innerhalb von 24 bis 48 Stunden.',
  },
  it: {
    title: 'Contatti',
    introduction: 'Scrivici per assistenza con le app, suggerimenti o richieste sui progetti.',
    replyTime: 'Rispondiamo entro 24–48 ore.',
  },
  pt: {
    title: 'Contato',
    introduction: 'Escreva para a gente se precisar de suporte, quiser dar sugestões ou conversar sobre um projeto.',
    replyTime: 'Respondemos em até 48 horas.',
  },
  es: {
    title: 'Contacto',
    introduction: 'Escríbenos si necesitas ayuda con una app, quieres compartir una sugerencia o hablar de un proyecto.',
    replyTime: 'Respondemos en 24–48 horas.',
  },
} satisfies Record<Locale, ContactCopy>

type ProjectsCopy = {
  title: readonly [lead: string, emphasis: string]
  visit: string
  cruisingNow: string
  foxyAds: string
}

export const projectsCopy = {
  en: {
    title: ['Web', 'projects'],
    visit: 'Visit site',
    cruisingNow: 'A social app for gay, bi, trans, and queer men. Meet people nearby, chat instantly, and explore places and events on a 3D map.',
    foxyAds: 'A classifieds marketplace for buying and selling secondhand goods, vehicles, and property. Post listings for free and contact other users directly.',
  },
  fr: {
    title: ['Projets', 'web'],
    visit: 'Visiter le site',
    cruisingNow: 'Une application sociale pour les hommes gays, bi, trans et queers. Rencontrez des gens près de chez vous, discutez et explorez des lieux et des événements sur une carte 3D.',
    foxyAds: 'Un site de petites annonces pour acheter et vendre des objets d’occasion, des véhicules et des biens immobiliers. Publiez gratuitement et contactez les autres utilisateurs directement.',
  },
  de: {
    title: ['', 'Webprojekte'],
    visit: 'Website besuchen',
    cruisingNow: 'Eine Social-App für schwule, bi, trans und queere Männer. Lernen Sie Menschen in Ihrer Nähe kennen, chatten Sie und entdecken Sie Orte und Veranstaltungen auf einer 3D-Karte.',
    foxyAds: 'Ein Kleinanzeigenportal für gebrauchte Artikel, Fahrzeuge und Immobilien. Geben Sie kostenlos Anzeigen auf und nehmen Sie direkt Kontakt zu anderen Nutzern auf.',
  },
  it: {
    title: ['Progetti', 'web'],
    visit: 'Visita il sito',
    cruisingNow: 'Un’app social per uomini gay, bi, trans e queer. Conosci persone nelle vicinanze, chatta in tempo reale ed esplora luoghi ed eventi su una mappa 3D.',
    foxyAds: 'Una piattaforma di annunci per comprare e vendere articoli usati, veicoli e immobili. Pubblica gratis e contatta direttamente gli altri utenti.',
  },
  pt: {
    title: ['Projetos', 'web'],
    visit: 'Visitar site',
    cruisingNow: 'Um app social para homens gays, bi, trans e queer. Conheça gente perto de você, converse na hora e explore lugares e eventos em um mapa 3D.',
    foxyAds: 'Uma plataforma de classificados para comprar e vender produtos usados, veículos e imóveis. Publique anúncios grátis e fale diretamente com outros usuários.',
  },
  es: {
    title: ['Proyectos', 'web'],
    visit: 'Visitar sitio',
    cruisingNow: 'App social para hombres gais, bi, trans y queer. Conoce gente cerca de ti, chatea al instante y explora lugares y eventos en un mapa 3D.',
    foxyAds: 'Plataforma de anuncios clasificados para comprar y vender artículos de segunda mano, vehículos e inmuebles. Publica gratis y contacta directamente con otros usuarios.',
  },
} satisfies Record<Locale, ProjectsCopy>
