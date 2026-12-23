import type { L } from './site';

export type Cat = 'web' | 'foto' | 'video' | 'juegos';

export type Project = {
  slug: string;
  cat: Cat;
  featured?: boolean;
  year: string;
  title: string;
  role: L;
  summary: L;
  problem: L;
  did: L[];
  result: L;
  tools: string[];
  live?: string;
  repo?: string;
  team?: { name: string; note: L };
  media: string;
  device: 'browser' | 'phone';
  note?: L;
  /** Cuentas de prueba públicas para abrir la demo. */
  tryDemo?: { url: string; accounts: { role: L; email: string; password: string }[]; note: L };
};

export const projects: Project[] = [
  {
    slug: 'lucare',
    cat: 'web',
    featured: true,
    year: '2026',
    title: 'LuCare',
    role: { es: 'PWA de salud y organización personal', en: 'Personal health and organization PWA' },
    summary: {
      es: 'Panel Hoy, gimnasio, medicamentos, sueño, hábitos y ánimo en una sola app para el celular.',
      en: 'Today dashboard, gym, meds, sleep, habits and mood in one phone app.',
    },
    problem: {
      es: 'Entrenamiento, medicinas, sueño y hábitos suelen vivir en apps y notas separadas. Quería una sola, en español, que se instale en el celular.',
      en: 'Training, meds, sleep and habits usually live in separate apps and notes. I wanted a single one, in Spanish, that installs on the phone.',
    },
    did: [
      { es: 'Diseñé el panel Hoy: lo que toca ahora, en una pantalla.', en: 'Designed the Today panel: what is due now, on one screen.' },
      { es: 'Armé los módulos de gimnasio, medicamentos, sueño, hábitos y ánimo.', en: 'Built the gym, meds, sleep, habits and mood modules.' },
      { es: 'Conecté cuentas y datos con Supabase y la volví instalable como PWA.', en: 'Wired accounts and data with Supabase and made it installable as a PWA.' },
    ],
    result: {
      es: 'App en línea, con acceso por cuenta. La interfaz está en español de Ecuador.',
      en: 'Live app, sign-in required. The interface is in Ecuadorian Spanish.',
    },
    tools: ['Next.js', 'TypeScript', 'Tailwind', 'Supabase', 'PWA'],
    live: 'https://lucare.vercel.app',
    repo: 'https://github.com/Scorpwik/lucare',
    media: 'lucare',
    device: 'browser',
    note: { es: 'Grabado con la cuenta de prueba, con datos de ejemplo.', en: 'Recorded with the demo account, using sample data.' },
    tryDemo: {
      url: 'https://lucare.vercel.app/login',
      accounts: [{ role: { es: 'Usuario', en: 'User' }, email: 'demo@lucare.example', password: 'LucareDemo2026!' }],
      note: {
        es: 'La cuenta trae datos de ejemplo de gimnasio, sueño, hábitos, medicamentos y ánimo. Solo ve sus propios datos y no permite cambiar la contraseña ni el correo.',
        en: 'The account comes with sample gym, sleep, habits, medication and mood data. It only sees its own data and cannot change its password or email.',
      },
    },
  },
  {
    slug: 'planeta',
    cat: 'web',
    featured: true,
    year: '2026',
    title: 'Planeta',
    role: { es: 'Buscador de pasantías con globo 3D', en: 'Internship finder with a 3D globe' },
    summary: {
      es: 'Cruza dos perfiles con empresas e instituciones y dibuja la distancia sobre un globo.',
      en: 'Matches two profiles with companies and institutions and draws the distance on a globe.',
    },
    problem: {
      es: 'Buscar pasantías para dos personas en ciudades de Colombia y Chile obliga a comparar empresas, distancias, vivienda y trámites en pestañas sueltas.',
      en: 'Looking for internships for two people in Colombian and Chilean cities means comparing companies, distances, housing and paperwork across loose tabs.',
    },
    did: [
      { es: 'Armé el globo 3D y el mapa de ciudad, con puntos y líneas entre dos lugares.', en: 'Built the 3D globe and the city map, with points and lines between two places.' },
      { es: 'Cargué más de 160 lugares y ofertas públicas con filtros por perfil, distancia y stack.', en: 'Loaded 160+ places and public listings with filters by profile, distance and stack.' },
      { es: 'Agregué vivienda y una lista de trámites por perfil.', en: 'Added housing and a paperwork checklist per profile.' },
    ],
    result: {
      es: 'Sitio público que se usa también en el celular.',
      en: 'Public site that also works on phones.',
    },
    tools: ['Next.js', 'TypeScript', 'Tailwind', 'react-globe.gl', 'MapLibre', 'Supabase'],
    live: 'https://internship-finder-woad.vercel.app',
    repo: 'https://github.com/Scorpwik/internship-finder',
    media: 'planeta',
    device: 'browser',
  },
  {
    slug: 'interact-2-hack',
    cat: 'web',
    featured: true,
    year: '2026',
    title: 'Interact2Hack',
    role: { es: 'Herramienta de staff para un hackathon', en: 'Hackathon staff tool' },
    summary: {
      es: 'Cada persona del staff ve qué le toca ahora; la administración ve qué se cumplió.',
      en: 'Each staff member sees what is due now; admins see what got done.',
    },
    problem: {
      es: 'Un hackathon se reparte en muchas tareas y turnos. El staff necesita saber qué le toca ahora y la organización necesita ver si se cumple.',
      en: 'A hackathon splits into many tasks and shifts. Staff need to know what is due now and the organizers need to see whether it gets done.',
    },
    did: [
      { es: 'Diseñé los datos, las reglas de acceso y la lógica del servidor.', en: 'Designed the data, access rules and server logic.' },
      { es: 'Raymond Portilla hizo la interfaz, el diseño y el QA. Trabajamos juntos en el repositorio.', en: 'Raymond Portilla did the interface, design and QA. We worked together in one repo.' },
    ],
    result: {
      es: 'Proyecto final de Desarrollo Web 2 en la USFQ. En línea, con acceso por cuenta de staff.',
      en: 'Final project for Web Development 2 at USFQ. Live, with staff sign-in.',
    },
    tools: ['Next.js', 'TypeScript', 'Tailwind', 'Supabase'],
    live: 'https://interact-2-hack.vercel.app',
    repo: 'https://github.com/Scorpwik/interact-2-hack',
    team: { name: 'Raymond Portilla', note: { es: 'interfaz, diseño y QA', en: 'interface, design and QA' } },
    media: 'interact',
    device: 'browser',
    note: { es: 'Grabado con las cuentas de prueba: primero la vista de estudiante y luego el tablero del administrador, con datos de ejemplo.', en: 'Recorded with the demo accounts: first the student view, then the admin board, using sample data.' },
    tryDemo: {
      url: 'https://interact-2-hack.vercel.app/login',
      accounts: [
        { role: { es: 'Estudiante', en: 'Student' }, email: 'demo.estudiante@example.com', password: 'InteractDemo2026!' },
        { role: { es: 'Administrador', en: 'Admin' }, email: 'demo.admin@example.com', password: 'InteractAdminDemo2026!' },
      ],
      note: {
        es: 'Las dos cuentas solo ven datos de ejemplo, separados de los datos reales del hackathon. No permiten cambiar la contraseña ni el correo.',
        en: 'Both accounts only see sample data, kept apart from the real hackathon data. They cannot change their password or email.',
      },
    },
  },
  {
    slug: 'ferreteria-lozada',
    cat: 'web',
    year: '2025',
    title: 'Ferretería Lozada',
    role: { es: 'Tienda en línea del local familiar', en: 'Online store for the family shop' },
    summary: {
      es: 'Catálogo, carrito y cotización en PDF para una ferretería de Chillogallo, Quito.',
      en: 'Catalog, cart and PDF quote for a hardware shop in Chillogallo, Quito.',
    },
    problem: {
      es: 'La ferretería de mi familia, en Chillogallo, necesitaba un catálogo en línea donde el cliente armara su pedido y lo coordinara por WhatsApp.',
      en: "My family's hardware shop in Chillogallo needed an online catalog where customers could put an order together and coordinate it over WhatsApp.",
    },
    did: [
      { es: 'Hice el catálogo con búsqueda y el carrito.', en: 'Built the catalog with search and the cart.' },
      { es: 'La cotización sale en PDF y se envía por WhatsApp.', en: 'The quote comes out as a PDF and is sent over WhatsApp.' },
      { es: 'Agregué un panel de administración para editar productos, con Supabase y Edge Functions.', en: 'Added an admin panel to edit products, using Supabase and Edge Functions.' },
    ],
    result: { es: 'Tienda en línea activa.', en: 'Online store, live.' },
    tools: ['React', 'Vite', 'TypeScript', 'Tailwind', 'Supabase'],
    live: 'https://pagina-web-ferreteria-lozada.vercel.app',
    repo: 'https://github.com/Scorpwik/tienda-ferreteria-lozada',
    media: 'ferreteria',
    device: 'browser',
  },
  {
    slug: 'cartelera',
    cat: 'web',
    year: '2025',
    title: 'Mi Cartelera',
    role: { es: 'Lista personal de cine con TMDB', en: 'Personal movie list with TMDB' },
    summary: {
      es: 'Buscas películas reales, las guardas con estado y estrellas, y armas una noche de cine.',
      en: 'Search real movies, save them with a status and stars, and plan a movie night.',
    },
    problem: {
      es: 'Las películas pendientes se pierden en chats y notas. Quería una lista propia con datos reales de cada título.',
      en: 'Movies to watch get lost in chats and notes. I wanted my own list, with real data for each title.',
    },
    did: [
      { es: 'Conecté la API de TMDB para buscar títulos con póster y datos.', en: 'Connected the TMDB API to search titles with posters and data.' },
      { es: 'Cada película se guarda con estado y estrellas, en Supabase.', en: 'Each movie is saved with a status and stars, in Supabase.' },
      { es: 'Una vista propone qué ver según el tiempo libre de la noche.', en: 'A view suggests what to watch based on the time you have that night.' },
    ],
    result: { es: 'App publicada en GitHub Pages, con cuenta de usuario.', en: 'App published on GitHub Pages, with user accounts.' },
    tools: ['React', 'Vite', 'Supabase', 'TMDB API'],
    live: 'https://scorpwik.github.io/cartelera-de-peliculas/',
    repo: 'https://github.com/Scorpwik/cartelera-de-peliculas',
    media: 'cartelera',
    device: 'browser',
    note: { es: 'El loop se arma con capturas de pantalla: la app requiere cuenta.', en: 'The loop is built from screenshots: the app needs an account.' },
  },
  {
    slug: 'tracker-gimnasio',
    cat: 'web',
    year: '2025',
    title: 'Tracker de gimnasio',
    role: { es: 'PWA para entrenar con el celular', en: 'Phone-first gym PWA' },
    summary: {
      es: 'Rutinas, series, descanso, métricas y fotos de progreso. Funciona sin red.',
      en: 'Routines, sets, rest timers, metrics and progress photos. Works offline.',
    },
    problem: {
      es: 'En el gimnasio la señal es mala y las apps de rutinas piden conexión. Necesitaba registrar series sin depender de la red.',
      en: 'Signal is bad at the gym and routine apps want a connection. I needed to log sets without depending on the network.',
    },
    did: [
      { es: 'Rutinas por día, series con peso y repeticiones, y temporizador de descanso.', en: 'Routines by day, sets with weight and reps, and a rest timer.' },
      { es: 'Guarda en el dispositivo y sincroniza con Firebase cuando vuelve la red.', en: 'Stores on the device and syncs with Firebase when the network is back.' },
      { es: 'Métricas del cuerpo y fotos de progreso.', en: 'Body metrics and progress photos.' },
    ],
    result: { es: 'PWA instalable, publicada en GitHub Pages.', en: 'Installable PWA, published on GitHub Pages.' },
    tools: ['React', 'Vite', 'Firebase', 'PWA'],
    live: 'https://scorpwik.github.io/tracker-de-gimnasio/',
    repo: 'https://github.com/Scorpwik/tracker-de-gimnasio',
    media: 'tracker',
    device: 'browser',
  },
  {
    slug: 'asistencia-baloncesto',
    cat: 'web',
    year: '2025',
    title: 'Asistencia baloncesto',
    role: { es: 'Pase de lista conectado a Google Sheets', en: 'Roll call connected to Google Sheets' },
    summary: {
      es: 'Marcas presente, falta o atraso por horario y fecha. El registro queda en una hoja de cálculo.',
      en: 'Mark present, absent or late by schedule and date. The record lands in a spreadsheet.',
    },
    problem: {
      es: 'Pasar lista en los entrenamientos de baloncesto necesitaba algo rápido de usar y con un registro que se pueda revisar después.',
      en: 'Taking roll at basketball practice needed something quick to use, with a record you can review later.',
    },
    did: [
      { es: 'Lista de jugadores por horario con tres estados: presente, falta, atraso.', en: 'Player list by schedule with three states: present, absent, late.' },
      { es: 'Cada registro se guarda en Google Sheets mediante Apps Script.', en: 'Each record is saved to Google Sheets through Apps Script.' },
    ],
    result: { es: 'App instalable, publicada en GitHub Pages.', en: 'Installable app, published on GitHub Pages.' },
    tools: ['HTML', 'CSS', 'JavaScript', 'Apps Script', 'PWA'],
    live: 'https://scorpwik.github.io/asistencia-baloncesto/',
    repo: 'https://github.com/Scorpwik/asistencia-baloncesto',
    media: 'basket',
    device: 'browser',
  },
  {
    slug: 'uso-de-pantallas',
    cat: 'web',
    year: '2025',
    title: 'Uso de pantallas',
    role: { es: 'Informe de campo en una sola página', en: 'One-page field report' },
    summary: {
      es: 'Observación del uso del celular con niños en un patio de comidas de Quito.',
      en: 'Observation of phone use with children in a food court in Quito.',
    },
    problem: {
      es: 'Para el Taller de Investigación de la USFQ observé cómo se usa el celular con niños menores de 8 años en un centro comercial de Quito.',
      en: 'For the USFQ research studio I observed how phones are used with children under 8 in a Quito mall.',
    },
    did: [
      { es: 'Diseñé y programé el informe como una página larga con las observaciones.', en: 'Designed and coded the report as one long page with the observations.' },
      { es: 'El contenido se edita con Decap CMS, sin tocar el código.', en: 'Content is edited with Decap CMS, without touching code.' },
    ],
    result: { es: 'Informe publicado en Vercel.', en: 'Report published on Vercel.' },
    tools: ['Astro', 'Tailwind', 'Decap CMS'],
    live: 'https://uso-de-pantallas.vercel.app',
    repo: 'https://github.com/Scorpwik/uso-de-pantallas',
    media: 'pantallas',
    device: 'browser',
  },
];

export type Entry = {
  id: string;
  cat: Cat;
  year?: string;
  title: L;
  role: L;
  href: string;
  external?: boolean;
};

/** Entradas del índice que viven en otras secciones de la página. */
export const sectionEntries: Entry[] = [
  { id: 'bypass', cat: 'foto', year: '2025', title: { es: 'Bypass', en: 'Bypass' }, role: { es: 'Serie en blanco y negro, 9 fotos', en: 'Black and white series, 9 photos' }, href: '#foto-bypass' },
  { id: 'imponencia', cat: 'foto', year: '2024', title: { es: 'Imponencia Natural', en: 'Natural Grandeur' }, role: { es: 'Aves de Ecuador, 8 fotos', en: 'Birds of Ecuador, 8 photos' }, href: '#foto-imponencia' },
  { id: 'galapagos', cat: 'video', year: '', title: { es: 'Galápagos para niños', en: 'Galápagos for kids' }, role: { es: 'Tres clips animados de clase', en: 'Three animated class clips' }, href: '#video-galapagos' },
  { id: 'videoclip', cat: 'video', year: '', title: { es: 'Videoclip 3D', en: '3D music video' }, role: { es: 'Viaje espacial en After Effects', en: 'Space travel in After Effects' }, href: '#video-extra' },
  { id: 'compost', cat: 'video', year: '', title: { es: 'Compost educativo', en: 'Educational compost video' }, role: { es: 'Video vertical, 20 s', en: 'Vertical video, 20 s' }, href: '#video-extra' },
  { id: 'nave', cat: 'juegos', year: '', title: { es: 'Space Shooter', en: 'Space Shooter' }, role: { es: 'Juego de naves en Processing', en: 'Spaceship game in Processing' }, href: '#lab-nave' },
  { id: 'cartas', cat: 'juegos', year: '', title: { es: 'Mesa de cartas', en: 'Card table' }, role: { es: 'Juego de mesa con tres mazos', en: 'Table game with three decks' }, href: '#lab-cartas' },
  { id: 'unity', cat: 'juegos', year: '', title: { es: 'Prácticas de Unity', en: 'Unity practice' }, role: { es: 'Programación 2, C#', en: 'Programming 2, C#' }, href: '#lab-unity' },
];

export const catLabels: Record<'todo' | Cat, L> = {
  todo: { es: 'Todo', en: 'All' },
  web: { es: 'Web', en: 'Web' },
  foto: { es: 'Foto', en: 'Photo' },
  video: { es: 'Video y motion', en: 'Video & motion' },
  juegos: { es: 'Juegos', en: 'Games' },
};
