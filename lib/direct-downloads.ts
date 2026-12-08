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

// Installers live in the repository's "downloads" GitHub Release, so they
// do not weigh down every deployment.
const RELEASE = 'https://github.com/WildFoxyStudios/foxyweb/releases/download/downloads'

// Apps not on Google Play yet.
export const directApps: DirectApp[] = [
  { id: 'fox-music', name: 'Fox Music', icon: '/catalogue/fox-music.webp', apk: `${RELEASE}/fox_music.apk`, windows: `${RELEASE}/fox_music.exe` },
  { id: 'wild-vpn', name: 'Wild VPN', icon: '/catalogue/wild-vpn.webp', apk: `${RELEASE}/wild_vpn.apk` },
  { id: 'dr-abuse', name: 'Dr. Abuse', icon: '/catalogue/dr-abuse.webp', apk: `${RELEASE}/dr.abuse.apk`, web: '/dr-abuse/index.html' },
]

type Feature = readonly [title: string, description: string]

type DirectCopy = {
  title: string
  intro: string
  beta: string
  apk: string
  windows: string
  web: string
  apps: Record<DirectAppId, { description: string; category: string; features: readonly Feature[] }>
}

export const directCopy: Record<Locale, DirectCopy> = {
  en: {
    title: 'Apps in development',
    intro: 'Apps I am still building. Install the beta and try them before they reach Google Play.',
    beta: 'Beta',
    apk: 'Download APK',
    windows: 'Windows',
    web: 'Try online',
    apps: {
      'fox-music': {
        description: 'Unlimited music streaming. Find millions of songs, build your playlists and listen without interruptions.',
        category: 'Music',
        features: [
          ['Unlimited streaming', 'Search and play millions of songs.'],
          ['Your playlists', 'Create and save playlists with your favourite music.'],
          ['Android and Windows', 'Install it on your phone or your computer.'],
        ],
      },
      'wild-vpn': {
        description: 'Free, secure VPN powered by the VPNGate network. Protect your privacy with encryption, no logs and fast connections.',
        category: 'Tools',
        features: [
          ['Free servers', 'Connect through the global VPNGate network at no cost.'],
          ['Encrypted connection', 'Protect your privacy, with no activity logs.'],
          ['Unblock content', 'Reach sites and content that are blocked in your region.'],
        ],
      },
      'dr-abuse': {
        description: 'The legendary chatbot with a personality of its own. Get ready for witty, sarcastic replies.',
        category: 'Entertainment',
        features: [
          ['Its own personality', 'Chat with a bot that answers with wit and sarcasm.'],
          ['Play in the browser', 'Try it online without installing anything.'],
          ['Android app', 'Install the APK to chat from your phone.'],
        ],
      },
    },
  },
  fr: {
    title: 'Applications en développement',
    intro: 'Des applications encore en cours de création. Installez la bêta et essayez-les avant leur arrivée sur Google Play.',
    beta: 'Bêta',
    apk: 'Télécharger l’APK',
    windows: 'Windows',
    web: 'Essayer en ligne',
    apps: {
      'fox-music': {
        description: 'Streaming musical illimité. Des millions de titres, vos playlists et une écoute sans interruption.',
        category: 'Musique',
        features: [
          ['Streaming illimité', 'Recherchez et écoutez des millions de titres.'],
          ['Vos playlists', 'Créez et enregistrez des playlists avec vos morceaux préférés.'],
          ['Android et Windows', 'Installez-la sur votre téléphone ou votre ordinateur.'],
        ],
      },
      'wild-vpn': {
        description: 'VPN gratuit et sécurisé basé sur le réseau VPNGate. Chiffrement, aucun journal et connexions rapides.',
        category: 'Outils',
        features: [
          ['Serveurs gratuits', 'Connectez-vous gratuitement via le réseau mondial VPNGate.'],
          ['Connexion chiffrée', 'Protégez votre vie privée, sans journal d’activité.'],
          ['Contenu débloqué', 'Accédez aux sites et contenus bloqués dans votre région.'],
        ],
      },
      'dr-abuse': {
        description: 'Le légendaire chatbot à la personnalité bien trempée. Préparez-vous à des réponses vives et sarcastiques.',
        category: 'Divertissement',
        features: [
          ['Une vraie personnalité', 'Discutez avec un bot qui répond avec esprit et sarcasme.'],
          ['Dans le navigateur', 'Essayez-le en ligne sans rien installer.'],
          ['Application Android', 'Installez l’APK pour discuter depuis votre téléphone.'],
        ],
      },
    },
  },
  de: {
    title: 'Apps in Entwicklung',
    intro: 'Apps, an denen ich noch arbeite. Installiere die Beta und teste sie, bevor sie auf Google Play erscheinen.',
    beta: 'Beta',
    apk: 'APK herunterladen',
    windows: 'Windows',
    web: 'Online testen',
    apps: {
      'fox-music': {
        description: 'Unbegrenztes Musikstreaming. Millionen Songs, eigene Playlists und Musik ohne Unterbrechungen.',
        category: 'Musik',
        features: [
          ['Unbegrenztes Streaming', 'Suche und höre Millionen Songs.'],
          ['Deine Playlists', 'Erstelle und speichere Playlists mit deiner Lieblingsmusik.'],
          ['Android und Windows', 'Installiere sie auf deinem Handy oder Computer.'],
        ],
      },
      'wild-vpn': {
        description: 'Kostenloses, sicheres VPN auf Basis des VPNGate-Netzwerks. Verschlüsselung, keine Logs und schnelle Verbindungen.',
        category: 'Tools',
        features: [
          ['Kostenlose Server', 'Verbinde dich kostenlos über das weltweite VPNGate-Netzwerk.'],
          ['Verschlüsselte Verbindung', 'Schütze deine Privatsphäre, ohne Aktivitätsprotokolle.'],
          ['Inhalte freischalten', 'Öffne Websites und Inhalte, die in deiner Region gesperrt sind.'],
        ],
      },
      'dr-abuse': {
        description: 'Der legendäre Chatbot mit eigener Persönlichkeit. Mach dich auf schlagfertige, sarkastische Antworten gefasst.',
        category: 'Unterhaltung',
        features: [
          ['Eigene Persönlichkeit', 'Chatte mit einem Bot, der schlagfertig und sarkastisch antwortet.'],
          ['Im Browser', 'Teste ihn online, ohne etwas zu installieren.'],
          ['Android-App', 'Installiere die APK und chatte vom Handy aus.'],
        ],
      },
    },
  },
  it: {
    title: 'App in sviluppo',
    intro: 'App ancora in lavorazione. Installa la beta e provale prima che arrivino su Google Play.',
    beta: 'Beta',
    apk: 'Scarica l’APK',
    windows: 'Windows',
    web: 'Prova online',
    apps: {
      'fox-music': {
        description: 'Streaming musicale illimitato. Milioni di brani, le tue playlist e ascolto senza interruzioni.',
        category: 'Musica',
        features: [
          ['Streaming illimitato', 'Cerca e ascolta milioni di brani.'],
          ['Le tue playlist', 'Crea e salva playlist con la tua musica preferita.'],
          ['Android e Windows', 'Installala sul telefono o sul computer.'],
        ],
      },
      'wild-vpn': {
        description: 'VPN gratuita e sicura basata sulla rete VPNGate. Crittografia, nessun log e connessioni veloci.',
        category: 'Strumenti',
        features: [
          ['Server gratuiti', 'Connettiti gratis tramite la rete globale VPNGate.'],
          ['Connessione crittografata', 'Proteggi la tua privacy, senza registri delle attività.'],
          ['Contenuti sbloccati', 'Accedi a siti e contenuti bloccati nella tua zona.'],
        ],
      },
      'dr-abuse': {
        description: 'Il leggendario chatbot con una personalità tutta sua. Preparati a risposte argute e sarcastiche.',
        category: 'Intrattenimento',
        features: [
          ['Personalità propria', 'Chatta con un bot che risponde con ironia e sarcasmo.'],
          ['Nel browser', 'Provalo online senza installare nulla.'],
          ['App Android', 'Installa l’APK per chattare dal telefono.'],
        ],
      },
    },
  },
  pt: {
    title: 'Apps em desenvolvimento',
    intro: 'Apps que ainda estou criando. Instale a beta e experimente antes de chegarem ao Google Play.',
    beta: 'Beta',
    apk: 'Baixar APK',
    windows: 'Windows',
    web: 'Testar online',
    apps: {
      'fox-music': {
        description: 'Streaming de música ilimitado. Milhões de músicas, suas playlists e audição sem interrupções.',
        category: 'Música',
        features: [
          ['Streaming ilimitado', 'Pesquise e ouça milhões de músicas.'],
          ['Suas playlists', 'Crie e salve playlists com suas músicas favoritas.'],
          ['Android e Windows', 'Instale no celular ou no computador.'],
        ],
      },
      'wild-vpn': {
        description: 'VPN gratuita e segura com a rede VPNGate. Criptografia, sem registros e conexões rápidas.',
        category: 'Ferramentas',
        features: [
          ['Servidores gratuitos', 'Conecte-se de graça pela rede global VPNGate.'],
          ['Conexão criptografada', 'Proteja sua privacidade, sem registros de atividade.'],
          ['Conteúdo desbloqueado', 'Acesse sites e conteúdos bloqueados na sua região.'],
        ],
      },
      'dr-abuse': {
        description: 'O lendário chatbot com personalidade própria. Prepare-se para respostas espirituosas e sarcásticas.',
        category: 'Entretenimento',
        features: [
          ['Personalidade própria', 'Converse com um bot que responde com humor e sarcasmo.'],
          ['No navegador', 'Teste online sem instalar nada.'],
          ['App Android', 'Instale o APK para conversar pelo celular.'],
        ],
      },
    },
  },
  es: {
    title: 'Apps en desarrollo',
    intro: 'Apps que todavía estoy creando. Instala la beta y pruébalas antes de que lleguen a Google Play.',
    beta: 'Beta',
    apk: 'Descargar APK',
    windows: 'Windows',
    web: 'Probar online',
    apps: {
      'fox-music': {
        description: 'Música en streaming ilimitada. Accede a millones de canciones, crea tus playlists y escucha sin interrupciones.',
        category: 'Música',
        features: [
          ['Streaming ilimitado', 'Busca y escucha millones de canciones.'],
          ['Tus playlists', 'Crea y guarda listas con tu música favorita.'],
          ['Android y Windows', 'Instálala en el móvil o en el ordenador.'],
        ],
      },
      'wild-vpn': {
        description: 'VPN gratuita y segura con la red global de VPNGate. Protege tu privacidad con cifrado, sin registros y con conexiones rápidas.',
        category: 'Herramientas',
        features: [
          ['Servidores gratuitos', 'Conéctate gratis a través de la red global de VPNGate.'],
          ['Conexión cifrada', 'Protege tu privacidad, sin registros de actividad.'],
          ['Contenido desbloqueado', 'Accede a webs y contenido bloqueados en tu región.'],
        ],
      },
      'dr-abuse': {
        description: 'El legendario bot de charla con personalidad propia. Prepárate para sus respuestas ingeniosas y sarcásticas.',
        category: 'Entretenimiento',
        features: [
          ['Personalidad propia', 'Charla con un bot que responde con ingenio y sarcasmo.'],
          ['En el navegador', 'Pruébalo online sin instalar nada.'],
          ['App para Android', 'Instala el APK para charlar desde el móvil.'],
        ],
      },
    },
  },
}
