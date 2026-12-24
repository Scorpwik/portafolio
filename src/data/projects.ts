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
  hasWebm?: boolean;
  device: 'browser' | 'phone';
  note?: L;
  /** Cuentas de prueba públicas para abrir la demo. */
  tryDemo?: { url: string; accounts: { role: L; email: string; password: string }[]; note: L };
  /** Aviso para aplicaciones privadas sin cuenta demo pública. */
  privateAccess?: { label: L; note: L };
};

export const projects: Project[] = [
  {
    slug: 'interact2hack',
    cat: 'web',
    featured: true,
    year: '2026',
    title: 'Interact2Hack',
    role: { es: 'App de operación para la hackatón de Diseño de Medios Interactivos (USFQ)', en: 'Operations app for the Interactive Media Design hackathon (USFQ)' },
    summary: {
      es: 'Tablero en tiempo real para coordinar staff, tareas urgentes, pasos, horarios y lugares durante el evento.',
      en: 'Real-time board to coordinate staff, urgent tasks, steps, shifts and venues during the event.',
    },
    problem: {
      es: 'Durante una hackatón universitaria las tareas se pierden entre chats y hojas sueltas. El equipo necesitaba un tablero claro, de alto contraste y utilizable desde el celular bajo presión.',
      en: 'During a university hackathon tasks get lost across chats and spreadsheets. The team needed a clear, high-contrast board usable on phones under pressure.',
    },
    did: [
      { es: 'Diseñé el esquema de datos, migraciones y reglas de seguridad (RLS) en Supabase con ámbito demo aislado.', en: 'Designed the data schema, migrations and row-level security (RLS) in Supabase with an isolated demo scope.' },
      { es: 'Implementé acciones de servidor, autenticación, estados en tiempo real y reglas de vencimiento en hora de Ecuador.', en: 'Implemented server actions, auth, real-time states and deadline rules in Ecuador time.' },
      { es: 'Desplegué en Vercel junto a pruebas automatizadas con Vitest y validación con el cliente en demo real.', en: 'Deployed on Vercel alongside automated Vitest checks and validation with the client in a live demo.' },
    ],
    result: {
      es: 'App en línea lista para operación en vivo, con vistas separadas de staff y administración.',
      en: 'Live app ready for event operations, with separate staff and admin views.',
    },
    tools: ['Next.js', 'TypeScript', 'Tailwind', 'Supabase', 'Vitest', 'Vercel'],
    live: 'https://interact-2-hack.vercel.app',
    repo: 'https://github.com/Scorpwik/interact-2-hack',
    team: {
      name: 'Raymond Portilla',
      note: { es: 'interfaz, sistema visual, componentes, PWA y QA', en: 'UI, visual system, components, PWA and QA' },
    },
    media: 'interact',
    hasWebm: true,
    device: 'browser',
    note: { es: 'Grabado a 60 fps con las cuentas de prueba de estudiante y administración.', en: 'Recorded at 60 fps using the student and admin demo accounts.' },
    tryDemo: {
      url: 'https://interact-2-hack.vercel.app/login',
      accounts: [
        { role: { es: 'Estudiante (staff)', en: 'Student (staff)' }, email: 'demo.estudiante@example.com', password: 'InteractDemo2026!' },
        { role: { es: 'Administración', en: 'Admin' }, email: 'demo.admin@example.com', password: 'InteractAdminDemo2026!' },
      ],
      note: {
        es: 'Las cuentas de prueba operan en un ámbito demo separado (ambito_demo) con datos de ejemplo para probar tareas, pasos y tablero sin afectar el evento real.',
        en: 'Demo accounts run in an isolated demo scope (ambito_demo) with sample data to try tasks, steps and the board without touching the real event.',
      },
    },
  },
  {
    slug: 'selecciones-usfq',
    cat: 'web',
    featured: true,
    year: '2026',
    title: 'Selecciones USFQ',
    role: { es: 'Asistencia, análisis y cartilla de tiros para baloncesto USFQ', en: 'Attendance, analytics and shot log for USFQ basketball' },
    summary: {
      es: 'Plataforma interna para las selecciones masculina y femenina: pase de lista desde el celular, reportes en Excel y seguimiento semanal de tiros.',
      en: 'Internal platform for the men’s and women’s varsity teams: phone roll call, Excel reports and weekly shot tracking.',
    },
    problem: {
      es: 'El cuerpo técnico necesitaba pasar lista rápido en cancha, aprobar registros institucionales, revisar asistencia histórica y seguir la meta semanal de tiros de cada jugador sin depender de hojas manuales.',
      en: 'The coaching staff needed fast court-side roll call, institutional registration approval, attendance history and weekly shot-goal tracking without manual spreadsheets.',
    },
    did: [
      { es: 'Armé el flujo de autenticación institucional con aprobación de cuentas, roles (entrenador y jugador) y RLS en Supabase.', en: 'Built institutional authentication with account approval, coach/player roles and Supabase RLS.' },
      { es: 'Implementé el pase de lista en cancha, historial, gráficas con Recharts y exportación de libros en Excel con ExcelJS.', en: 'Implemented court-side roll call, history, Recharts analytics and Excel workbook exports with ExcelJS.' },
      { es: 'Desarrollé la cartilla de tiros con mapa interactivo de zonas de cancha, meta de 1 000 tiros semanales y pruebas con Vitest y Playwright.', en: 'Built the shot log with an interactive court zone map, 1,000 weekly shot goal and Vitest + Playwright tests.' },
    ],
    result: {
      es: 'Aplicación activa en Vercel para las selecciones masculina y femenina de baloncesto de la USFQ.',
      en: 'Active app on Vercel for USFQ men’s and women’s basketball teams.',
    },
    tools: ['Next.js', 'TypeScript', 'Tailwind', 'Supabase', 'Recharts', 'ExcelJS', 'Playwright'],
    live: 'https://selecciones-usfq.vercel.app',
    media: 'selecciones',
    hasWebm: true,
    device: 'browser',
    privateAccess: {
      label: { es: 'Aplicación privada · Selecciones USFQ', en: 'Private application · USFQ Varsity Teams' },
      note: {
        es: 'Esta app es de uso interno para el equipo universitario y requiere correo institucional aprobado. No tiene cuenta de prueba pública para proteger los datos reales de los jugadores.',
        en: 'This app is for internal university team use and requires an approved institutional email. It has no public demo account in order to protect real player data.',
      },
    },
  },
  {
    slug: 'lucare',
    cat: 'web',
    featured: true,
    year: '2026',
    title: 'LuCare',
    role: { es: 'PWA de salud y organización personal', en: 'Personal health and organization PWA' },
    summary: {
      es: 'Panel Hoy personalizable, gimnasio, medicamentos, sueño, hábitos y ánimo en una sola app instalable.',
      en: 'Customizable Today dashboard, gym, meds, sleep, habits and mood in one installable app.',
    },
    problem: {
      es: 'Entrenamiento, medicinas, sueño y hábitos suelen vivir en apps y notas separadas. Quería una sola, en español, que se instale en el celular.',
      en: 'Training, meds, sleep and habits usually live in separate apps and notes. I wanted a single one, in Spanish, that installs on the phone.',
    },
    did: [
      { es: 'Diseñé el panel Hoy con 14 widgets reorganizables: lo que toca ahora, en una pantalla.', en: 'Designed the Today panel with 14 customizable widgets: what is due now, on one screen.' },
      { es: 'Armé los módulos de gimnasio (plan de 5 días y temporizador), cuidado personal, medicamentos, sueño, hábitos y ánimo.', en: 'Built the gym (5-day split and rest timer), personal care, meds, sleep, habits and mood modules.' },
      { es: 'Conecté cuentas y 32 tablas con RLS en Supabase y la volví instalable como PWA con Serwist.', en: 'Wired accounts and 32 RLS-protected tables in Supabase and made it installable as a PWA with Serwist.' },
    ],
    result: {
      es: 'App en línea, con acceso por cuenta e interfaz en español de Ecuador.',
      en: 'Live app, sign-in required, with an Ecuadorian Spanish interface.',
    },
    tools: ['Next.js', 'TypeScript', 'Tailwind', 'Supabase', 'Serwist PWA'],
    live: 'https://lucare.vercel.app',
    repo: 'https://github.com/Scorpwik/lucare',
    media: 'lucare',
    hasWebm: true,
    device: 'browser',
    note: { es: 'Grabado a 60 fps con la cuenta de prueba y datos de ejemplo.', en: 'Recorded at 60 fps with the demo account and sample data.' },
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
    slug: 'ferreteria-lozada',
    cat: 'web',
    featured: true,
    year: '2026',
    title: 'Ferretería Lozada',
    role: { es: 'Catálogo, cotización PDF y panel admin para negocio familiar', en: 'Catalog, PDF quotes and admin panel for a family store' },
    summary: {
      es: 'Tienda en línea para la ferretería de Chillogallo con búsqueda inteligente, carrito, cotización en PDF y pedido por WhatsApp.',
      en: 'Online store for the Chillogallo hardware shop with smart search, cart, PDF quote and WhatsApp ordering.',
    },
    problem: {
      es: 'La ferretería de mi familia, en Chillogallo, necesitaba un catálogo en línea donde el cliente armara su pedido y lo coordinara por WhatsApp sin perder tiempo en precios desactualizados.',
      en: "My family's hardware shop in Chillogallo needed an online catalog where customers could put an order together and coordinate over WhatsApp without outdated prices.",
    },
    did: [
      { es: 'Hice el catálogo con filtros persistidos en URL, búsqueda combinada con pg_trgm y ficha de variantes.', en: 'Built the catalog with URL-persisted filters, combined pg_trgm search and variant product pages.' },
      { es: 'Armé el carrito y la cotización en PDF recalculada en servidor (Edge Function) lista para enviar por WhatsApp.', en: 'Built the cart and server-recalculated PDF quote (Edge Function) ready to send over WhatsApp.' },
      { es: 'Agregué un panel /admin cargado bajo demanda con analítica Recharts, CRUD y recorte de imágenes.', en: 'Added a lazy-loaded /admin panel with Recharts analytics, product CRUD and image cropping.' },
    ],
    result: { es: 'Tienda en línea activa con más de mil productos en catálogo.', en: 'Live online store with over a thousand catalog items.' },
    tools: ['React', 'Vite', 'TypeScript', 'Tailwind', 'Supabase', 'Vercel'],
    live: 'https://pagina-web-ferreteria-lozada.vercel.app',
    repo: 'https://github.com/Scorpwik/tienda-ferreteria-lozada',
    media: 'ferreteria',
    hasWebm: true,
    device: 'browser',
  },
  {
    slug: 'planeta',
    cat: 'web',
    featured: true,
    year: '2026',
    title: 'Planeta',
    role: { es: 'Buscador de pasantías con globo 3D', en: 'Internship finder with a 3D globe' },
    summary: {
      es: 'Cruza dos perfiles con empresas e instituciones y dibuja la distancia real sobre un globo 3D y mapa de ciudad.',
      en: 'Matches two profiles with companies and institutions and draws real distance on a 3D globe and city map.',
    },
    problem: {
      es: 'Buscar pasantías para dos personas en ciudades de Colombia y Chile obliga a comparar empresas, distancias, vivienda y trámites en pestañas sueltas.',
      en: 'Looking for internships for two people in Colombian and Chilean cities means comparing companies, distances, housing and paperwork across loose tabs.',
    },
    did: [
      { es: 'Armé el globo 3D (react-globe.gl) y el mapa de ciudad (MapLibre GL), con arcos y cálculo de ruta en OSRM.', en: 'Built the 3D globe (react-globe.gl) and city map (MapLibre GL) with arcs and OSRM route calculation.' },
      { es: 'Organicé 6 vistas: Inicio, Mapa, Oportunidades, Ofertas, Vivienda y Papeles con etiquetas de estado verificable.', en: 'Organized 6 views: Home, Map, Opportunities, Listings, Housing and Paperwork with verifiable status tags.' },
      { es: 'Añadí filtros por perfil, radio en km, stack y comparación simultánea entre dos ubicaciones.', en: 'Added filters by profile, radius in km, stack and side-by-side comparison between two locations.' },
    ],
    result: { es: 'App pública en línea, usable sin cuenta.', en: 'Public live app, usable without an account.' },
    tools: ['Next.js', 'TypeScript', 'Tailwind', 'react-globe.gl', 'MapLibre GL', 'OSRM'],
    live: 'https://internship-finder-woad.vercel.app',
    repo: 'https://github.com/Scorpwik/internship-finder',
    media: 'planeta',
    hasWebm: true,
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
    result: { es: 'PWA publicada en GitHub Pages, lista para instalar.', en: 'PWA published on GitHub Pages, ready to install.' },
    tools: ['React', 'Vite', 'TypeScript', 'Firebase', 'PWA'],
    live: 'https://scorpwik.github.io/tracker-de-gimnasio/',
    repo: 'https://github.com/Scorpwik/tracker-de-gimnasio',
    media: 'tracker',
    hasWebm: true,
    device: 'browser',
  },
];

export type Entry = {
  id: string;
  cat: Cat;
  year: string;
  title: L;
  role: L;
  href: string;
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
