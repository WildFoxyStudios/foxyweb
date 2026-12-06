import type { Locale } from '@/lib/i18n'

type MessagePair = readonly [title: string, description: string]

type AboutCopy = {
  title: readonly [lead: string, emphasis: string]
  introduction: string
  mission: string
  values: readonly [MessagePair, MessagePair, MessagePair, MessagePair]
}

export const aboutCopy = {
  en: {
    title: ['About', 'us'],
    introduction: 'WildFoxy Studios is an independent mobile app studio building useful, accessible tools for Android users.',
    mission: 'We build apps that solve everyday problems, with a focus on user experience, performance, and privacy. We believe technology should be simple, powerful, and accessible.',
    values: [
      ['User-focused', 'We make every decision with you in mind.'],
      ['Quality code', 'Optimized, efficient apps.'],
      ['Continuous improvement', 'We keep improving our apps and adding features.'],
      ['Passion for our work', 'We build our apps with care and dedication.'],
    ],
  },
  fr: {
    title: ['À propos de', 'nous'],
    introduction: 'WildFoxy Studios est un studio indépendant qui développe des outils mobiles utiles et accessibles pour Android.',
    mission: 'Nous créons des applications qui répondent aux besoins du quotidien en privilégiant l’expérience utilisateur, les performances et la confidentialité. Pour nous, la technologie doit être simple, puissante et accessible.',
    values: [
      ['À l’écoute des utilisateurs', 'Nous pensons à vous à chaque décision.'],
      ['Un code de qualité', 'Des applications optimisées et efficaces.'],
      ['Une amélioration continue', 'Nous améliorons nos applications et ajoutons des fonctionnalités.'],
      ['Le goût du travail bien fait', 'Nous développons nos applications avec soin et passion.'],
    ],
  },
  de: {
    title: ['Über', 'uns'],
    introduction: 'WildFoxy Studios ist ein unabhängiges Studio für mobile Apps, das nützliche und zugängliche Tools für Android entwickelt.',
    mission: 'Wir entwickeln Apps für den Alltag und legen Wert auf Benutzerfreundlichkeit, Leistung und Datenschutz. Technologie soll einfach, leistungsstark und für alle zugänglich sein.',
    values: [
      ['Nutzer im Mittelpunkt', 'Bei jeder Entscheidung denken wir an Sie.'],
      ['Hochwertiger Code', 'Optimierte und effiziente Apps.'],
      ['Stetige Weiterentwicklung', 'Wir verbessern unsere Apps und ergänzen neue Funktionen.'],
      ['Leidenschaft für unsere Arbeit', 'Wir entwickeln unsere Apps mit Sorgfalt und Engagement.'],
    ],
  },
  it: {
    title: ['Chi', 'siamo'],
    introduction: 'WildFoxy Studios è uno studio indipendente che sviluppa strumenti mobili utili e accessibili per chi usa Android.',
    mission: 'Creiamo app che risolvono problemi quotidiani, con attenzione all’esperienza utente, alle prestazioni e alla privacy. Crediamo che la tecnologia debba essere semplice, potente e accessibile.',
    values: [
      ['Utenti al centro', 'Prendiamo ogni decisione pensando a te.'],
      ['Codice di qualità', 'App ottimizzate ed efficienti.'],
      ['Miglioramento continuo', 'Miglioriamo le app e aggiungiamo nuove funzionalità.'],
      ['Passione per il nostro lavoro', 'Sviluppiamo le nostre app con cura e dedizione.'],
    ],
  },
  pt: {
    title: ['Sobre', 'nós'],
    introduction: 'WildFoxy Studios é um estúdio independente que cria ferramentas móveis úteis e acessíveis para quem usa Android.',
    mission: 'Criamos apps para resolver problemas do dia a dia, com atenção à experiência do usuário, ao desempenho e à privacidade. Acreditamos que a tecnologia deve ser simples, poderosa e acessível.',
    values: [
      ['Foco no usuário', 'Tomamos cada decisão pensando em você.'],
      ['Código de qualidade', 'Apps otimizados e eficientes.'],
      ['Melhoria contínua', 'Aprimoramos nossos apps e adicionamos novos recursos.'],
      ['Paixão pelo que fazemos', 'Desenvolvemos nossos apps com cuidado e dedicação.'],
    ],
  },
  es: {
    title: ['Sobre', 'nosotros'],
    introduction: 'WildFoxy Studios es un estudio independiente de desarrollo de aplicaciones móviles enfocado en crear herramientas útiles y accesibles para todos los usuarios de Android.',
    mission: 'Nuestra misión es desarrollar aplicaciones que resuelvan problemas reales del día a día, con un enfoque en la experiencia del usuario, el rendimiento y la privacidad. Creemos que la tecnología debe ser simple, potente y accesible.',
    values: [
      ['Enfocados en el usuario', 'Cada decisión se toma pensando en ti.'],
      ['Código de calidad', 'Apps optimizadas y eficientes.'],
      ['Innovación constante', 'Siempre mejorando y añadiendo funciones.'],
      ['Pasión por lo que hacemos', 'Desarrollamos con amor y dedicación.'],
    ],
  },
} satisfies Record<Locale, AboutCopy>

type FeaturesCopy = {
  title: readonly [lead: string, emphasis: string]
  introduction: string
  items: readonly [MessagePair, MessagePair, MessagePair, MessagePair, MessagePair, MessagePair, MessagePair, MessagePair]
  downloadTitle: readonly [beforeBrand: string, afterBrand: string]
  downloadDescription: string
  downloadLink: string
}

export const featuresCopy = {
  en: {
    title: ['Key', 'features'],
    introduction: 'Foxy Downloader gives you the tools to download, save, and play your favorite videos and music.',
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
    downloadTitle: ['Ready to download', '?'],
    downloadDescription: 'Join thousands of users who keep their videos and music available whenever they need them.',
    downloadLink: 'Download for free',
  },
  fr: {
    title: ['Fonctionnalités', 'principales'],
    introduction: 'Foxy Downloader vous permet de télécharger, d’enregistrer et de lire vos vidéos et morceaux préférés.',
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
    downloadTitle: ['Prêt à télécharger', ' ?'],
    downloadDescription: 'Rejoignez les milliers de personnes qui gardent leurs vidéos et leur musique à portée de main.',
    downloadLink: 'Télécharger gratuitement',
  },
  de: {
    title: ['Die wichtigsten', 'Funktionen'],
    introduction: 'Mit Foxy Downloader können Sie Ihre Lieblingsvideos und -musik herunterladen, speichern und abspielen.',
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
    downloadTitle: ['Bereit für den Download von', '?'],
    downloadDescription: 'Wie Tausende andere Nutzer können Sie Ihre Videos und Musik jederzeit griffbereit haben.',
    downloadLink: 'Kostenlos herunterladen',
  },
  it: {
    title: ['Funzionalità', 'principali'],
    introduction: 'Con Foxy Downloader puoi scaricare, salvare e riprodurre i tuoi video e la tua musica preferiti.',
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
    downloadTitle: ['Vuoi scaricare', '?'],
    downloadDescription: 'Unisciti alle migliaia di persone che tengono i propri video e la propria musica sempre a portata di mano.',
    downloadLink: 'Scarica gratis',
  },
  pt: {
    title: ['Principais', 'recursos'],
    introduction: 'Com o Foxy Downloader, você pode baixar, salvar e reproduzir seus vídeos e músicas favoritos.',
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
    downloadTitle: ['Quer baixar o', '?'],
    downloadDescription: 'Junte-se a milhares de pessoas que mantêm seus vídeos e músicas sempre à mão.',
    downloadLink: 'Baixar grátis',
  },
  es: {
    title: ['Características', 'destacadas'],
    introduction: 'Foxy Downloader está diseñado con las mejores características para ofrecerte una experiencia única.',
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
    downloadTitle: ['¿Listo para descargar', '?'],
    downloadDescription: 'Únete a miles de usuarios satisfechos que ya disfrutan de la libertad de tener sus vídeos y música disponibles en cualquier momento.',
    downloadLink: 'Descargar gratis',
  },
} satisfies Record<Locale, FeaturesCopy>

type ContactCopy = {
  title: string
  introduction: string
  email: string
  emailPlaceholder: string
  support: string
  replyTime: string
  review: string
  googlePlay: string
  sent: string
  sentDescription: string
  name: string
  namePlaceholder: string
  message: string
  messagePlaceholder: string
  sending: string
  send: string
}

export const contactCopy = {
  en: {
    title: 'Contact us',
    introduction: 'Have a question, a suggestion, or just want to say hello? Fill in the form and we’ll get back to you as soon as possible.',
    email: 'Email',
    emailPlaceholder: 'you@example.com',
    support: 'Support',
    replyTime: 'We reply within 24–48 hours',
    review: 'You can also leave us a review on Google Play.',
    googlePlay: 'View on Google Play',
    sent: 'Message sent!',
    sentDescription: 'Thanks for contacting us. We’ll get back to you soon.',
    name: 'Name',
    namePlaceholder: 'Your name',
    message: 'Message',
    messagePlaceholder: 'Write your message here…',
    sending: 'Sending…',
    send: 'Send message',
  },
  fr: {
    title: 'Contactez-nous',
    introduction: 'Une question, une suggestion ou simplement envie de nous dire bonjour ? Remplissez le formulaire et nous vous répondrons dès que possible.',
    email: 'Adresse e-mail',
    emailPlaceholder: 'vous@exemple.fr',
    support: 'Assistance',
    replyTime: 'Nous répondons sous 24 à 48 heures',
    review: 'Vous pouvez aussi nous laisser un avis sur Google Play.',
    googlePlay: 'Voir sur Google Play',
    sent: 'Message envoyé !',
    sentDescription: 'Merci de nous avoir contactés. Nous vous répondrons bientôt.',
    name: 'Nom',
    namePlaceholder: 'Votre nom',
    message: 'Message',
    messagePlaceholder: 'Écrivez votre message ici…',
    sending: 'Envoi en cours…',
    send: 'Envoyer le message',
  },
  de: {
    title: 'Kontakt',
    introduction: 'Haben Sie eine Frage, einen Vorschlag oder möchten Sie einfach Hallo sagen? Füllen Sie das Formular aus und wir melden uns so schnell wie möglich.',
    email: 'E-Mail',
    emailPlaceholder: 'sie@beispiel.de',
    support: 'Support',
    replyTime: 'Wir antworten innerhalb von 24–48 Stunden',
    review: 'Sie können uns auch bei Google Play bewerten.',
    googlePlay: 'Bei Google Play ansehen',
    sent: 'Nachricht gesendet!',
    sentDescription: 'Vielen Dank für Ihre Nachricht. Wir melden uns in Kürze.',
    name: 'Name',
    namePlaceholder: 'Ihr Name',
    message: 'Nachricht',
    messagePlaceholder: 'Schreiben Sie hier Ihre Nachricht…',
    sending: 'Wird gesendet…',
    send: 'Nachricht senden',
  },
  it: {
    title: 'Contattaci',
    introduction: 'Hai una domanda, un suggerimento o vuoi solo salutarci? Compila il modulo e ti risponderemo il prima possibile.',
    email: 'Email',
    emailPlaceholder: 'tu@esempio.it',
    support: 'Assistenza',
    replyTime: 'Rispondiamo entro 24–48 ore',
    review: 'Puoi anche lasciarci una recensione su Google Play.',
    googlePlay: 'Apri su Google Play',
    sent: 'Messaggio inviato!',
    sentDescription: 'Grazie per averci contattato. Ti risponderemo presto.',
    name: 'Nome',
    namePlaceholder: 'Il tuo nome',
    message: 'Messaggio',
    messagePlaceholder: 'Scrivi qui il tuo messaggio…',
    sending: 'Invio in corso…',
    send: 'Invia messaggio',
  },
  pt: {
    title: 'Fale com a gente',
    introduction: 'Tem uma pergunta, uma sugestão ou só quer dizer oi? Preencha o formulário e responderemos assim que possível.',
    email: 'E-mail',
    emailPlaceholder: 'voce@exemplo.com',
    support: 'Suporte',
    replyTime: 'Respondemos em até 48 horas',
    review: 'Você também pode deixar uma avaliação no Google Play.',
    googlePlay: 'Ver no Google Play',
    sent: 'Mensagem enviada!',
    sentDescription: 'Agradecemos pelo contato. Responderemos em breve.',
    name: 'Nome',
    namePlaceholder: 'Seu nome',
    message: 'Mensagem',
    messagePlaceholder: 'Escreva sua mensagem aqui…',
    sending: 'Enviando…',
    send: 'Enviar mensagem',
  },
  es: {
    title: 'Contáctanos',
    introduction: '¿Tienes alguna pregunta, sugerencia o simplemente quieres saludarnos? Rellena el formulario y te responderemos lo antes posible.',
    email: 'Correo electrónico',
    emailPlaceholder: 'tu@ejemplo.com',
    support: 'Soporte',
    replyTime: 'Respondemos en 24–48 horas',
    review: 'También puedes dejarnos una reseña en Google Play.',
    googlePlay: 'Ver en Google Play',
    sent: '¡Mensaje enviado!',
    sentDescription: 'Gracias por contactarnos. Te responderemos pronto.',
    name: 'Nombre',
    namePlaceholder: 'Tu nombre',
    message: 'Mensaje',
    messagePlaceholder: 'Escribe tu mensaje aquí…',
    sending: 'Enviando…',
    send: 'Enviar mensaje',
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
