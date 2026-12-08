import type { Locale } from './i18n'

type DirectAppId = 'fox-music' | 'wild-vpn' | 'dr-abuse'

type DirectApp = {
  id: DirectAppId
  name: string
  icon: string
  apk: string
  windows?: string
  web?: string
}

// Apps served straight from /public (not on Google Play yet).
export const directApps: DirectApp[] = [
  { id: 'fox-music', name: 'Fox Music', icon: '/catalogue/fox-music.webp', apk: '/fox_music.apk', windows: '/fox_music.exe' },
  { id: 'wild-vpn', name: 'Wild VPN', icon: '/catalogue/wild-vpn.webp', apk: '/wild_vpn.apk' },
  { id: 'dr-abuse', name: 'Dr. Abuse', icon: '/catalogue/dr-abuse.webp', apk: '/dr.abuse.apk', web: '/dr-abuse/index.html' },
]

// Play Store apps that also offer a direct APK download.
export const playApkDownloads: Record<string, string> = {
  'com.wildfoxy.astra': '/astra.apk',
}

type DirectCopy = {
  title: string
  intro: string
  beta: string
  apk: string
  windows: string
  web: string
  apps: Record<DirectAppId, { description: string; category: string }>
}

export const directCopy: Record<Locale, DirectCopy> = {
  en: {
    title: 'Direct downloads',
    intro: 'Beta apps you can install straight from this site, before they reach Google Play.',
    beta: 'Beta',
    apk: 'Download APK',
    windows: 'Windows',
    web: 'Try online',
    apps: {
      'fox-music': {
        description: 'Unlimited music streaming. Find millions of songs, build your playlists and listen without interruptions.',
        category: 'Music',
      },
      'wild-vpn': {
        description: 'Free, secure VPN powered by the VPNGate network. Protect your privacy with encryption, no logs and fast connections.',
        category: 'Tools',
      },
      'dr-abuse': {
        description: 'The legendary chatbot with a personality of its own. Get ready for witty, sarcastic replies.',
        category: 'Entertainment',
      },
    },
  },
  fr: {
    title: 'Téléchargements directs',
    intro: 'Des applications en bêta à installer directement depuis ce site, avant leur arrivée sur Google Play.',
    beta: 'Bêta',
    apk: 'Télécharger l’APK',
    windows: 'Windows',
    web: 'Essayer en ligne',
    apps: {
      'fox-music': {
        description: 'Streaming musical illimité. Des millions de titres, vos playlists et une écoute sans interruption.',
        category: 'Musique',
      },
      'wild-vpn': {
        description: 'VPN gratuit et sécurisé basé sur le réseau VPNGate. Chiffrement, aucun journal et connexions rapides.',
        category: 'Outils',
      },
      'dr-abuse': {
        description: 'Le légendaire chatbot à la personnalité bien trempée. Préparez-vous à des réponses vives et sarcastiques.',
        category: 'Divertissement',
      },
    },
  },
  de: {
    title: 'Direkte Downloads',
    intro: 'Beta-Apps, die du direkt von dieser Website installieren kannst, bevor sie auf Google Play erscheinen.',
    beta: 'Beta',
    apk: 'APK herunterladen',
    windows: 'Windows',
    web: 'Online testen',
    apps: {
      'fox-music': {
        description: 'Unbegrenztes Musikstreaming. Millionen Songs, eigene Playlists und Musik ohne Unterbrechungen.',
        category: 'Musik',
      },
      'wild-vpn': {
        description: 'Kostenloses, sicheres VPN auf Basis des VPNGate-Netzwerks. Verschlüsselung, keine Logs und schnelle Verbindungen.',
        category: 'Tools',
      },
      'dr-abuse': {
        description: 'Der legendäre Chatbot mit eigener Persönlichkeit. Mach dich auf schlagfertige, sarkastische Antworten gefasst.',
        category: 'Unterhaltung',
      },
    },
  },
  it: {
    title: 'Download diretti',
    intro: 'App in beta da installare direttamente da questo sito, prima che arrivino su Google Play.',
    beta: 'Beta',
    apk: 'Scarica l’APK',
    windows: 'Windows',
    web: 'Prova online',
    apps: {
      'fox-music': {
        description: 'Streaming musicale illimitato. Milioni di brani, le tue playlist e ascolto senza interruzioni.',
        category: 'Musica',
      },
      'wild-vpn': {
        description: 'VPN gratuita e sicura basata sulla rete VPNGate. Crittografia, nessun log e connessioni veloci.',
        category: 'Strumenti',
      },
      'dr-abuse': {
        description: 'Il leggendario chatbot con una personalità tutta sua. Preparati a risposte argute e sarcastiche.',
        category: 'Intrattenimento',
      },
    },
  },
  pt: {
    title: 'Downloads diretos',
    intro: 'Apps em beta para instalar direto deste site, antes de chegarem ao Google Play.',
    beta: 'Beta',
    apk: 'Baixar APK',
    windows: 'Windows',
    web: 'Testar online',
    apps: {
      'fox-music': {
        description: 'Streaming de música ilimitado. Milhões de músicas, suas playlists e audição sem interrupções.',
        category: 'Música',
      },
      'wild-vpn': {
        description: 'VPN gratuita e segura com a rede VPNGate. Criptografia, sem registros e conexões rápidas.',
        category: 'Ferramentas',
      },
      'dr-abuse': {
        description: 'O lendário chatbot com personalidade própria. Prepare-se para respostas espirituosas e sarcásticas.',
        category: 'Entretenimento',
      },
    },
  },
  es: {
    title: 'Descarga directa',
    intro: 'Apps en beta que puedes instalar directamente desde esta web, antes de que lleguen a Google Play.',
    beta: 'Beta',
    apk: 'Descargar APK',
    windows: 'Windows',
    web: 'Probar online',
    apps: {
      'fox-music': {
        description: 'Música en streaming ilimitada. Accede a millones de canciones, crea tus playlists y escucha sin interrupciones.',
        category: 'Música',
      },
      'wild-vpn': {
        description: 'VPN gratuita y segura con la red global de VPNGate. Protege tu privacidad con cifrado, sin registros y con conexiones rápidas.',
        category: 'Herramientas',
      },
      'dr-abuse': {
        description: 'El legendario bot de charla con personalidad propia. Prepárate para sus respuestas ingeniosas y sarcásticas.',
        category: 'Entretenimiento',
      },
    },
  },
}
