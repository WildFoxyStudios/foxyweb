import type { Locale } from './i18n'

type HeroCopy = {
  badge: string
  description: string
  appsLink: string
  downloads: string
  published: string
  upcoming: string
}

export const heroCopy: Record<Locale, HeroCopy> = {
  en: {
    badge: 'Android app developers',
    description: 'We build innovative, high-quality mobile apps. Our goal is to create useful tools that improve your digital experience.',
    appsLink: 'Explore our apps',
    downloads: 'Downloads',
    published: 'Published apps',
    upcoming: 'More on the way',
  },
  fr: {
    badge: 'Développeurs d’applications Android',
    description: 'Nous créons des applications mobiles innovantes et de qualité. Notre objectif est de proposer des outils utiles pour améliorer votre expérience numérique.',
    appsLink: 'Découvrir nos applications',
    downloads: 'Téléchargements',
    published: 'Applications publiées',
    upcoming: 'D’autres à venir',
  },
  de: {
    badge: 'Android-App-Entwickler',
    description: 'Wir entwickeln innovative, hochwertige mobile Apps. Unser Ziel sind nützliche Werkzeuge, die deinen digitalen Alltag verbessern.',
    appsLink: 'Unsere Apps entdecken',
    downloads: 'Downloads',
    published: 'Veröffentlichte Apps',
    upcoming: 'Weitere in Planung',
  },
  it: {
    badge: 'Sviluppatori di app Android',
    description: 'Creiamo app mobili innovative e di qualità. Il nostro obiettivo è offrire strumenti utili per migliorare la tua esperienza digitale.',
    appsLink: 'Scopri le nostre app',
    downloads: 'Download',
    published: 'App pubblicate',
    upcoming: 'Altre in arrivo',
  },
  pt: {
    badge: 'Desenvolvedores de apps Android',
    description: 'Criamos apps móveis inovadores e de alta qualidade. Nosso objetivo é oferecer ferramentas úteis para melhorar sua experiência digital.',
    appsLink: 'Conheça nossos apps',
    downloads: 'Downloads',
    published: 'Apps publicados',
    upcoming: 'Mais a caminho',
  },
  es: {
    badge: 'Desarrolladores de apps Android',
    description: 'Creamos aplicaciones móviles innovadoras y de alta calidad. Nuestro objetivo es ofrecer herramientas útiles que mejoren tu experiencia digital.',
    appsLink: 'Descubre nuestras apps',
    downloads: 'Descargas',
    published: 'Apps publicadas',
    upcoming: 'Más en camino',
  },
}

type ListingCopy = {
  name: string
  description: string
  category: string
  features?: string[]
}

type CatalogueCopy = {
  titleBefore: string
  titleHighlight: string
  intro: string
  loading: string
  error: string
  refresh: string
  upcoming: string
  storeLink: string
  fallback: Record<string, ListingCopy>
}

export const catalogueCopy: Record<Locale, CatalogueCopy> = {
  en: {
    titleBefore: 'Our',
    titleHighlight: 'Apps',
    intro: 'Explore our Android apps on Google Play.',
    loading: 'Updating details from Google Play…',
    error: 'Could not load the latest app details from Google Play.',
    refresh: 'Refresh now',
    upcoming: 'Coming soon',
    storeLink: 'View on Google Play',
    fallback: {
      'com.wildfoxy.downloader': {
        name: 'Foxy – Video downloader',
        description: 'Download videos and music, convert files to MP3, and manage your downloads in a private browser.',
        category: 'Tools',
        features: ['HD and 4K downloads', 'MP3 converter', 'Built-in ad blocker', 'Simultaneous downloads'],
      },
      'com.wildfoxy.spin_bottle': {
        name: 'Spin the Bottle – Challenges',
        description: 'Play spin the bottle with three game modes and fun, cheeky challenges.',
        category: 'Board games',
      },
      'com.wildfoxy.astra': {
        name: 'Astra – Birth charts',
        description: 'Explore birth charts, astrology readings and tarot spreads.',
        category: 'Lifestyle',
      },
    },
  },
  fr: {
    titleBefore: 'Nos',
    titleHighlight: 'applications',
    intro: 'Découvrez nos applications Android sur Google Play.',
    loading: 'Mise à jour des informations depuis Google Play…',
    error: 'Impossible de récupérer les dernières informations sur Google Play.',
    refresh: 'Actualiser',
    upcoming: 'Bientôt disponible',
    storeLink: 'Voir sur Google Play',
    fallback: {
      'com.wildfoxy.downloader': {
        name: 'Foxy – Téléchargeur de vidéos',
        description: 'Téléchargez des vidéos et de la musique, convertissez vos fichiers en MP3 et gérez vos téléchargements dans un navigateur privé.',
        category: 'Outils',
        features: ['Téléchargements HD et 4K', 'Convertisseur MP3', 'Bloqueur de publicités intégré', 'Téléchargements simultanés'],
      },
      'com.wildfoxy.spin_bottle': {
        name: 'Jeu de la bouteille – Défis',
        description: 'Jouez au jeu de la bouteille avec trois modes de jeu et des défis drôles et corsés.',
        category: 'Jeux de société',
      },
      'com.wildfoxy.astra': {
        name: 'Astra – Thèmes astraux',
        description: 'Explorez les thèmes astraux, les interprétations astrologiques et les tirages de tarot.',
        category: 'Style de vie',
      },
    },
  },
  de: {
    titleBefore: 'Unsere',
    titleHighlight: 'Apps',
    intro: 'Entdecke unsere Android-Apps auf Google Play.',
    loading: 'App-Details von Google Play werden aktualisiert…',
    error: 'Die aktuellen App-Details konnten nicht von Google Play geladen werden.',
    refresh: 'Jetzt aktualisieren',
    upcoming: 'Demnächst',
    storeLink: 'Auf Google Play ansehen',
    fallback: {
      'com.wildfoxy.downloader': {
        name: 'Foxy – Video-Downloader',
        description: 'Lade Videos und Musik herunter, wandle Dateien in MP3 um und verwalte Downloads in einem privaten Browser.',
        category: 'Tools',
        features: ['HD- und 4K-Downloads', 'MP3-Konverter', 'Integrierter Werbeblocker', 'Gleichzeitige Downloads'],
      },
      'com.wildfoxy.spin_bottle': {
        name: 'Flaschendrehen – Herausforderungen',
        description: 'Spiele Flaschendrehen mit drei Spielmodi und lustigen, gewagten Aufgaben.',
        category: 'Brettspiele',
      },
      'com.wildfoxy.astra': {
        name: 'Astra – Geburtshoroskope',
        description: 'Entdecke Geburtshoroskope, astrologische Deutungen und Tarotlegungen.',
        category: 'Lifestyle',
      },
    },
  },
  it: {
    titleBefore: 'Le nostre',
    titleHighlight: 'app',
    intro: 'Scopri le nostre app Android su Google Play.',
    loading: 'Aggiornamento delle informazioni da Google Play…',
    error: 'Impossibile caricare le informazioni aggiornate da Google Play.',
    refresh: 'Aggiorna ora',
    upcoming: 'In arrivo',
    storeLink: 'Vedi su Google Play',
    fallback: {
      'com.wildfoxy.downloader': {
        name: 'Foxy – Downloader video',
        description: 'Scarica video e musica, converti i file in MP3 e gestisci i download in un browser privato.',
        category: 'Strumenti',
        features: ['Download in HD e 4K', 'Convertitore MP3', 'Blocco pubblicità integrato', 'Download simultanei'],
      },
      'com.wildfoxy.spin_bottle': {
        name: 'Gira la bottiglia – Sfide',
        description: 'Gioca a girare la bottiglia con tre modalità e sfide divertenti e audaci.',
        category: 'Giochi da tavolo',
      },
      'com.wildfoxy.astra': {
        name: 'Astra – Temi natali',
        description: 'Esplora temi natali, letture astrologiche e stese di tarocchi.',
        category: 'Stile di vita',
      },
    },
  },
  pt: {
    titleBefore: 'Nossos',
    titleHighlight: 'apps',
    intro: 'Conheça nossos apps para Android no Google Play.',
    loading: 'Atualizando informações do Google Play…',
    error: 'Não foi possível carregar as informações atualizadas do Google Play.',
    refresh: 'Atualizar agora',
    upcoming: 'Em breve',
    storeLink: 'Ver no Google Play',
    fallback: {
      'com.wildfoxy.downloader': {
        name: 'Foxy – Baixador de vídeos',
        description: 'Baixe vídeos e músicas, converta arquivos em MP3 e gerencie seus downloads em um navegador privado.',
        category: 'Ferramentas',
        features: ['Downloads em HD e 4K', 'Conversor de MP3', 'Bloqueador de anúncios integrado', 'Downloads simultâneos'],
      },
      'com.wildfoxy.spin_bottle': {
        name: 'Gire a garrafa – Desafios',
        description: 'Brinque de girar a garrafa com três modos de jogo e desafios divertidos e ousados.',
        category: 'Jogos de tabuleiro',
      },
      'com.wildfoxy.astra': {
        name: 'Astra – Mapas astrais',
        description: 'Explore mapas astrais, leituras astrológicas e tiragens de tarô.',
        category: 'Estilo de vida',
      },
    },
  },
  es: {
    titleBefore: 'Nuestras',
    titleHighlight: 'aplicaciones',
    intro: 'Descubre nuestras apps para Android en Google Play.',
    loading: 'Actualizando datos de Google Play…',
    error: 'No se pudieron cargar los datos actualizados de Google Play.',
    refresh: 'Actualizar ahora',
    upcoming: 'Próximamente',
    storeLink: 'Ver en Google Play',
    fallback: {
      'com.wildfoxy.downloader': {
        name: 'Foxy – Descargador de vídeos',
        description: 'Descarga vídeos y música, convierte archivos a MP3 y gestiona las descargas en un navegador privado.',
        category: 'Herramientas',
        features: ['Descargas en HD y 4K', 'Conversor a MP3', 'Bloqueo de anuncios integrado', 'Descargas simultáneas'],
      },
      'com.wildfoxy.spin_bottle': {
        name: 'Gira la botella – Retos',
        description: 'Juega a la botella con tres modos y retos divertidos y atrevidos.',
        category: 'Juegos de mesa',
      },
      'com.wildfoxy.astra': {
        name: 'Astra – Cartas natales',
        description: 'Explora cartas natales, lecturas astrológicas y tiradas de tarot.',
        category: 'Estilo de vida',
      },
    },
  },
}
