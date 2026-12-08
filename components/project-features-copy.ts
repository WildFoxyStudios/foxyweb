import type { Locale } from '@/lib/i18n'

type Feature = readonly [title: string, description: string]
type ProjectFeatures = Record<'spinBottle' | 'astra' | 'cruisingNow' | 'foxyAds' | 'uniconverter', readonly Feature[]>

export const projectFeaturesCopy = {
  en: {
    spinBottle: [
      ['Three game modes', 'Choose the intensity and play through more than 1,000 challenges.'],
      ['Player preferences', 'Add your group and set preferences for who can take part in each challenge.'],
      ['Consent and alternatives', 'The game offers an alternative when players have not both agreed to a daring challenge.'],
    ],
    astra: [
      ['Birth charts', 'Use your birth date, time and place to create a chart and share it as a PDF.'],
      ['Tarot spreads', 'Explore the 78-card deck with a daily draw, three-card spreads or the Celtic Cross.'],
      ['Offline access', 'Use the app without an account or internet connection. Your data stays on your device.'],
    ],
    cruisingNow: [
      ['People nearby', 'Discover people in your area.'],
      ['Instant chat', 'Send messages and start conversations in the app.'],
      ['3D map', 'Explore places and events on an interactive map.'],
    ],
    foxyAds: [
      ['Free listings', 'Post an ad with photos, a description and a price.'],
      ['Search by category or city', 'Find listings for property, vehicles, electronics and more.'],
      ['Direct contact', 'Reach buyers and sellers through chat, WhatsApp or by phone.'],
    ],
    uniconverter: [
      ['Video and audio tools', 'Trim, merge, convert, add subtitles, equalize and remove vocals.'],
      ['PDF toolkit', 'Merge, split, compress, protect and convert PDF files.'],
      ['Private by design', 'Files are processed in your browser and never leave your device.'],
    ],
  },
  fr: {
    spinBottle: [
      ['Trois modes de jeu', 'Choisissez le niveau d’intensité et découvrez plus de 1 000 défis.'],
      ['Préférences des joueurs', 'Ajoutez les membres du groupe et choisissez qui peut participer à chaque défi.'],
      ['Consentement et alternatives', 'Le jeu propose un autre défi si les personnes concernées n’ont pas toutes donné leur accord.'],
    ],
    astra: [
      ['Thèmes astraux', 'Créez un thème à partir de votre date, de votre heure et de votre lieu de naissance, puis partagez-le en PDF.'],
      ['Tirages de tarot', 'Explorez les 78 cartes avec le tirage du jour, le tirage à trois cartes ou la croix celtique.'],
      ['Accès hors ligne', 'Utilisez l’application sans compte ni connexion Internet. Vos données restent sur votre appareil.'],
    ],
    cruisingNow: [
      ['Personnes à proximité', 'Découvrez des personnes dans votre région.'],
      ['Messagerie instantanée', 'Envoyez des messages et discutez dans l’application.'],
      ['Carte 3D', 'Explorez des lieux et des événements sur une carte interactive.'],
    ],
    foxyAds: [
      ['Annonces gratuites', 'Publiez une annonce avec des photos, une description et un prix.'],
      ['Recherche par catégorie ou par ville', 'Trouvez des annonces de biens immobiliers, de véhicules, d’appareils électroniques et plus encore.'],
      ['Contact direct', 'Échangez avec les acheteurs et les vendeurs par messagerie, par WhatsApp ou par téléphone.'],
    ],
    uniconverter: [
      ['Outils vidéo et audio', 'Coupez, fusionnez, convertissez, ajoutez des sous-titres, égalisez et supprimez les voix.'],
      ['Boîte à outils PDF', 'Fusionnez, divisez, compressez, protégez et convertissez vos PDF.'],
      ['Confidentiel par conception', 'Les fichiers sont traités dans votre navigateur et ne quittent jamais votre appareil.'],
    ],
  },
  de: {
    spinBottle: [
      ['Drei Spielmodi', 'Wähle die Intensität und entdecke mehr als 1.000 Herausforderungen.'],
      ['Einstellungen für Mitspielende', 'Füge deine Gruppe hinzu und lege fest, wer an den einzelnen Herausforderungen teilnehmen kann.'],
      ['Zustimmung und Alternativen', 'Das Spiel schlägt eine Alternative vor, wenn bei einer gewagten Aufgabe die gegenseitige Zustimmung fehlt.'],
    ],
    astra: [
      ['Geburtshoroskope', 'Erstelle ein Horoskop aus deinem Geburtsdatum, deiner Geburtszeit und deinem Geburtsort und teile es als PDF.'],
      ['Tarot-Legungen', 'Entdecke die 78 Karten mit einer Tageskarte, einer Drei-Karten-Legung oder dem Keltischen Kreuz.'],
      ['Offline nutzbar', 'Verwende die App ohne Konto und Internetverbindung. Deine Daten bleiben auf deinem Gerät.'],
    ],
    cruisingNow: [
      ['Leute in der Nähe', 'Entdecke Menschen in deiner Umgebung.'],
      ['Direktnachrichten', 'Sende Nachrichten und starte Unterhaltungen in der App.'],
      ['3D-Karte', 'Entdecke Orte und Veranstaltungen auf einer interaktiven Karte.'],
    ],
    foxyAds: [
      ['Kostenlose Anzeigen', 'Veröffentliche eine Anzeige mit Fotos, einer Beschreibung und einem Preis.'],
      ['Suche nach Kategorie oder Stadt', 'Finde Anzeigen für Immobilien, Fahrzeuge, Elektronik und mehr.'],
      ['Direkter Kontakt', 'Kontaktiere Käufer und Verkäufer per Chat, WhatsApp oder Telefon.'],
    ],
    uniconverter: [
      ['Video- und Audiotools', 'Schneiden, zusammenfügen, umwandeln, Untertitel hinzufügen, entzerren und Gesang entfernen.'],
      ['PDF-Werkzeuge', 'PDFs zusammenfügen, teilen, komprimieren, schützen und umwandeln.'],
      ['Privat von Grund auf', 'Dateien werden im Browser verarbeitet und verlassen nie Ihr Gerät.'],
    ],
  },
  it: {
    spinBottle: [
      ['Tre modalità di gioco', 'Scegli il livello di intensità e prova oltre 1.000 sfide.'],
      ['Preferenze dei giocatori', 'Aggiungi i partecipanti e imposta chi può prendere parte a ciascuna sfida.'],
      ['Consenso e alternative', 'Il gioco propone una sfida alternativa quando manca il consenso reciproco.'],
    ],
    astra: [
      ['Temi natali', 'Crea un tema con data, ora e luogo di nascita e condividilo in PDF.'],
      ['Stese di tarocchi', 'Esplora le 78 carte con la carta del giorno, la stesa a tre carte o la croce celtica.'],
      ['Accesso offline', 'Usa l’app senza account né connessione Internet. I tuoi dati restano sul dispositivo.'],
    ],
    cruisingNow: [
      ['Persone nelle vicinanze', 'Scopri chi si trova nella tua zona.'],
      ['Chat istantanea', 'Invia messaggi e avvia conversazioni nell’app.'],
      ['Mappa 3D', 'Esplora luoghi ed eventi su una mappa interattiva.'],
    ],
    foxyAds: [
      ['Annunci gratuiti', 'Pubblica un annuncio con foto, descrizione e prezzo.'],
      ['Ricerca per categoria o città', 'Trova annunci di immobili, veicoli, elettronica e altro ancora.'],
      ['Contatto diretto', 'Contatta acquirenti e venditori via chat, WhatsApp o telefono.'],
    ],
    uniconverter: [
      ['Strumenti video e audio', 'Taglia, unisci, converti, aggiungi sottotitoli, equalizza e rimuovi la voce.'],
      ['Strumenti PDF', 'Unisci, dividi, comprimi, proteggi e converti i PDF.'],
      ['Privacy by design', 'I file vengono elaborati nel browser e non lasciano mai il tuo dispositivo.'],
    ],
  },
  pt: {
    spinBottle: [
      ['Três modos de jogo', 'Escolha o nível de intensidade e experimente mais de 1.000 desafios.'],
      ['Preferências dos jogadores', 'Adicione o grupo e defina quem pode participar de cada desafio.'],
      ['Consentimento e alternativas', 'O jogo oferece um desafio alternativo quando não há consentimento mútuo.'],
    ],
    astra: [
      ['Mapas astrais', 'Crie um mapa com a data, a hora e o local de nascimento e compartilhe em PDF.'],
      ['Tiragens de tarô', 'Explore as 78 cartas com a carta do dia, a tiragem de três cartas ou a cruz celta.'],
      ['Acesso offline', 'Use o app sem conta nem conexão à internet. Seus dados ficam no dispositivo.'],
    ],
    cruisingNow: [
      ['Pessoas por perto', 'Conheça pessoas na sua região.'],
      ['Chat em tempo real', 'Envie mensagens e comece conversas no app.'],
      ['Mapa 3D', 'Explore lugares e eventos em um mapa interativo.'],
    ],
    foxyAds: [
      ['Anúncios grátis', 'Publique um anúncio com fotos, descrição e preço.'],
      ['Busca por categoria ou cidade', 'Encontre anúncios de imóveis, veículos, eletrônicos e muito mais.'],
      ['Contato direto', 'Fale com compradores e vendedores pelo chat, WhatsApp ou telefone.'],
    ],
    uniconverter: [
      ['Ferramentas de vídeo e áudio', 'Corte, junte, converta, adicione legendas, equalize e remova vozes.'],
      ['Ferramentas de PDF', 'Junte, divida, comprima, proteja e converta PDFs.'],
      ['Privacidade desde o início', 'Os arquivos são processados no navegador e nunca saem do seu dispositivo.'],
    ],
  },
  es: {
    spinBottle: [
      ['Tres modos de juego', 'Elige el nivel de intensidad y prueba más de 1.000 retos.'],
      ['Preferencias de los jugadores', 'Añade a tu grupo y configura quién puede participar en cada reto.'],
      ['Consentimiento y alternativas', 'El juego ofrece otro reto cuando no hay consentimiento mutuo para una prueba atrevida.'],
    ],
    astra: [
      ['Cartas natales', 'Crea una carta con tu fecha, hora y lugar de nacimiento y compártela en PDF.'],
      ['Tiradas de tarot', 'Explora las 78 cartas con la carta del día, la tirada de tres cartas o la Cruz Celta.'],
      ['Acceso sin conexión', 'Usa la app sin cuenta ni conexión a internet. Tus datos se quedan en tu dispositivo.'],
    ],
    cruisingNow: [
      ['Gente cerca de ti', 'Descubre personas de tu zona.'],
      ['Chat instantáneo', 'Envía mensajes e inicia conversaciones en la app.'],
      ['Mapa 3D', 'Explora lugares y eventos en un mapa interactivo.'],
    ],
    foxyAds: [
      ['Anuncios gratuitos', 'Publica un anuncio con fotos, descripción y precio.'],
      ['Búsqueda por categoría o ciudad', 'Encuentra anuncios de inmuebles, vehículos, electrónica y más.'],
      ['Contacto directo', 'Habla con compradores y vendedores por chat, WhatsApp o teléfono.'],
    ],
    uniconverter: [
      ['Vídeo y audio', 'Corta, une, convierte, añade subtítulos, ecualiza y elimina voces.'],
      ['Herramientas PDF', 'Une, divide, comprime, protege y convierte archivos PDF.'],
      ['Privacidad por diseño', 'Los archivos se procesan en tu navegador y nunca salen de tu dispositivo.'],
    ],
  },
} satisfies Record<Locale, ProjectFeatures>
