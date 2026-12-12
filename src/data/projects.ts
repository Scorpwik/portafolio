export type Project = {
  slug: string;
  featured?: boolean;
  extra?: boolean;
  lab?: boolean;
  year: string;
  index: string;
  href?: string;
  repo?: string;
  image: string;
  imageAlt: string;
  hoverImage?: string;
  accent: string;
  with?: { es: string; en: string };
  title: { es: string; en: string };
  role: { es: string; en: string };
  summary: { es: string; en: string };
  tags: string[];
};

export const heroes: Project[] = [
  {
    slug: 'lucare',
    featured: true,
    year: '2026',
    index: '01',
    href: 'https://lucare.vercel.app',
    repo: 'https://github.com/Scorpwik/lucare',
    image: 'captures/lucare.jpg',
    imageAlt: 'LuCare, pantalla de acceso',
    accent: '#c51e2a',
    title: { es: 'LuCare', en: 'LuCare' },
    role: {
      es: 'PWA personal de salud y organización',
      en: 'Personal health and organization PWA',
    },
    summary: {
      es: 'Super app para el día a día: panel Hoy, gimnasio, medicamentos, sueño, hábitos y ánimo. Next.js, TypeScript, Tailwind, Supabase y PWA. Interfaz en español (Ecuador).',
      en: 'A daily super-app: Today dashboard, gym, meds, sleep, habits and mood. Next.js, TypeScript, Tailwind, Supabase and PWA. Spanish UI (Ecuador).',
    },
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'Supabase', 'PWA'],
  },
  {
    slug: 'planeta',
    featured: true,
    year: '2026',
    index: '02',
    href: 'https://internship-finder-woad.vercel.app',
    repo: 'https://github.com/Scorpwik/internship-finder',
    image: 'captures/planeta-hero.jpg',
    hoverImage: 'captures/planeta-linea.jpg',
    imageAlt: 'Planeta, globo 3D de pasantías',
    accent: '#6ea8ff',
    title: { es: 'Planeta', en: 'Planeta' },
    role: {
      es: 'Buscador de pasantías con globo 3D',
      en: 'Internship finder with a 3D globe',
    },
    summary: {
      es: 'Cruza dos perfiles con empresas e instituciones y muestra la distancia. Globo 3D, mapa de ciudad, ofertas públicas, vivienda y papeles. Next.js, TypeScript, Tailwind, react-globe.gl y MapLibre.',
      en: 'Matches two profiles with companies and institutions and plots distance. 3D globe, city map, public listings, housing and paperwork. Next.js, TypeScript, Tailwind, react-globe.gl and MapLibre.',
    },
    tags: ['Next.js', 'TypeScript', 'react-globe.gl', 'MapLibre', 'Supabase'],
  },
  {
    slug: 'interact-2-hack',
    featured: true,
    year: '2026',
    index: '03',
    href: 'https://interact-2-hack.vercel.app',
    repo: 'https://github.com/Scorpwik/interact-2-hack',
    image: 'captures/interact.jpg',
    imageAlt: 'Interact2Hack, acceso de staff',
    accent: '#b57aff',
    with: { es: 'Raymond Portilla', en: 'Raymond Portilla' },
    title: { es: 'Interact2Hack', en: 'Interact2Hack' },
    role: {
      es: 'Herramienta de staff para un hackathon',
      en: 'Hackathon staff tool',
    },
    summary: {
      es: 'Proyecto final de Desarrollo Web 2 (USFQ). El estudiante ve qué le toca ahora; el administrador ve el cumplimiento. Yo: datos, reglas y servidor. Raymond Portilla: interfaz, diseño y QA. Next.js, TypeScript, Tailwind y Supabase.',
      en: 'Final project for Web Development 2 (USFQ). Students see what is due now; admins see compliance. I handled data, rules and the server. Raymond Portilla: UI, design and QA. Next.js, TypeScript, Tailwind and Supabase.',
    },
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'Supabase'],
  },
];

export const bench: Project[] = [
  {
    slug: 'ferreteria-lozada',
    year: '2025',
    index: '04',
    href: 'https://pagina-web-ferreteria-lozada.vercel.app',
    repo: 'https://github.com/Scorpwik/tienda-ferreteria-lozada',
    image: 'captures/ferreteria.jpg',
    imageAlt: 'Tienda web de Ferretería Lozada',
    accent: '#c45c32',
    title: { es: 'Ferretería Lozada', en: 'Ferretería Lozada' },
    role: {
      es: 'Tienda del local familiar en Chillogallo',
      en: 'Storefront for the family hardware shop',
    },
    summary: {
      es: 'Catálogo, búsqueda, carrito y cotización en PDF que se coordina por WhatsApp. Panel de administración con Supabase. React, Vite, TypeScript, Tailwind y Edge Functions.',
      en: 'Catalog, search, cart and a PDF quote coordinated over WhatsApp. Admin panel on Supabase. React, Vite, TypeScript, Tailwind and Edge Functions.',
    },
    tags: ['React', 'Vite', 'TypeScript', 'Supabase', 'Tailwind'],
  },
  {
    slug: 'cartelera',
    year: '2025',
    index: '05',
    href: 'https://scorpwik.github.io/cartelera-de-peliculas/',
    repo: 'https://github.com/Scorpwik/cartelera-de-peliculas',
    image: 'captures/cartelera.jpg',
    hoverImage: 'captures/cartelera-buscar.jpg',
    imageAlt: 'Mi Cartelera Personal',
    accent: '#e35b2a',
    title: { es: 'Mi Cartelera', en: 'My Billboard' },
    role: {
      es: 'Lista personal de cine con TMDB',
      en: 'Personal movie list with TMDB',
    },
    summary: {
      es: 'Buscas títulos reales, los guardas con estado y estrellas, y armas una noche de película según el tiempo libre. React, Vite, Supabase y la API de TMDB.',
      en: 'Search real titles, save status and stars, and build a movie night from leftover time. React, Vite, Supabase and the TMDB API.',
    },
    tags: ['React', 'Vite', 'Supabase', 'TMDB'],
  },
  {
    slug: 'tracker-gimnasio',
    year: '2025',
    index: '06',
    href: 'https://scorpwik.github.io/tracker-de-gimnasio/',
    repo: 'https://github.com/Scorpwik/tracker-de-gimnasio',
    image: 'captures/tracker.jpg',
    imageAlt: 'Tracker de gimnasio, sesión de hoy',
    accent: '#7c6cff',
    title: { es: 'Tracker de gimnasio', en: 'Gym tracker' },
    role: {
      es: 'PWA para entrenar con el celular',
      en: 'Mobile-first gym PWA',
    },
    summary: {
      es: 'Rutinas, series, descanso, métricas y fotos de progreso. Guarda en el dispositivo y sincroniza con Firebase cuando hay red. React, Vite y PWA.',
      en: 'Routines, sets, rest timers, metrics and progress photos. Stores on-device and syncs with Firebase when the network is there. React, Vite and PWA.',
    },
    tags: ['React', 'Vite', 'Firebase', 'PWA'],
  },
  {
    slug: 'asistencia-baloncesto',
    extra: true,
    year: '2025',
    index: '07',
    href: 'https://scorpwik.github.io/asistencia-baloncesto/',
    repo: 'https://github.com/Scorpwik/asistencia-baloncesto',
    image: 'captures/basket.jpg',
    imageAlt: 'Asistencia de baloncesto',
    accent: '#c9a227',
    title: { es: 'Asistencia baloncesto', en: 'Basketball attendance' },
    role: {
      es: 'Pase de lista sincronizado con Sheets',
      en: 'Roll call synced to Sheets',
    },
    summary: {
      es: 'Marcas presente, falta o atraso por horario y fecha. El registro vive en Google Sheets a través de Apps Script. HTML, CSS, JavaScript y PWA.',
      en: 'Mark present, absent or late by schedule and date. Records live in Google Sheets via Apps Script. HTML, CSS, JavaScript and PWA.',
    },
    tags: ['PWA', 'Apps Script', 'Google Sheets'],
  },
  {
    slug: 'uso-de-pantallas',
    extra: true,
    year: '2025',
    index: '08',
    href: 'https://uso-de-pantallas.vercel.app',
    repo: 'https://github.com/Scorpwik/uso-de-pantallas',
    image: 'captures/pantallas.jpg',
    imageAlt: 'Informe Uso de pantallas',
    accent: '#8a7a68',
    title: { es: 'Uso de pantallas', en: 'Screen use' },
    role: {
      es: 'Informe de campo en una sola página',
      en: 'One-page field report',
    },
    summary: {
      es: 'Observación sobre el uso del celular con niños en espacios públicos de Quito. Astro, Tailwind, Decap CMS, GSAP y Lenis. Taller de Investigación, USFQ.',
      en: 'Field notes on phone use with children in public spaces in Quito. Astro, Tailwind, Decap CMS, GSAP and Lenis. Research studio, USFQ.',
    },
    tags: ['Astro', 'Tailwind', 'Decap CMS', 'GSAP'],
  },
];

export const lab: Project[] = [
  {
    slug: 'nave',
    lab: true,
    year: '2024',
    index: 'L1',
    repo: 'https://github.com/Scorpwik/demo-videojuego-nave',
    image: 'captures/nave.jpg',
    imageAlt: 'Space Shooter en Processing',
    accent: '#d08955',
    title: { es: 'Space Shooter', en: 'Space Shooter' },
    role: {
      es: 'Demo de naves en Processing',
      en: 'Processing spaceship demo',
    },
    summary: {
      es: 'Nave, enemigos, power-ups, niveles y audio. Sketch en Processing (Java). Se corre en el IDE; no hay build web.',
      en: 'Ship, enemies, power-ups, levels and audio. Processing (Java) sketch. Runs in the IDE; no web build.',
    },
    tags: ['Processing', 'Java'],
  },
  {
    slug: 'cartas',
    lab: true,
    year: '2025',
    index: 'L2',
    href: 'https://scorpwik.github.io/juego-de-mesa-cartas/',
    repo: 'https://github.com/Scorpwik/juego-de-mesa-cartas',
    image: 'captures/cartas.jpg',
    imageAlt: 'Juego de mesa de cartas',
    accent: '#e3c56a',
    title: { es: 'Mesa de cartas', en: 'Card table' },
    role: {
      es: 'Tres mazos para una ronda en grupo',
      en: 'Three decks for a group round',
    },
    summary: {
      es: 'Reto, adivinanza y categoría. Sorteo sin repetir hasta agotar el mazo, volteo y cuenta regresiva. HTML, CSS y JavaScript.',
      en: 'Challenge, riddle and category decks. Draw without repeats until empty, flip and countdown. HTML, CSS and JavaScript.',
    },
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    slug: 'unity',
    lab: true,
    year: '2025',
    index: 'L3',
    image: 'captures/unity.jpg',
    imageAlt: 'Prácticas de Unity',
    accent: '#9aa4b2',
    title: { es: 'Prácticas Unity', en: 'Unity studio' },
    role: {
      es: 'Programación 2 · C# y URP',
      en: 'Programming 2 · C# and URP',
    },
    summary: {
      es: 'Escenas de personaje, terrenos, raycasting y un juego con energía, arma y NavMesh. Curso USFQ. Repositorio de clase, sin demo pública.',
      en: 'Character scenes, terrains, raycasting and a game with energy, weapons and NavMesh. USFQ coursework. Class repo, no public demo.',
    },
    tags: ['Unity 6', 'C#', 'URP'],
  },
];

export const stackWeb = [
  'Next.js',
  'TypeScript',
  'React',
  'Tailwind',
  'Supabase',
  'Vercel',
  'Astro',
  'Vite',
];

export const stackCraft = [
  'Fotografía',
  'Photoshop',
  'Lightroom',
  'Premiere',
  'After Effects',
  'Illustrator',
  'Processing',
  'Unity',
];
