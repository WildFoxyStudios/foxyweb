import type { Locale } from './i18n'

type Localized = Record<Locale, string>

export const profile = {
  name: 'Sandy Javier Echevarria Montenegro',
  email: 'wildfoxsuport@gmail.com',
  whatsapp: 'https://wa.me/393338034537',
  linkedin: 'https://www.linkedin.com/in/javier-echevarria-57690639b',
  github: 'https://github.com/WildFoxyStudios',
  cv: '/cv/Javier_Echevarria_CV_EN.pdf',
  city: 'Mede, Lombardia',
  region: 'IT',
  careerStart: 2017,
}

export type ExperienceItem = {
  id: string
  company: string
  role: Localized
  start: string
  end?: string
  city?: string
  region: string
  remote?: boolean
  link?: { label: string; href: string }
  stack: string[]
  summary: Localized
  featured?: boolean
}

const softwareEngineer: Localized = {
  en: 'Software Engineer', fr: 'Ingénieur logiciel', de: 'Softwareentwickler',
  it: 'Software Engineer', pt: 'Engenheiro de software', es: 'Ingeniero de software',
}

export const experience: ExperienceItem[] = [
  {
    id: 'servicefax',
    company: 'ServiceFax',
    role: softwareEngineer,
    start: '2026-05',
    region: 'US',
    link: { label: 'myservicefax.com', href: 'https://myservicefax.com' },
    stack: ['Python', 'Django', 'REST APIs', 'Celery', 'Firebase', 'Cloud Run', 'AWS', 'OpenAI', 'Web scraping'],
    featured: true,
    summary: {
      en: 'Python backend services and REST APIs for provider search, reporting and analysis. Automated queries to external sources, asynchronous pipelines and AI-assisted risk reports.',
      fr: 'Services backend Python et API REST pour la recherche de prestataires, le reporting et l’analyse. Automatisation des requêtes vers des sources externes, pipelines asynchrones et rapports de risque assistés par IA.',
      de: 'Python-Backend-Services und REST-APIs für Anbietersuche, Reporting und Analyse. Automatisierte Abfragen externer Quellen, asynchrone Pipelines und KI-gestützte Risikoberichte.',
      it: 'Servizi backend in Python e API REST per la ricerca di fornitori, reportistica e analisi. Automazione delle query verso fonti esterne, pipeline asincrone e report di rischio assistiti dall’IA.',
      pt: 'Serviços backend em Python e APIs REST para busca de fornecedores, relatórios e análise. Automação de consultas a fontes externas, pipelines assíncronos e relatórios de risco com IA.',
      es: 'Servicios backend en Python y APIs REST para búsqueda de proveedores, informes y análisis. Automatización de consultas a fuentes externas, pipelines asíncronos e informes de riesgo asistidos por IA.',
    },
  },
  {
    id: 'kods',
    company: 'KODS.ai',
    role: softwareEngineer,
    start: '2022-11',
    end: '2026-05',
    region: 'MX',
    link: { label: 'kods.ai', href: 'https://kods.ai' },
    stack: ['Python', 'Flask', 'MongoDB', 'AWS', 'REST APIs', 'WhatsApp', 'OpenAI'],
    featured: true,
    summary: {
      en: 'Backend services and REST APIs to manage and monitor freight journeys. Data modelling in MongoDB, process automation and integrations with WhatsApp, Banxico and OpenAI/ChatGPT.',
      fr: 'Services backend et API REST pour gérer et suivre des trajets de fret. Modélisation des données dans MongoDB, automatisation des processus et intégrations avec WhatsApp, Banxico et OpenAI/ChatGPT.',
      de: 'Backend-Services und REST-APIs zur Verwaltung und Überwachung von Frachttransporten. Datenmodellierung in MongoDB, Prozessautomatisierung und Integrationen mit WhatsApp, Banxico und OpenAI/ChatGPT.',
      it: 'Servizi backend e API REST per gestire e monitorare i trasporti merci. Modellazione dei dati in MongoDB, automazione dei processi e integrazioni con WhatsApp, Banxico e OpenAI/ChatGPT.',
      pt: 'Serviços backend e APIs REST para gerenciar e monitorar viagens de carga. Modelagem de dados no MongoDB, automação de processos e integrações com WhatsApp, Banxico e OpenAI/ChatGPT.',
      es: 'Servicios backend y APIs REST para gestionar y monitorizar viajes de mercancías. Modelado de datos en MongoDB, automatización de procesos e integraciones con WhatsApp, Banxico y OpenAI/ChatGPT.',
    },
  },
  {
    id: 'inergis-ugr',
    company: 'Inergis',
    role: softwareEngineer,
    start: '2026-01',
    end: '2026-04',
    city: 'Málaga',
    region: 'ES',
    link: { label: 'diciens.ugr.es', href: 'https://diciens.ugr.es' },
    stack: ['Python', 'Django', 'PostgreSQL', 'JavaScript', 'HTML', 'CSS'],
    featured: true,
    summary: {
      en: 'Web applications, backend features, APIs and business logic for the University of Granada. Customised the Django admin and designed the database models.',
      fr: 'Applications web, fonctionnalités backend, API et logique métier pour l’Université de Grenade. Personnalisation de l’admin Django et conception des modèles de données.',
      de: 'Webanwendungen, Backend-Funktionen, APIs und Geschäftslogik für die Universität Granada. Anpassung des Django-Admins und Entwurf der Datenbankmodelle.',
      it: 'Applicazioni web, funzionalità backend, API e logica di business per l’Università di Granada. Personalizzazione dell’admin di Django e progettazione dei modelli dati.',
      pt: 'Aplicações web, funcionalidades backend, APIs e regras de negócio para a Universidade de Granada. Personalização do admin do Django e modelagem do banco de dados.',
      es: 'Aplicaciones web, funcionalidades backend, APIs y lógica de negocio para la Universidad de Granada. Personalización del admin de Django y modelado de la base de datos.',
    },
  },
  {
    id: 'inergis-uma',
    company: 'Inergis',
    role: softwareEngineer,
    start: '2023-01',
    end: '2025-09',
    city: 'Málaga',
    region: 'ES',
    link: { label: 'uma.es', href: 'https://www.uma.es' },
    stack: ['Python', 'Django', 'PostgreSQL', 'JavaScript', 'HTML', 'CSS'],
    featured: true,
    summary: {
      en: 'Modules for the University of Málaga international mobility platform: backend services, interfaces and business logic for Erasmus applications, documents and administrative workflows.',
      fr: 'Modules de la plateforme de mobilité internationale de l’Université de Malaga : services backend, interfaces et logique métier pour les candidatures Erasmus, les documents et les démarches administratives.',
      de: 'Module für die Plattform für internationale Mobilität der Universität Málaga: Backend-Services, Oberflächen und Geschäftslogik für Erasmus-Bewerbungen, Dokumente und Verwaltungsabläufe.',
      it: 'Moduli per la piattaforma di mobilità internazionale dell’Università di Malaga: servizi backend, interfacce e logica di business per candidature Erasmus, documenti e flussi amministrativi.',
      pt: 'Módulos da plataforma de mobilidade internacional da Universidade de Málaga: serviços backend, interfaces e regras de negócio para candidaturas Erasmus, documentos e fluxos administrativos.',
      es: 'Módulos de la plataforma de movilidad internacional de la Universidad de Málaga: servicios backend, interfaces y lógica de negocio para solicitudes Erasmus, documentos y trámites administrativos.',
    },
  },
  {
    id: 'cujae',
    company: 'CUJAE',
    role: {
      en: 'Programming Instructor', fr: 'Enseignant en programmation', de: 'Programmierdozent',
      it: 'Docente di programmazione', pt: 'Professor de programação', es: 'Profesor de programación',
    },
    start: '2022-01',
    end: '2023-01',
    city: 'La Habana',
    region: 'CU',
    stack: ['Java', 'C', 'C++'],
    summary: {
      en: 'Taught Java, C and C++ programming and contributed to research projects.',
      fr: 'Enseignement de la programmation en Java, C et C++ et participation à des projets de recherche.',
      de: 'Unterricht in Java-, C- und C++-Programmierung und Mitarbeit an Forschungsprojekten.',
      it: 'Insegnamento di programmazione in Java, C e C++ e partecipazione a progetti di ricerca.',
      pt: 'Ensino de programação em Java, C e C++ e participação em projetos de pesquisa.',
      es: 'Docencia de programación en Java, C y C++ y participación en proyectos de investigación.',
    },
  },
  {
    id: 'edx',
    company: 'EDX Solutions',
    role: softwareEngineer,
    start: '2021-11',
    end: '2022-11',
    region: 'MX',
    link: { label: 'mx.inboxfiscal.com', href: 'https://mx.inboxfiscal.com' },
    stack: ['Python', 'Flask', 'MongoDB', 'Postman'],
    summary: {
      en: 'Contributed to EDX Inbox for validating digital tax receipts; built Python/API tools for tax documents and data transformation scripts.',
      fr: 'Contribution à EDX Inbox pour la validation des factures électroniques ; outils Python/API pour les documents fiscaux et scripts de transformation de données.',
      de: 'Mitarbeit an EDX Inbox zur Prüfung digitaler Steuerbelege; Python-/API-Tools für Steuerdokumente und Skripte zur Datentransformation.',
      it: 'Contributo a EDX Inbox per la validazione delle ricevute fiscali digitali; strumenti Python/API per documenti fiscali e script di trasformazione dei dati.',
      pt: 'Contribuição para o EDX Inbox, de validação de notas fiscais digitais; ferramentas Python/API para documentos fiscais e scripts de transformação de dados.',
      es: 'Colaboración en EDX Inbox para validar comprobantes fiscales digitales; herramientas Python/API para documentos fiscales y scripts de transformación de datos.',
    },
  },
  {
    id: 'gavia',
    company: 'Gavia Marketing',
    role: {
      en: 'Data Analyst', fr: 'Analyste de données', de: 'Datenanalyst',
      it: 'Data Analyst', pt: 'Analista de dados', es: 'Analista de datos',
    },
    start: '2021-12',
    end: '2022-02',
    region: 'US',
    remote: true,
    stack: ['Python', 'Big Data', 'Machine Learning'],
    summary: {
      en: 'Big Data, digital marketing and Machine Learning projects with Python.',
      fr: 'Projets de Big Data, de marketing digital et de Machine Learning en Python.',
      de: 'Big-Data-, Digital-Marketing- und Machine-Learning-Projekte mit Python.',
      it: 'Progetti di Big Data, marketing digitale e Machine Learning in Python.',
      pt: 'Projetos de Big Data, marketing digital e Machine Learning com Python.',
      es: 'Proyectos de Big Data, marketing digital y Machine Learning con Python.',
    },
  },
  {
    id: 'insignal',
    company: 'InSignal',
    role: softwareEngineer,
    start: '2021-01',
    end: '2021-03',
    region: 'NL',
    remote: true,
    stack: ['Flutter', 'Dart'],
    summary: {
      en: 'Cross-platform mobile and web applications with Flutter.',
      fr: 'Applications mobiles et web multiplateformes avec Flutter.',
      de: 'Plattformübergreifende Mobil- und Webanwendungen mit Flutter.',
      it: 'Applicazioni mobile e web multipiattaforma con Flutter.',
      pt: 'Aplicações móveis e web multiplataforma com Flutter.',
      es: 'Aplicaciones móviles y web multiplataforma con Flutter.',
    },
  },
  {
    id: 'uh-deep-learning',
    company: 'Universidad de La Habana',
    role: {
      en: 'Python Developer · Deep Learning', fr: 'Développeur Python · Deep Learning', de: 'Python-Entwickler · Deep Learning',
      it: 'Sviluppatore Python · Deep Learning', pt: 'Desenvolvedor Python · Deep Learning', es: 'Desarrollador Python · Deep Learning',
    },
    start: '2020-11',
    end: '2021-11',
    region: 'CU',
    stack: ['PyTorch', 'Transformers', 'timm', 'OpenCV', 'scikit-learn', 'Django'],
    summary: {
      en: 'Deep learning models that generate diagnostic reports from X-ray images, plus a Django application and image-processing workflows.',
      fr: 'Modèles de deep learning générant des rapports de diagnostic à partir de radiographies, application Django et chaînes de traitement d’images.',
      de: 'Deep-Learning-Modelle, die aus Röntgenbildern Befundberichte erzeugen, dazu eine Django-Anwendung und Bildverarbeitungs-Workflows.',
      it: 'Modelli di deep learning che generano referti diagnostici da immagini radiografiche, un’applicazione Django e flussi di elaborazione delle immagini.',
      pt: 'Modelos de deep learning que geram laudos diagnósticos a partir de radiografias, além de uma aplicação Django e fluxos de processamento de imagens.',
      es: 'Modelos de deep learning que generan informes diagnósticos a partir de radiografías, una aplicación Django y flujos de procesamiento de imágenes.',
    },
  },
  {
    id: 'arang',
    company: 'Arang Originals',
    role: {
      en: 'Full-Stack Developer', fr: 'Développeur full-stack', de: 'Full-Stack-Entwickler',
      it: 'Sviluppatore full-stack', pt: 'Desenvolvedor full-stack', es: 'Desarrollador full-stack',
    },
    start: '2020-02',
    end: '2021-10',
    region: 'US',
    remote: true,
    link: { label: 'arangoriginals.com', href: 'https://arangoriginals.com' },
    stack: ['Laravel', 'PHP', 'MySQL'],
    summary: {
      en: 'An e-commerce platform for artists built with Laravel.',
      fr: 'Plateforme e-commerce pour artistes développée avec Laravel.',
      de: 'E-Commerce-Plattform für Künstler, entwickelt mit Laravel.',
      it: 'Piattaforma e-commerce per artisti sviluppata con Laravel.',
      pt: 'Plataforma de e-commerce para artistas desenvolvida com Laravel.',
      es: 'Plataforma de comercio electrónico para artistas desarrollada con Laravel.',
    },
  },
  {
    id: 'uh-web',
    company: 'Universidad de La Habana',
    role: {
      en: 'Web Developer', fr: 'Développeur web', de: 'Webentwickler',
      it: 'Sviluppatore web', pt: 'Desenvolvedor web', es: 'Desarrollador web',
    },
    start: '2017-09',
    end: '2018-10',
    region: 'CU',
    link: { label: 'uh.cu', href: 'https://www.uh.cu' },
    stack: ['PHP', 'Python'],
    summary: {
      en: 'Institutional websites and administrative tools, including the university graduate book.',
      fr: 'Sites institutionnels et outils administratifs, dont le livre des diplômés de l’université.',
      de: 'Institutionelle Websites und Verwaltungstools, darunter das Absolventenbuch der Universität.',
      it: 'Siti istituzionali e strumenti amministrativi, tra cui l’albo dei laureati dell’università.',
      pt: 'Sites institucionais e ferramentas administrativas, incluindo o livro de formandos da universidade.',
      es: 'Sitios institucionales y herramientas administrativas, como el libro del graduado de la universidad.',
    },
  },
]

export const skillGroups: { id: string; title: Localized; items: string[]; primary?: boolean }[] = [
  {
    id: 'backend',
    primary: true,
    title: {
      en: 'Backend & systems',
      fr: 'Backend et systèmes',
      de: 'Backend & Systeme',
      it: 'Backend e sistemi',
      pt: 'Backend e sistemas',
      es: 'Backend y sistemas',
    },
    items: ['Python', 'Rust', 'Django', 'Flask', 'Node.js', 'Go', 'REST APIs', 'Celery', '.NET Core', 'C#', 'Laravel'],
  },
  {
    id: 'frontend',
    primary: true,
    title: {
      en: 'Frontend & modern web',
      fr: 'Frontend et web moderne',
      de: 'Frontend & modernes Web',
      it: 'Frontend e web moderno',
      pt: 'Frontend e web moderna',
      es: 'Frontend y web moderna',
    },
    items: ['TypeScript', 'JavaScript (ES6+)', 'Next.js', 'React', 'Svelte', 'SvelteKit', 'Tailwind CSS', 'Vue.js', 'Angular', 'HTML5', 'CSS3'],
  },
  {
    id: 'ai',
    primary: true,
    title: {
      en: 'AI & machine learning',
      fr: 'IA et machine learning',
      de: 'KI & Machine Learning',
      it: 'IA e machine learning',
      pt: 'IA e machine learning',
      es: 'IA y machine learning',
    },
    items: ['OpenAI / LLMs', 'Machine Learning', 'Deep Learning', 'PyTorch', 'TensorFlow', 'Keras', 'scikit-learn', 'Transformers', 'OpenCV', 'OCR', 'NLTK', 'NumPy', 'Pandas'],
  },
  {
    id: 'mobile',
    primary: true,
    title: {
      en: 'Mobile & cross-platform',
      fr: 'Mobile et multiplateforme',
      de: 'Mobile & Cross-Platform',
      it: 'Mobile e multipiattaforma',
      pt: 'Mobile e multiplataforma',
      es: 'Móvil y multiplataforma',
    },
    items: ['Flutter', 'Dart', 'Android (Google Play)', 'PWA', 'Responsive UI'],
  },
  {
    id: 'data',
    title: {
      en: 'Databases & storage',
      fr: 'Bases de données',
      de: 'Datenbanken',
      it: 'Database',
      pt: 'Bancos de dados',
      es: 'Bases de datos',
    },
    items: ['PostgreSQL', 'MongoDB', 'MySQL', 'SQL Server', 'Firebase', 'Firestore'],
  },
  {
    id: 'cloud',
    title: {
      en: 'Cloud, DevOps & languages',
      fr: 'Cloud, DevOps et langages',
      de: 'Cloud, DevOps & Sprachen',
      it: 'Cloud, DevOps e linguaggi',
      pt: 'Cloud, DevOps e linguagens',
      es: 'Cloud, DevOps y lenguajes',
    },
    items: ['AWS', 'Google Cloud Run', 'Docker', 'Vercel', 'Linux', 'Git', 'Postman', 'C', 'C++', 'Java', 'PHP', 'Ruby'],
  },
]

export const education: { id: string; title: Localized; school: string; year: number; kind: 'degree' | 'postgraduate' }[] = [
  {
    id: 'cs',
    kind: 'degree',
    school: 'Universidad de La Habana',
    year: 2021,
    title: {
      en: 'Computer Science (Cybernetics)', fr: 'Informatique (Cybernétique)', de: 'Informatik (Kybernetik)',
      it: 'Informatica (Cibernetica)', pt: 'Ciência da Computação (Cibernética)', es: 'Ciencias de la Computación (Cibernética)',
    },
  },
  {
    id: 'iis',
    kind: 'postgraduate',
    school: 'CUJAE',
    year: 2022,
    title: {
      en: 'Intelligent Information Systems', fr: 'Systèmes d’information intelligents', de: 'Intelligente Informationssysteme',
      it: 'Sistemi informativi intelligenti', pt: 'Sistemas de informação inteligentes', es: 'Sistemas de información inteligentes',
    },
  },
  {
    id: 'arch',
    kind: 'postgraduate',
    school: 'CUJAE',
    year: 2022,
    title: {
      en: 'Computer Architecture and Networks', fr: 'Architecture des ordinateurs et réseaux', de: 'Rechnerarchitektur und Netzwerke',
      it: 'Architettura dei calcolatori e reti', pt: 'Arquitetura de computadores e redes', es: 'Arquitectura de computadoras y redes',
    },
  },
  {
    id: 'se',
    kind: 'postgraduate',
    school: 'CUJAE',
    year: 2022,
    title: {
      en: 'Software Engineering', fr: 'Génie logiciel', de: 'Softwaretechnik',
      it: 'Ingegneria del software', pt: 'Engenharia de software', es: 'Ingeniería de software',
    },
  },
]

export const selectedProjects: { id: string; tech: string; title: Localized }[] = [
  { id: 'autogoal', tech: 'Python', title: { en: 'Contribution to AutoGOAL (AutoML)', fr: 'Contribution à AutoGOAL (AutoML)', de: 'Beitrag zu AutoGOAL (AutoML)', it: 'Contributo ad AutoGOAL (AutoML)', pt: 'Contribuição para o AutoGOAL (AutoML)', es: 'Contribución a AutoGOAL (AutoML)' } },
  { id: 'ocr', tech: 'Python', title: { en: 'OCR and text recognition in images with deep learning', fr: 'OCR et reconnaissance de texte dans les images par deep learning', de: 'OCR und Texterkennung in Bildern mit Deep Learning', it: 'OCR e riconoscimento del testo nelle immagini con deep learning', pt: 'OCR e reconhecimento de texto em imagens com deep learning', es: 'OCR y reconocimiento de texto en imágenes con deep learning' } },
  { id: 'crawler', tech: 'Python', title: { en: 'Web crawler and text summarizer', fr: 'Robot d’indexation et résumeur de texte', de: 'Webcrawler und Textzusammenfassung', it: 'Web crawler e riassunto automatico di testi', pt: 'Web crawler e sumarizador de textos', es: 'Web crawler y resumidor de textos' } },
  { id: 'speech', tech: 'Python', title: { en: 'Spoken digit recognition in Spanish', fr: 'Reconnaissance de chiffres parlés en espagnol', de: 'Erkennung gesprochener Ziffern auf Spanisch', it: 'Riconoscimento di cifre parlate in spagnolo', pt: 'Reconhecimento de dígitos falados em espanhol', es: 'Reconocimiento de dígitos hablados en español' } },
  { id: 'personality', tech: 'Python', title: { en: 'Personality type classification with machine learning', fr: 'Classification de types de personnalité par machine learning', de: 'Klassifikation von Persönlichkeitstypen mit Machine Learning', it: 'Classificazione dei tipi di personalità con machine learning', pt: 'Classificação de tipos de personalidade com machine learning', es: 'Clasificación de tipos de personalidad con machine learning' } },
  { id: 'tiger', tech: 'C# / .NET', title: { en: 'Tiger language compiler and function plotter', fr: 'Compilateur du langage Tiger et traceur de fonctions', de: 'Compiler für die Sprache Tiger und Funktionsplotter', it: 'Compilatore del linguaggio Tiger e plotter di funzioni', pt: 'Compilador da linguagem Tiger e plotador de funções', es: 'Compilador del lenguaje Tiger y graficador de funciones' } },
  { id: 'social', tech: 'Ruby', title: { en: 'Website and social network', fr: 'Site web et réseau social', de: 'Website und soziales Netzwerk', it: 'Sito web e social network', pt: 'Site e rede social', es: 'Sitio web y red social' } },
  { id: 'marketplace', tech: 'PHP / MySQL', title: { en: 'MVC marketplace website', fr: 'Site de marketplace en MVC', de: 'Marktplatz-Website mit MVC', it: 'Sito marketplace MVC', pt: 'Site de marketplace em MVC', es: 'Marketplace web con arquitectura MVC' } },
  { id: 'anagram', tech: 'Python', title: { en: 'Multi-word anagram solver', fr: 'Solveur d’anagrammes à plusieurs mots', de: 'Löser für Mehrwort-Anagramme', it: 'Risolutore di anagrammi multiparola', pt: 'Solucionador de anagramas com várias palavras', es: 'Solucionador de anagramas de varias palabras' } },
]

export const spokenLanguages: { code: string; name: Localized; level: Localized }[] = [
  {
    code: 'es',
    name: { en: 'Spanish', fr: 'Espagnol', de: 'Spanisch', it: 'Spagnolo', pt: 'Espanhol', es: 'Español' },
    level: { en: 'Native', fr: 'Langue maternelle', de: 'Muttersprache', it: 'Madrelingua', pt: 'Nativo', es: 'Nativo' },
  },
  {
    code: 'en',
    name: { en: 'English', fr: 'Anglais', de: 'Englisch', it: 'Inglese', pt: 'Inglês', es: 'Inglés' },
    level: { en: 'Intermediate (B1)', fr: 'Intermédiaire (B1)', de: 'Mittelstufe (B1)', it: 'Intermedio (B1)', pt: 'Intermediário (B1)', es: 'Intermedio (B1)' },
  },
  {
    code: 'it',
    name: { en: 'Italian', fr: 'Italien', de: 'Italienisch', it: 'Italiano', pt: 'Italiano', es: 'Italiano' },
    level: { en: 'Intermediate (B1)', fr: 'Intermédiaire (B1)', de: 'Mittelstufe (B1)', it: 'Intermedio (B1)', pt: 'Intermediário (B1)', es: 'Intermedio (B1)' },
  },
]

export const regionNames: Record<string, Localized> = {
  US: { en: 'United States', fr: 'États-Unis', de: 'USA', it: 'Stati Uniti', pt: 'Estados Unidos', es: 'Estados Unidos' },
  MX: { en: 'Mexico', fr: 'Mexique', de: 'Mexiko', it: 'Messico', pt: 'México', es: 'México' },
  ES: { en: 'Spain', fr: 'Espagne', de: 'Spanien', it: 'Spagna', pt: 'Espanha', es: 'España' },
  CU: { en: 'Cuba', fr: 'Cuba', de: 'Kuba', it: 'Cuba', pt: 'Cuba', es: 'Cuba' },
  NL: { en: 'Netherlands', fr: 'Pays-Bas', de: 'Niederlande', it: 'Paesi Bassi', pt: 'Países Baixos', es: 'Países Bajos' },
  IT: { en: 'Italy', fr: 'Italie', de: 'Italien', it: 'Italia', pt: 'Itália', es: 'Italia' },
}

export type CvPageCopy = {
  metaTitle: string
  metaDescription: string
  keywords: string[]
  roleLine: string
  intro: string
  whatsappCta: string
  downloadCv: string
  present: string
  remote: string
  experienceTitle: string
  earlierTitle: string
  skillsTitle: string
  educationTitle: string
  spokenLanguagesTitle: string
  selectedProjectsTitle: string
  studioLink: string
  contactTitle: string
  contactIntro: string
}

export const cvPageCopy: Record<Locale, CvPageCopy> = {
  en: {
    metaTitle: 'Sandy Javier Echevarria Montenegro — Software Engineer (Python, Rust, TypeScript, Next.js, Svelte & AI)',
    metaDescription: 'Sandy Javier Echevarria Montenegro — Backend, Full-Stack & AI Software Engineer in Italy (EU / Remote). Python, Rust, Django, TypeScript, Next.js, Svelte, Flutter, AWS & AI.',
    keywords: [
      'Sandy Javier Echevarria Montenegro', 'Software Engineer', 'Backend Developer', 'Full-Stack Developer',
      'Python Developer', 'Rust Developer', 'TypeScript Developer', 'Next.js Developer', 'Svelte Developer',
      'SvelteKit', 'Django', 'Flask', 'AI Engineer', 'Remote Software Engineer Europe', 'Software Engineer Italy',
      'Flutter Developer', 'WildFoxy Studios',
    ],
    roleLine: 'Software Engineer · Mede, Lombardy, Italy',
    intro: 'Backend, full-stack, and AI software engineer working with Python, Rust, TypeScript, Next.js, Svelte, and Flutter. Founder of WildFoxy Studios.',
    whatsappCta: 'WhatsApp',
    downloadCv: 'Download CV',
    present: 'Present',
    remote: 'Remote',
    experienceTitle: 'Experience',
    earlierTitle: 'Earlier experience',
    skillsTitle: 'Technologies',
    educationTitle: 'Education',
    spokenLanguagesTitle: 'Languages',
    selectedProjectsTitle: 'Other projects',
    studioLink: 'See published apps and web projects',
    contactTitle: 'Contact',
    contactIntro: 'Direct contact via WhatsApp, email, or LinkedIn.',
  },
  fr: {
    metaTitle: 'Sandy Javier Echevarria Montenegro — Ingénieur Logiciel (Python, Rust, TypeScript, Next.js, Svelte & IA)',
    metaDescription: 'Sandy Javier Echevarria Montenegro — Ingénieur logiciel Full-Stack, Backend & IA en Italie (UE / Télétravail). Python, Rust, Django, TypeScript, Next.js, Svelte, Flutter, AWS et IA.',
    keywords: [
      'Sandy Javier Echevarria Montenegro', 'Ingénieur logiciel', 'Développeur Backend Python', 'Développeur Rust',
      'Développeur Next.js', 'Développeur Svelte', 'TypeScript', 'Full-Stack', 'Ingénieur IA', 'Télétravail Europe',
    ],
    roleLine: 'Ingénieur logiciel · Mede, Lombardie, Italie',
    intro: 'Ingénieur logiciel backend, full-stack et IA travaillant avec Python, Rust, TypeScript, Next.js, Svelte et Flutter. Fondateur de WildFoxy Studios.',
    whatsappCta: 'WhatsApp',
    downloadCv: 'Télécharger le CV',
    present: 'Présent',
    remote: 'À distance',
    experienceTitle: 'Expérience',
    earlierTitle: 'Expériences antérieures',
    skillsTitle: 'Technologies',
    educationTitle: 'Formation',
    spokenLanguagesTitle: 'Langues',
    selectedProjectsTitle: 'Autres projets',
    studioLink: 'Voir les applications et projets web publiés',
    contactTitle: 'Contact',
    contactIntro: 'Contact direct par WhatsApp, e-mail ou LinkedIn.',
  },
  de: {
    metaTitle: 'Sandy Javier Echevarria Montenegro — Softwareentwickler (Python, Rust, TypeScript, Next.js, Svelte & KI)',
    metaDescription: 'Sandy Javier Echevarria Montenegro — Full-Stack-, Backend- & KI-Softwareentwickler in Italien (EU / Remote). Python, Rust, Django, TypeScript, Next.js, Svelte, Flutter, AWS & KI.',
    keywords: [
      'Sandy Javier Echevarria Montenegro', 'Softwareentwickler', 'Python Entwickler', 'Rust Entwickler',
      'TypeScript', 'Next.js Entwickler', 'Svelte Entwickler', 'Full-Stack Entwickler', 'KI Entwickler', 'Remote EU',
    ],
    roleLine: 'Softwareentwickler · Mede, Lombardei, Italien',
    intro: 'Backend-, Full-Stack- und KI-Softwareentwickler mit Fokus auf Python, Rust, TypeScript, Next.js, Svelte und Flutter. Gründer von WildFoxy Studios.',
    whatsappCta: 'WhatsApp',
    downloadCv: 'Lebenslauf (PDF)',
    present: 'Heute',
    remote: 'Remote',
    experienceTitle: 'Berufserfahrung',
    earlierTitle: 'Frühere Stationen',
    skillsTitle: 'Technologien',
    educationTitle: 'Ausbildung',
    spokenLanguagesTitle: 'Sprachen',
    selectedProjectsTitle: 'Weitere Projekte',
    studioLink: 'Veröffentlichte Apps und Webprojekte ansehen',
    contactTitle: 'Kontakt',
    contactIntro: 'Direkter Kontakt per WhatsApp, E-Mail oder LinkedIn.',
  },
  it: {
    metaTitle: 'Sandy Javier Echevarria Montenegro — Software Engineer (Python, Rust, TypeScript, Next.js, Svelte & IA)',
    metaDescription: 'Sandy Javier Echevarria Montenegro — Software Engineer Full-Stack, Backend & IA in Lombardia, Italia (UE / Remoto). Python, Rust, Django, TypeScript, Next.js, Svelte, Flutter, AWS e IA.',
    keywords: [
      'Sandy Javier Echevarria Montenegro', 'Software Engineer Italia', 'Sviluppatore Python Lombardia', 'Sviluppatore Rust',
      'Sviluppatore Next.js', 'Sviluppatore Svelte', 'TypeScript', 'Sviluppatore Full-Stack Milano Lombardia', 'Ingegnere IA',
    ],
    roleLine: 'Software Engineer · Mede, Lombardia, Italia',
    intro: 'Software engineer backend, full-stack e IA specializzato in Python, Rust, TypeScript, Next.js, Svelte e Flutter. Fondatore di WildFoxy Studios.',
    whatsappCta: 'WhatsApp',
    downloadCv: 'Scarica CV',
    present: 'Presente',
    remote: 'Da remoto',
    experienceTitle: 'Esperienza',
    earlierTitle: 'Esperienze precedenti',
    skillsTitle: 'Tecnologie',
    educationTitle: 'Formazione',
    spokenLanguagesTitle: 'Lingue',
    selectedProjectsTitle: 'Altri progetti',
    studioLink: 'Vedi le app e i progetti web pubblicati',
    contactTitle: 'Contatti',
    contactIntro: 'Contatto diretto su WhatsApp, email o LinkedIn.',
  },
  pt: {
    metaTitle: 'Sandy Javier Echevarria Montenegro — Engenheiro de Software (Python, Rust, TypeScript, Next.js, Svelte & IA)',
    metaDescription: 'Sandy Javier Echevarria Montenegro — Engenheiro de Software Full-Stack, Backend & IA na Itália (UE / Remoto). Python, Rust, Django, TypeScript, Next.js, Svelte, Flutter, AWS e IA.',
    keywords: [
      'Sandy Javier Echevarria Montenegro', 'Engenheiro de Software', 'Desenvolvedor Python', 'Desenvolvedor Rust',
      'Desenvolvedor Next.js', 'Desenvolvedor Svelte', 'TypeScript', 'Full-Stack', 'Engenheiro de IA', 'Remoto Europa',
    ],
    roleLine: 'Engenheiro de Software · Mede, Lombardia, Itália',
    intro: 'Engenheiro de software backend, full-stack e IA trabalhando com Python, Rust, TypeScript, Next.js, Svelte e Flutter. Fundador da WildFoxy Studios.',
    whatsappCta: 'WhatsApp',
    downloadCv: 'Baixar CV',
    present: 'Atual',
    remote: 'Remoto',
    experienceTitle: 'Experiência',
    earlierTitle: 'Experiência anterior',
    skillsTitle: 'Tecnologias',
    educationTitle: 'Formação',
    spokenLanguagesTitle: 'Idiomas',
    selectedProjectsTitle: 'Outros projetos',
    studioLink: 'Ver apps e projetos web publicados',
    contactTitle: 'Contato',
    contactIntro: 'Contato direto por WhatsApp, e-mail ou LinkedIn.',
  },
  es: {
    metaTitle: 'Sandy Javier Echevarria Montenegro — Ingeniero de Software (Python, Rust, TypeScript, Next.js, Svelte e IA)',
    metaDescription: 'Sandy Javier Echevarria Montenegro — Ingeniero de Software Backend, Full-Stack e IA en Italia (UE / Remoto). Python, Rust, Django, TypeScript, Next.js, Svelte, Flutter, AWS e IA.',
    keywords: [
      'Sandy Javier Echevarria Montenegro', 'Ingeniero de Software', 'Desarrollador Backend Python', 'Desarrollador Rust',
      'Desarrollador Next.js', 'Desarrollador Svelte', 'SvelteKit', 'TypeScript', 'JavaScript',
      'Desarrollador Full-Stack Remoto', 'Ingeniero de Inteligencia Artificial', 'Programador Python Django',
      'Desarrollador Flutter', 'Ingeniero de Software Europa Italia', 'WildFoxy Studios',
    ],
    roleLine: 'Ingeniero de software · Mede, Lombardía, Italia',
    intro: 'Ingeniero de software backend, full-stack e IA. Desarrollo con Python, Rust, TypeScript, Next.js, Svelte y Flutter. Fundador de WildFoxy Studios.',
    whatsappCta: 'WhatsApp',
    downloadCv: 'Descargar CV',
    present: 'Actualidad',
    remote: 'Remoto',
    experienceTitle: 'Experiencia',
    earlierTitle: 'Etapas anteriores',
    skillsTitle: 'Tecnologías',
    educationTitle: 'Formación',
    spokenLanguagesTitle: 'Idiomas',
    selectedProjectsTitle: 'Otros proyectos',
    studioLink: 'Ver apps y proyectos web publicados',
    contactTitle: 'Contacto',
    contactIntro: 'Contacto directo por WhatsApp, correo o LinkedIn.',
  },
}

