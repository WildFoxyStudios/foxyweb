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
    title: ['About', 'me'],
    introduction: 'I’m Sandy Javier Echevarria Montenegro, a software engineer. WildFoxy Studios is my independent studio, where I design and build Android apps and web platforms end to end.',
    mission: 'I build apps that solve everyday problems, with a focus on user experience, performance and privacy. I believe technology should be simple, powerful and accessible.',
    founderLink: 'View my portfolio & CV',
  },
  fr: {
    title: ['À propos de', 'moi'],
    introduction: 'Je suis Sandy Javier Echevarria Montenegro, ingénieur logiciel. WildFoxy Studios est mon studio indépendant, où je conçois et développe de bout en bout des applications Android et des plateformes web.',
    mission: 'Je crée des applications qui répondent aux besoins du quotidien en privilégiant l’expérience utilisateur, les performances et la confidentialité. Pour moi, la technologie doit être simple, puissante et accessible.',
    founderLink: 'Voir mon portfolio et mon CV',
  },
  de: {
    title: ['Über', 'mich'],
    introduction: 'Ich bin Sandy Javier Echevarria Montenegro, Softwareentwickler. WildFoxy Studios ist mein unabhängiges Studio, in dem ich Android-Apps und Webplattformen von Anfang bis Ende konzipiere und entwickle.',
    mission: 'Ich entwickle Apps für den Alltag und lege Wert auf Benutzerfreundlichkeit, Leistung und Datenschutz. Technologie soll einfach, leistungsstark und für alle zugänglich sein.',
    founderLink: 'Mein Portfolio & meinen Lebenslauf ansehen',
  },
  it: {
    title: ['Chi', 'sono'],
    introduction: 'Sono Sandy Javier Echevarria Montenegro, ingegnere del software. WildFoxy Studios è il mio studio indipendente, dove progetto e sviluppo dall’inizio alla fine app Android e piattaforme web.',
    mission: 'Creo app che risolvono problemi quotidiani, con attenzione all’esperienza utente, alle prestazioni e alla privacy. Credo che la tecnologia debba essere semplice, potente e accessibile.',
    founderLink: 'Vedi il mio portfolio e CV',
  },
  pt: {
    title: ['Sobre', 'mim'],
    introduction: 'Sou Sandy Javier Echevarria Montenegro, engenheiro de software. A WildFoxy Studios é o meu estúdio independente, onde projeto e desenvolvo apps Android e plataformas web de ponta a ponta.',
    mission: 'Crio apps para resolver problemas do dia a dia, com atenção à experiência do usuário, ao desempenho e à privacidade. Acredito que a tecnologia deve ser simples, poderosa e acessível.',
    founderLink: 'Ver meu portfólio e CV',
  },
  es: {
    title: ['Sobre', 'mí'],
    introduction: 'Soy Sandy Javier Echevarria Montenegro, ingeniero de software. WildFoxy Studios es mi estudio independiente, donde diseño y desarrollo de principio a fin apps Android y plataformas web.',
    mission: 'Desarrollo aplicaciones que resuelven problemas reales del día a día, con un enfoque en la experiencia de usuario, el rendimiento y la privacidad. Creo que la tecnología debe ser simple, potente y accesible.',
    founderLink: 'Ver mi portafolio y CV',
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
      ['Security and privacy', 'The app does not share data with third parties. Your privacy comes first.'],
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
      ['Sécurité et confidentialité', 'L’application ne partage pas vos données avec des tiers. Votre vie privée passe avant tout.'],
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
      ['Sicherheit und Datenschutz', 'Die App gibt keine Daten an Dritte weiter. Ihre Privatsphäre hat Vorrang.'],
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
      ['Sicurezza e privacy', 'L’app non condivide dati con terze parti. La tua privacy viene prima di tutto.'],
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
      ['Segurança e privacidade', 'O app não compartilha dados com terceiros. Sua privacidade vem em primeiro lugar.'],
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
      ['Seguridad y privacidad', 'La app no comparte datos con terceros. Tu privacidad es lo primero.'],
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
    introduction: 'Email me for app support, feedback, projects or job opportunities.',
    replyTime: 'I reply within 24–48 hours.',
  },
  fr: {
    title: 'Contact',
    introduction: 'Écrivez-moi pour obtenir de l’aide, partager vos suggestions ou discuter d’un projet ou d’une offre d’emploi.',
    replyTime: 'Je réponds sous 24 à 48 heures.',
  },
  de: {
    title: 'Kontakt',
    introduction: 'Schreib mir bei Fragen zu meinen Apps, für Feedback, Projekt- oder Jobanfragen.',
    replyTime: 'Ich antworte innerhalb von 24 bis 48 Stunden.',
  },
  it: {
    title: 'Contatti',
    introduction: 'Scrivimi per assistenza con le app, suggerimenti, progetti od opportunità di lavoro.',
    replyTime: 'Rispondo entro 24–48 ore.',
  },
  pt: {
    title: 'Contato',
    introduction: 'Escreva para mim se precisar de suporte, quiser dar sugestões ou conversar sobre um projeto ou uma vaga.',
    replyTime: 'Respondo em até 48 horas.',
  },
  es: {
    title: 'Contacto',
    introduction: 'Escríbeme si necesitas ayuda con una app, quieres compartir una sugerencia o hablar de un proyecto o una oferta de trabajo.',
    replyTime: 'Respondo en 24–48 horas.',
  },
} satisfies Record<Locale, ContactCopy>

type ProjectsCopy = {
  title: readonly [lead: string, emphasis: string]
  visit: string
  cruisingNow: string
  foxyAds: string
  uniconverter: string
}

export const projectsCopy = {
  en: {
    title: ['Web', 'projects'],
    visit: 'Visit site',
    cruisingNow: 'A social app for gay, bi, trans, and queer men. Meet people nearby, chat instantly, and explore places and events on a 3D map.',
    foxyAds: 'A classifieds marketplace for buying and selling secondhand goods, vehicles, and property. Post listings for free and contact other users directly.',
    uniconverter: 'A private multimedia workstation in the browser. Convert and edit video, audio, PDF and image files. Everything runs on your device, so your files are never uploaded.',
  },
  fr: {
    title: ['Projets', 'web'],
    visit: 'Visiter le site',
    cruisingNow: 'Une application sociale pour les hommes gays, bi, trans et queers. Rencontrez des gens près de chez vous, discutez et explorez des lieux et des événements sur une carte 3D.',
    foxyAds: 'Un site de petites annonces pour acheter et vendre des objets d’occasion, des véhicules et des biens immobiliers. Publiez gratuitement et contactez les autres utilisateurs directement.',
    uniconverter: 'Un atelier multimédia privé dans le navigateur. Convertissez et modifiez vidéos, audio, PDF et images. Tout se fait sur votre appareil, vos fichiers ne sont jamais envoyés.',
  },
  de: {
    title: ['', 'Webprojekte'],
    visit: 'Website besuchen',
    cruisingNow: 'Eine Social-App für schwule, bi, trans und queere Männer. Lernen Sie Menschen in Ihrer Nähe kennen, chatten Sie und entdecken Sie Orte und Veranstaltungen auf einer 3D-Karte.',
    foxyAds: 'Ein Kleinanzeigenportal für gebrauchte Artikel, Fahrzeuge und Immobilien. Geben Sie kostenlos Anzeigen auf und nehmen Sie direkt Kontakt zu anderen Nutzern auf.',
    uniconverter: 'Eine private Multimedia-Werkstatt im Browser. Videos, Audio, PDFs und Bilder umwandeln und bearbeiten. Alles läuft auf Ihrem Gerät, Ihre Dateien werden nie hochgeladen.',
  },
  it: {
    title: ['Progetti', 'web'],
    visit: 'Visita il sito',
    cruisingNow: 'Un’app social per uomini gay, bi, trans e queer. Conosci persone nelle vicinanze, chatta in tempo reale ed esplora luoghi ed eventi su una mappa 3D.',
    foxyAds: 'Una piattaforma di annunci per comprare e vendere articoli usati, veicoli e immobili. Pubblica gratis e contatta direttamente gli altri utenti.',
    uniconverter: 'Una postazione multimediale privata nel browser. Converti e modifica video, audio, PDF e immagini. Tutto avviene sul tuo dispositivo e i file non vengono mai caricati.',
  },
  pt: {
    title: ['Projetos', 'web'],
    visit: 'Visitar site',
    cruisingNow: 'Um app social para homens gays, bi, trans e queer. Conheça gente perto de você, converse na hora e explore lugares e eventos em um mapa 3D.',
    foxyAds: 'Uma plataforma de classificados para comprar e vender produtos usados, veículos e imóveis. Publique anúncios grátis e fale diretamente com outros usuários.',
    uniconverter: 'Uma estação multimídia privada no navegador. Converta e edite vídeos, áudio, PDFs e imagens. Tudo roda no seu dispositivo, e seus arquivos nunca são enviados.',
  },
  es: {
    title: ['Proyectos', 'web'],
    visit: 'Visitar sitio',
    cruisingNow: 'App social para hombres gais, bi, trans y queer. Conoce gente cerca de ti, chatea al instante y explora lugares y eventos en un mapa 3D.',
    foxyAds: 'Plataforma de anuncios clasificados para comprar y vender artículos de segunda mano, vehículos e inmuebles. Publica gratis y contacta directamente con otros usuarios.',
    uniconverter: 'Estación multimedia privada en el navegador. Convierte y edita vídeo, audio, PDF e imágenes. Todo se procesa en tu dispositivo, así que tus archivos nunca se suben.',
  },
} satisfies Record<Locale, ProjectsCopy>
