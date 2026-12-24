import type { L } from './site';

export type Swatch = {
  name: string;
  token: string;
  hex: string;
  ink?: 'light' | 'dark';
  role: L;
};

export type FlowStep = {
  id: string;
  title: L;
  route?: string;
  detail: L;
};

export type ArchNode = {
  id: string;
  layer: L;
  title: string;
  tech: string[];
  detail: L;
};

export type DataEntity = {
  name: string;
  fields: string;
  note: L;
};

export type Layer3D = {
  tag: string;
  title: L;
  items: string[];
};

export type CaseStudyData = {
  slug: string;
  accent: string;
  location?: {
    title: L;
    address: string;
    embed: string;
    link: string;
  };
  chapter1: {
    intro: L;
    interviews: L[];
    goals: L[];
    brandNote: L;
    fonts: { role: L; name: string }[];
    palette: Swatch[];
  };
  chapter2: {
    intro: L;
    sections: { route: string; title: L; note: L }[];
    features: L[];
    flowTitle: L;
    flow: FlowStep[];
    layers3d: Layer3D[];
  };
  chapter3: {
    intro: L;
    hostingSummary: L;
    architecture: ArchNode[];
    dataModel: DataEntity[];
    testing: L[];
    docs: string[];
  };
};

export const caseStudies: Record<string, CaseStudyData> = {
  interact2hack: {
    slug: 'interact2hack',
    accent: '#A46CFB',
    chapter1: {
      intro: {
        es: 'Interact2Hack nace para operar en tiempo real la hackatón de Diseño de Medios Interactivos (USFQ). El trabajo empezó levantando 16 preguntas de negocio con el equipo organizador y validando el prototipo en una demo real el 2 de diciembre de 2026.',
        en: 'Interact2Hack was built to run the Interactive Media Design hackathon (USFQ) in real time. Discovery started with 16 business questions for the organizing team and a live client demo on December 2, 2026.',
      },
      interviews: [
        {
          es: 'Guía de 16 preguntas al cliente (P-01 a P-16 en docs/cliente/preguntas.md) sobre roles de staff, asignación por lugar, horarios, tareas urgentes y criterio de vencimiento.',
          en: '16-question client discovery guide (P-01 to P-16 in docs/cliente/preguntas.md) covering staff roles, venue assignment, shifts, urgent tasks and deadline rules.',
        },
        {
          es: 'Demo con cliente el 2 de diciembre de 2026 (docs/cliente/demo-2-dic.md): se aprobaron los 8 acuerdos clave, incluida la regla R24 (permitir terminar tareas en ejecución ya vencidas), orden pendiente-primero, tareas urgentes para todo el staff, registro con cualquier correo autorizado por admin, desmarcar pasos, reapertura de tareas completadas y hora de Ecuador (America/Guayaquil).',
          en: 'Client demo on December 2, 2026 (docs/cliente/demo-2-dic.md): all 8 key decisions approved, including rule R24 (finish overdue in-progress tasks), pending-first board order, urgent tasks for all staff, any admin-registered email, unchecking steps, reopening completed tasks and Ecuador time (America/Guayaquil).',
        },
        {
          es: 'Con Raymond Portilla nos reunimos con los organizadores de la hackatón de Diseño de Medios Interactivos de la USFQ para entender cómo coordinaban al staff durante el evento. Juntamos sus objetivos, la identidad de la marca y los colores, y diseñamos la app desde cero: bocetos, documentos de diseño como el brand board Señal Neón y pruebas pensadas para su forma de trabajar.',
          en: 'Raymond Portilla and I met with the organizers of the USFQ Interactive Media Design hackathon to understand how they coordinated staff during the event. We gathered their goals, brand identity and colors, and designed the app from scratch: sketches, design documents such as the Señal Neón brand board, and tests tailored to the way they work.',
        },
      ],
      goals: [
        { es: 'Operar desde el celular durante la hackatón con lectura inmediata en pasillos y salas.', en: 'Operate from phones during the hackathon with instant legibility in halls and rooms.' },
        { es: 'Separar claramente la vista de staff (Mis tareas, Por lugar) de la vista de administración (Tablero, Personas, Lugares).', en: 'Keep staff views (My tasks, By venue) cleanly separated from admin views (Board, People, Venues).' },
        { es: 'Mantener un ámbito demo aislado (ambito_demo) para probar el sistema sin ensuciar datos del evento real.', en: 'Maintain an isolated demo scope (ambito_demo) to test the system without touching live event data.' },
      ],
      brandNote: {
        es: 'Identidad “Señal Neón v1.0” inspirada en tableros de salidas de aeropuerto: fondo negro profundo, morado institucional de Interact2Hack y semáforo de urgencia (lima, ámbar, rojo) para leer estados a un vistazo.',
        en: '“Señal Neón v1.0” visual identity inspired by airport departure boards: deep black canvas, Interact2Hack purple and status signal colors (lime, amber, red) readable at a glance.',
      },
      fonts: [
        { role: { es: 'Títulos y contadores', en: 'Display & counters' }, name: 'Big Shoulders Display' },
        { role: { es: 'Interfaz y cuerpo', en: 'UI & body' }, name: 'Sora' },
      ],
      palette: [
        { name: 'Negro', token: '--i2h-negro', hex: '#050307', ink: 'light', role: { es: 'Lienzo base de alto contraste', en: 'High-contrast base canvas' } },
        { name: 'Tinta', token: '--i2h-tinta', hex: '#0B0612', ink: 'light', role: { es: 'Superficie de tarjetas y paneles', en: 'Card and panel surface' } },
        { name: 'Morado', token: '--i2h-morado', hex: '#A46CFB', ink: 'dark', role: { es: 'Acento principal y acciones activas', en: 'Primary accent and active states' } },
        { name: 'Morado profundo', token: '--i2h-morado-profundo', hex: '#5B2BB5', ink: 'light', role: { es: 'Bordes énfasis y focos de sección', en: 'Emphasis borders and section focus' } },
        { name: 'Lima', token: '--i2h-lima', hex: '#5CF000', ink: 'dark', role: { es: 'Estado en ejecución / completado', en: 'In-progress / completed status' } },
        { name: 'Ámbar', token: '--sdt-ambar', hex: '#FFB020', ink: 'dark', role: { es: 'Alerta por vencer', en: 'Due-soon warning' } },
        { name: 'Rojo', token: '--sdt-rojo', hex: '#FF5C5C', ink: 'dark', role: { es: 'Tarea vencida o crítica', en: 'Overdue or critical task' } },
      ],
    },
    chapter2: {
      intro: {
        es: 'La interfaz reduce clics en momentos de alta presión: el staff ve primero lo urgente y pendiente, marca pasos individuales y el tablero de administración se actualiza en tiempo real.',
        en: 'The interface minimizes taps under pressure: staff see urgent and pending items first, check off individual steps and the admin board updates in real time.',
      },
      sections: [
        { route: '/mis-tareas', title: { es: 'Mis tareas (staff)', en: 'My tasks (staff)' }, note: { es: 'Lista filtrable por vencimiento y búsqueda, con tareas urgentes visibles para todo el equipo.', en: 'Filterable list by deadline and search, with urgent tasks visible to all staff.' } },
        { route: '/tarea/[id]', title: { es: 'Detalle y pasos', en: 'Detail & steps' }, note: { es: 'Checklist de pasos (marcables y desmarcables), compañeros asignados, observaciones y regla R24.', en: 'Step checklist (check/uncheck), assigned teammates, notes and rule R24.' } },
        { route: '/tablero', title: { es: 'Tablero de operación (admin)', en: 'Operations board (admin)' }, note: { es: 'Indicador porcentual de avance, conteos por estado, orden por vencimiento o por lugar y creación rápida.', en: 'Completion gauge, counts by state, sort by deadline or venue and quick creation.' } },
        { route: '/usuarios · /lugares', title: { es: 'Personas y Lugares', en: 'People & Venues' }, note: { es: 'Gestión de staff, disponibilidad por horario del día y catálogo de salas del evento.', en: 'Staff management, shift availability and event room catalog.' } },
      ],
      features: [
        { es: 'Actualización en tiempo real mediante Supabase Realtime para evitar recargas manuales.', en: 'Real-time updates via Supabase Realtime to avoid manual refreshes.' },
        { es: 'Regla R24: una tarea ya en ejecución se puede terminar aunque cruce la hora límite, registrándola fuera de hora.', en: 'Rule R24: an in-progress task can still be finished past its deadline and logged as late.' },
        { es: 'Trabajo en equipo: Joshua a cargo de datos, reglas, servidor, Supabase y Vercel; Raymond Portilla en interfaz, DESIGN.md, componentes, PWA y QA.', en: 'Team split: Joshua on data, rules, server, Supabase and Vercel; Raymond Portilla on UI, DESIGN.md, components, PWA and QA.' },
      ],
      flowTitle: { es: 'Flujo operativo en vivo', en: 'Live operations flow' },
      flow: [
        { id: '1', title: { es: 'Admin crea tarea', en: 'Admin creates task' }, route: '/tablero', detail: { es: 'Define título, lugar, hora límite (America/Guayaquil), urgencia, pasos y responsables.', en: 'Sets title, venue, deadline (America/Guayaquil), urgency, steps and assignees.' } },
        { id: '2', title: { es: 'Server Action + Zod', en: 'Server Action + Zod' }, route: 'Supabase RLS', detail: { es: 'Valida permisos por rol y guarda la tarea dentro del ámbito activo (evento real o demo).', en: 'Validates role permissions and writes within the active scope (live event or demo).' } },
        { id: '3', title: { es: 'Staff recibe y ejecuta', en: 'Staff receives & executes' }, route: '/mis-tareas', detail: { es: 'El estudiante ve la tarjeta priorizada, abre el detalle y marca cada paso completado.', en: 'Student sees the prioritized card, opens detail and checks off each step.' } },
        { id: '4', title: { es: 'Sincronización Realtime', en: 'Realtime sync' }, route: '/tablero', detail: { es: 'El porcentaje global y los contadores por estado se actualizan al instante para administración.', en: 'Global progress and state counters update instantly for admins.' } },
      ],
      layers3d: [
        { tag: 'UI · PWA', title: { es: 'Señal Neón + Next.js App Router', en: 'Señal Neón + Next.js App Router' }, items: ['/mis-tareas', '/tarea/[id]', '/tablero', '/usuarios'] },
        { tag: 'Lógica · Reglas', title: { es: 'Server Actions + Zod + R24', en: 'Server Actions + Zod + R24' }, items: ['America/Guayaquil', 'Urgentes globales', 'Ámbito demo'] },
        { tag: 'Datos · Realtime', title: { es: 'Supabase Postgres + RLS', en: 'Supabase Postgres + RLS' }, items: ['15 migraciones SQL', 'Realtime channels', '91 tests Vitest'] },
      ],
    },
    chapter3: {
      intro: {
        es: 'La arquitectura separa de forma estricta la validación de reglas de negocio, las políticas RLS por rol y un entorno demo independiente para mostrar el producto sin riesgos.',
        en: 'The architecture cleanly separates business-rule validation, role-based RLS policies and an independent demo scope for risk-free previews.',
      },
      hostingSummary: {
        es: 'Frontend y Server Actions desplegados en Vercel; autenticación, Postgres, RLS y Realtime en Supabase.',
        en: 'Frontend and Server Actions deployed on Vercel; authentication, Postgres, RLS and Realtime on Supabase.',
      },
      architecture: [
        { id: 'ui', layer: { es: 'Capa 01 · Cliente', en: 'Layer 01 · Client' }, title: 'Next.js 16 · React 19 · Tailwind 4', tech: ['TypeScript', 'PWA', 'Sora + Big Shoulders'], detail: { es: 'Vistas móviles optimizadas para operación rápida con suscripciones en vivo.', en: 'Mobile-first views tuned for fast operations with live subscriptions.' } },
        { id: 'api', layer: { es: 'Capa 02 · Servidor', en: 'Layer 02 · Server' }, title: 'Server Actions + Zod', tech: ['Regla R24', 'TZ Guayaquil', 'Auth cookies'], detail: { es: 'Validación estricta de estados, transiciones de tareas y aislamiento por ambito_demo.', en: 'Strict state validation, task transitions and ambito_demo isolation.' } },
        { id: 'db', layer: { es: 'Capa 03 · Datos', en: 'Layer 03 · Data' }, title: 'Supabase Postgres + RLS + Realtime', tech: ['15 migraciones', 'Row Level Security', 'Auth'], detail: { es: 'Políticas de lectura y escritura por rol (admin vs staff) directamente en Postgres.', en: 'Read/write policies by role (admin vs staff) enforced directly in Postgres.' } },
        { id: 'host', layer: { es: 'Capa 04 · Despliegue', en: 'Layer 04 · Hosting' }, title: 'Vercel + Vitest', tech: ['CI/Preview deploys', '17 archivos de test', '91 pruebas'], detail: { es: 'Despliegue continuo en Vercel respaldado por suite de pruebas de reglas y dominio.', en: 'Continuous deployment on Vercel backed by a domain and rules test suite.' } },
      ],
      dataModel: [
        { name: 'usuarios / perfiles', fields: 'id · rol · horario · ambito_demo', note: { es: 'Distingue administradores y staff y separa el entorno real del demo.', en: 'Distinguishes admins and staff and isolates live vs demo scopes.' } },
        { name: 'tareas', fields: 'id · titulo · estado · urgente · limite · lugar_id', note: { es: 'Controla estados pendiente, en ejecución, vencida, completada y fuera de hora.', en: 'Tracks pending, in-progress, overdue, completed and late states.' } },
        { name: 'pasos_tarea', fields: 'id · tarea_id · orden · completado', note: { es: 'Permite marcar y desmarcar subtareas y calcula el progreso.', en: 'Supports checking/unchecking sub-steps and drives completion progress.' } },
        { name: 'lugares y asignaciones', fields: 'lugar_id · usuario_id · tarea_id', note: { es: 'Relaciona responsables múltiples con cada sala o punto del evento.', en: 'Maps multiple assignees to each venue or station.' } },
      ],
      testing: [
        { es: '17 archivos de pruebas con Vitest (91 tests en total) validando reglas de estado, horarios y validadores.', en: '17 Vitest test files (91 tests total) covering state rules, schedules and validators.' },
        { es: 'Validación funcional directa con el cliente en la demo del 2 de diciembre de 2026.', en: 'Direct functional validation with the client during the Dec 2, 2026 demo.' },
      ],
      docs: ['docs/prd/PRD.md', 'docs/cliente/preguntas.md', 'docs/cliente/demo-2-dic.md', 'docs/diseno/brand-board.html', 'docs/diseno/bocetos.html', 'DESIGN.md'],
    },
  },

  'selecciones-usfq': {
    slug: 'selecciones-usfq',
    accent: '#C6F432',
    chapter1: {
      intro: {
        es: 'Selecciones USFQ centraliza la gestión diaria de los equipos masculino y femenino de baloncesto universitario: asistencia en cancha, aprobación de cuentas institucionales, reportes y cartilla semanal de tiros.',
        en: 'Selecciones USFQ centralizes daily operations for the men’s and women’s university basketball teams: court-side roll call, institutional account approvals, reports and weekly shot logs.',
      },
      interviews: [
        {
          es: 'Me reuní con mi profesor y entrenador de las selecciones de baloncesto de la USFQ. Quería dejar atrás las listas de asistencia en papel y pasar a un registro digital que se pudiera usar desde el celular al borde de la cancha.',
          en: 'I met with my professor and coach of the USFQ basketball teams. He wanted to leave paper attendance sheets behind and move to a digital record that could be used from a phone at the edge of the court.',
        },
        {
          es: 'También pidió que el análisis fuera más fácil: ver la asistencia y el avance sin revisar hoja por hoja, y poder comparar entre equipos (Femenino, Masculino y Club Dragones).',
          en: 'He also asked for easier analysis: reviewing attendance and progress without going sheet by sheet, and being able to compare across teams (women’s, men’s and Club Dragones).',
        },
        {
          es: 'En las reuniones revisamos cómo se pasaba lista en cada entrenamiento y qué reportes necesitaba después. De ahí salieron el pase de lista móvil, el historial con gráficas, la exportación a Excel y, más adelante, la cartilla de tiros para los jugadores.',
          en: 'In those meetings we reviewed how roll was taken at each practice and which reports he needed afterwards. That led to mobile roll call, history with charts, Excel export and, later, the shot log for players.',
        },
      ],
      goals: [
        { es: 'Pasar lista en segundos con una mano y consultar asistencia por equipo, grupo o jugador.', en: 'Take roll in seconds one-handed and review attendance by team, group or player.' },
        { es: 'Proteger los datos personales de los jugadores: acceso solo con correo institucional aprobado y sin exponer registros individuales de otros compañeros.', en: 'Protect player privacy: institutional email approval only, never exposing other teammates’ raw rows.' },
        { es: 'Motivar la práctica individual con una cartilla visual de tiros por zona de cancha y comparativa agregada entre selecciones.', en: 'Support individual practice with a court-zone shot log and aggregated team comparisons.' },
      ],
      brandNote: {
        es: 'Dirección visual “cancha de noche”: tinta oscura (#0B0B0C), superficies translúcidas con blur de 16 px y un único acento lima (#C6F432) usado con regla estricta de contraste (nunca texto blanco sobre lima).',
        en: '“Night court” visual direction: deep ink (#0B0B0C), 16px blurred glass surfaces and a single lime accent (#C6F432) with strict contrast discipline (never white text on lime).',
      },
      fonts: [
        { role: { es: 'Interfaz y títulos', en: 'UI & display' }, name: 'Geist Sans' },
        { role: { es: 'Métricas y códigos', en: 'Metrics & codes' }, name: 'Geist Mono' },
      ],
      palette: [
        { name: 'Ink', token: '--ink', hex: '#0B0B0C', ink: 'light', role: { es: 'Fondo principal “cancha de noche”', en: 'Primary “night court” background' } },
        { name: 'Popover', token: '--popover', hex: '#161618', ink: 'light', role: { es: 'Tarjetas elevadas y menús', en: 'Elevated cards and menus' } },
        { name: 'Lime', token: '--lime', hex: '#C6F432', ink: 'dark', role: { es: 'Único acento de acción y progreso (siempre con texto oscuro)', en: 'Single action & progress accent (always with dark ink)' } },
        { name: 'Paper', token: '--paper', hex: '#FFFFFF', ink: 'dark', role: { es: 'Texto principal de máxima legibilidad', en: 'Primary high-legibility text' } },
        { name: 'Muted copy', token: '--muted-copy', hex: '#C8C8CC', ink: 'dark', role: { es: 'Etiquetas secundarias y metadatos', en: 'Secondary labels and metadata' } },
      ],
    },
    chapter2: {
      intro: {
        es: 'La app separa dos experiencias: operación y analítica para entrenadores/administradores, y registro rápido de tiros con mapa de cancha para cada jugador aprobado.',
        en: 'The app separates two experiences: operations and analytics for coaches/admins, and fast court-map shot logging for each approved player.',
      },
      sections: [
        { route: '/entrar · /registro · /pendiente', title: { es: 'Acceso institucional y espera', en: 'Institutional access & wait states' }, note: { es: 'Registro con correo @estud.usfq.edu.ec y código Banner de 8 dígitos; aprobación manual del entrenador.', en: 'Sign-up with @estud.usfq.edu.ec and 8-digit Banner ID; manual coach approval.' } },
        { route: '/asistencia · /asistencia/historial', title: { es: 'Pasar lista e historial', en: 'Roll call & history' }, note: { es: 'Registro rápido por sesión, estados de asistencia y revisión por fecha.', en: 'Fast per-session attendance entry and date-based history.' } },
        { route: '/analisis · /panel', title: { es: 'Análisis, Excel y Panel', en: 'Analytics, Excel & Panel' }, note: { es: 'Gráficas con Recharts, libros .xlsx generados con ExcelJS y gestión de equipos, grupos y posiciones.', en: 'Recharts analytics, ExcelJS .xlsx exports and team/group/position management.' } },
        { route: '/tiros · /tiros/estadisticas', title: { es: 'Cartilla de tiros', en: 'Shot log' }, note: { es: 'Mapa de zonas en cancha (ShotZoneMap), tiros libres y progreso hacia la meta de 1 000 tiros semanales.', en: 'Court zone map (ShotZoneMap), free throws and progress toward the 1,000 weekly shot goal.' } },
      ],
      features: [
        { es: 'Exportación directa a Excel (ExcelJS) para reportes administrativos del equipo.', en: 'Direct Excel export (ExcelJS) for team administrative reports.' },
        { es: 'Estadísticas agregadas masculino vs. femenino sin exponer registros crudos de otros estudiantes.', en: 'Aggregated men’s vs. women’s stats without exposing other students’ raw rows.' },
        { es: 'Verificación de accesibilidad y rendimiento documentada con reportes de Lighthouse.', en: 'Accessibility and performance checks documented with Lighthouse reports.' },
      ],
      flowTitle: { es: 'Flujo de aprobación, asistencia y tiros', en: 'Approval, attendance & shot flow' },
      flow: [
        { id: '1', title: { es: 'Registro Banner + Correo', en: 'Banner + Email signup' }, route: '/registro', detail: { es: 'Validación con Zod (@estud.usfq.edu.ec + 8 dígitos). El perfil queda en estado pendiente.', en: 'Zod validation (@estud.usfq.edu.ec + 8 digits). Profile enters pending state.' } },
        { id: '2', title: { es: 'Aprobación del entrenador', en: 'Coach approval' }, route: '/panel', detail: { es: 'El coach asigna equipo (masculino/femenino) y posición para habilitar acceso completo.', en: 'Coach assigns team (men’s/women’s) and position to unlock full access.' } },
        { id: '3', title: { es: 'Pase de lista y análisis', en: 'Roll call & analytics' }, route: '/asistencia', detail: { es: 'Se registra la práctica, se recalculan porcentajes en Recharts y se exporta a Excel.', en: 'Practice is logged, Recharts percentages update and Excel reports export.' } },
        { id: '4', title: { es: 'Cartilla semanal de tiros', en: 'Weekly shot log' }, route: '/tiros', detail: { es: 'El jugador carga tiros por zona de cancha y sigue su meta semanal de 1 000 tiros.', en: 'Player logs shots by court zone and tracks their 1,000 weekly shot target.' } },
      ],
      layers3d: [
        { tag: 'Interfaz · Cancha de noche', title: { es: 'Next.js 16 + shadcn/ui + Recharts', en: 'Next.js 16 + shadcn/ui + Recharts' }, items: ['ShotZoneMap', 'Pasar lista móvil', 'Geist Sans/Mono'] },
        { tag: 'Validación · Exportación', title: { es: 'React Hook Form + Zod + ExcelJS', en: 'React Hook Form + Zod + ExcelJS' }, items: ['Reglas Banner', 'Estados pending/approved', 'Export .xlsx'] },
        { tag: 'Seguridad · Datos', title: { es: 'Supabase Auth + Postgres RLS', en: 'Supabase Auth + Postgres RLS' }, items: ['6 migraciones SQL', '20 archivos de tests', 'Playwright E2E'] },
      ],
    },
    chapter3: {
      intro: {
        es: 'Desarrollada por fases (auth, asistencia, reportes, tiros, estadísticas y movimiento) con foco en privacidad de datos estudiantiles y pruebas automatizadas.',
        en: 'Built in structured phases (auth, attendance, reports, shots, stats and motion) with strong student-data privacy and automated tests.',
      },
      hostingSummary: {
        es: 'Desplegada en Vercel (selecciones-usfq.vercel.app) con autenticación y base Postgres/RLS en Supabase; repositorio privado.',
        en: 'Deployed on Vercel (selecciones-usfq.vercel.app) with Supabase Auth & Postgres/RLS; private repository.',
      },
      architecture: [
        { id: 'ui', layer: { es: 'Capa 01 · Cliente', en: 'Layer 01 · Client' }, title: 'Next.js 16 · React 19 · Tailwind 4 · shadcn/ui', tech: ['Recharts', 'ShotZoneMap', 'Geist'], detail: { es: 'Interfaz oscura de alto contraste optimizada para uso en cancha y celular.', en: 'High-contrast dark interface tuned for court-side mobile use.' } },
        { id: 'api', layer: { es: 'Capa 02 · Acciones y Reportes', en: 'Layer 02 · Actions & Reports' }, title: 'Server Actions + Zod + ExcelJS', tech: ['React Hook Form', 'Zod', 'ExcelJS'], detail: { es: 'Aprobación de perfiles, registro de sesiones y generación de archivos .xlsx.', en: 'Profile approvals, session logging and .xlsx workbook generation.' } },
        { id: 'db', layer: { es: 'Capa 03 · Base de datos', en: 'Layer 03 · Database' }, title: 'Supabase Auth + Postgres RLS', tech: ['6 migraciones', 'Roles coach/student', 'Privacidad'], detail: { es: 'Aislamiento estricto por rol y usuario; vistas agregadas para estadísticas de equipo.', en: 'Strict role and user isolation; aggregated views for team statistics.' } },
        { id: 'qa', layer: { es: 'Capa 04 · Calidad y Hosting', en: 'Layer 04 · QA & Hosting' }, title: 'Vercel + Vitest + Playwright', tech: ['20 archivos de test', 'Husky + Prettier', 'Lighthouse'], detail: { es: 'Pruebas unitarias, RLS y E2E en navegador junto a auditorías de Lighthouse.', en: 'Unit, RLS and browser E2E tests alongside Lighthouse audits.' } },
      ],
      dataModel: [
        { name: 'profiles', fields: 'id · role · status · nombres · apellidos · correo · banner_code · team', note: { es: 'Controla flujo pendiente/aprobado/rechazado y vincula equipo y posición.', en: 'Drives pending/approved/rejected state and links team and position.' } },
        { name: 'teams / groups / positions', fields: 'id · nombre · categoria', note: { es: 'Estructura selecciones masculina y femenina y sus grupos de trabajo.', en: 'Structures men’s and women’s squads and training groups.' } },
        { name: 'attendance_sessions & records', fields: 'session_id · fecha · profile_id · estado', note: { es: 'Historial de entrenamientos y fuente para Recharts y ExcelJS.', en: 'Practice history powering Recharts analytics and ExcelJS exports.' } },
        { name: 'shot_logs', fields: 'id · profile_id · zona · acertados · intentados · semana', note: { es: 'Registra tiros por zona de cancha y progreso hacia la meta semanal.', en: 'Tracks shots per court zone and progress toward the weekly goal.' } },
      ],
      testing: [
        { es: '20 archivos de pruebas combinando Vitest (esquemas, errores, reglas RLS) y Playwright E2E.', en: '20 test files combining Vitest (schemas, errors, RLS rules) and Playwright E2E.' },
        { es: 'Hooks con Husky, formato con Prettier y auditorías de rendimiento en docs/lighthouse.', en: 'Husky hooks, Prettier formatting and performance audits in docs/lighthouse.' },
      ],
      docs: ['docs/decisiones.md', 'docs/lighthouse/', 'supabase/migrations/ (6 migraciones)', 'src/features/auth/rls.test.ts'],
    },
  },

  lucare: {
    slug: 'lucare',
    accent: '#C51E2A',
    chapter1: {
      intro: {
        es: 'LuCare nace como un proyecto personal para reunir en una sola PWA instalable todo lo que normalmente queda disperso: entrenamiento de gimnasio, medicamentos, citas, sueño, hábitos y estado de ánimo.',
        en: 'LuCare started as a personal project to bring together in one installable PWA everything usually scattered across apps: gym training, meds, appointments, sleep, habits and mood.',
      },
      interviews: [
        {
          es: 'Investigación basada en uso diario real en Ecuador: fricción al saltar entre 4 o 5 apps distintas (notas de gimnasio, alarmas de pastillas, registro de sueño y lista de hábitos).',
          en: 'Discovery grounded in real daily use in Ecuador: friction of jumping across 4–5 separate apps (gym notes, pill alarms, sleep logs and habit lists).',
        },
        {
          es: 'Antes del rediseño v0.2 les pedí a personas cercanas que probaran la primera versión durante unos días. El comentario que más se repitió fue que había que entrar a varios módulos para saber qué tocaba hacer en el día, así que el panel Hoy pasó a ser el centro de la app.',
          en: 'Before the v0.2 redesign I asked people close to me to try the first version for a few days. The most repeated comment was that you had to open several modules to know what was due that day, so the Today panel became the center of the app.',
        },
        {
          es: 'También notaron que los módulos se sentían parecidos entre sí y que algunas cifras costaban de leer en el celular. Eso llevó a dar un color propio a cada módulo (gimnasio, cuidado, sueño, medicación), usar la tipografía Doto para horas y cifras, y dejar que cada persona ordene y cambie el tamaño de los widgets de Hoy.',
          en: 'They also noticed that the modules felt too similar and that some numbers were hard to read on a phone. That led to giving each module its own color (gym, care, sleep, medication), using the Doto typeface for times and figures, and letting each person reorder and resize the Today widgets.',
        },
      ],
      goals: [
        { es: 'Abrir la app y ver en el panel Hoy exactamente lo que toca ahora sin navegar menús profundos.', en: 'Open the app and see on the Today panel exactly what is due now without deep menus.' },
        { es: 'Soportar un plan serio de hipertrofia de 5 días con series efectivas, RIR y temporizador de descanso.', en: 'Support a 5-day hypertrophy split with effective sets, RIR and a live rest timer.' },
        { es: 'Funcionar como PWA instalable con modo claro cálido de papel y modo oscuro de bajo brillo.', en: 'Work as an installable PWA with a warm paper light theme and low-glare dark mode.' },
      ],
      brandNote: {
        es: 'Sistema visual táctil documentado en docs/redesign-spec.md: fondo cálido tipo papel (#E8E2D8), rojo editorial (#C51E2A) para acciones clave, acentos por módulo (gimnasio, piel, sueño, medicación) y tipografía Doto de matriz de puntos para horas y cifras.',
        en: 'Tactile visual system documented in docs/redesign-spec.md: warm paper ground (#E8E2D8), editorial red (#C51E2A) for key actions, module-coded accents (gym, skin, sleep, meds) and dot-matrix Doto for clocks and numbers.',
      },
      fonts: [
        { role: { es: 'Interfaz principal', en: 'Primary UI' }, name: 'IBM Plex Sans' },
        { role: { es: 'Etiquetas y datos', en: 'Labels & data' }, name: 'IBM Plex Mono' },
        { role: { es: 'Relojes y cifras', en: 'Clocks & numerals' }, name: 'Doto (dot-matrix)' },
      ],
      palette: [
        { name: 'Papel base', token: '--background', hex: '#E8E2D8', ink: 'dark', role: { es: 'Fondo cálido modo claro', en: 'Warm light-mode canvas' } },
        { name: 'Superficie', token: '--surface', hex: '#F6F1EA', ink: 'dark', role: { es: 'Tarjetas del panel Hoy', en: 'Today dashboard cards' } },
        { name: 'Rojo primario', token: '--primary', hex: '#C51E2A', ink: 'light', role: { es: 'Acciones principales y alertas', en: 'Primary actions and alerts' } },
        { name: 'Gimnasio', token: '--gym', hex: '#2C4A38', ink: 'light', role: { es: 'Módulo de entrenamiento', en: 'Training module accent' } },
        { name: 'Sueño', token: '--sleep', hex: '#2F4458', ink: 'light', role: { es: 'Módulo de descanso y gráficas', en: 'Sleep & chart module accent' } },
        { name: 'Cuidado', token: '--skin', hex: '#7A4E42', ink: 'light', role: { es: 'Rutinas de piel y cuidado', en: 'Skincare & personal care' } },
        { name: 'Medicación', token: '--pillc', hex: '#5A3C58', ink: 'light', role: { es: 'Tomas y recordatorios', en: 'Medication doses & reminders' } },
        { name: 'Ámbar racha', token: '--amber', hex: '#F0B429', ink: 'dark', role: { es: 'Rachas de hábitos', en: 'Habit streaks' } },
      ],
    },
    chapter2: {
      intro: {
        es: 'El panel Hoy funciona como centro de control con 14 widgets arrastrables y redimensionables; cada tarjeta sirve tanto para actuar rápido como para entrar a su módulo completo.',
        en: 'The Today panel acts as a control center with 14 draggable, resizable widgets; every card supports quick actions or deep entry into its full module.',
      },
      sections: [
        { route: '/hoy', title: { es: 'Panel Hoy personalizable', en: 'Customizable Today panel' }, note: { es: '14 widgets reorganizables con medicación, rutina, citas, gimnasio, tareas y métricas corporales.', en: '14 customizable widgets for meds, routines, appointments, gym, tasks and body metrics.' } },
        { route: '/gimnasio', title: { es: 'Gimnasio (plan 5 días)', en: 'Gym (5-day split)' }, note: { es: 'Calentamiento, series de aproximación, volumen efectivo por músculo y sesión en vivo con temporizador.', en: 'Warm-up, ramp-up sets, effective volume per muscle and live session with rest timer.' } },
        { route: '/sueno-habitos · /mente', title: { es: 'Sueño, hábitos y mente', en: 'Sleep, habits & mind' }, note: { es: 'Registro diario con gráficas de horas/calidad, rachas, diario de ánimo y respiración 4-4-4.', en: 'Daily logs with hours/quality charts, streaks, mood journal and 4-4-4 breathing.' } },
        { route: '/cuidado · /cuerpo · /agenda', title: { es: 'Salud y agenda', en: 'Health & agenda' }, note: { es: 'Cuidado personal, medicinas, citas médicas, peso/medidas y pasos.', en: 'Personal care, meds, medical appointments, weight/measurements and steps.' } },
      ],
      features: [
        { es: 'Panel Hoy modular con disposición persistida por usuario.', en: 'Modular Today layout persisted per user.' },
        { es: 'Cuenta demo pública (demo@lucare.example) con datos precargados y protección contra cambios de contraseña/correo.', en: 'Public demo account (demo@lucare.example) preloaded with sample data and locked against credential changes.' },
        { es: 'Instalable en celular mediante Service Worker configurado con Serwist.', en: 'Phone-installable via Service Worker configured with Serwist.' },
      ],
      flowTitle: { es: 'Flujo diario desde el panel Hoy', en: 'Daily flow from the Today panel' },
      flow: [
        { id: '1', title: { es: 'Abrir Hoy', en: 'Open Today' }, route: '/hoy', detail: { es: 'Muestra la próxima toma de medicación, rutina de mañana, sesión de gimnasio y citas cercanas.', en: 'Surfaces next med dose, morning routine, gym session and upcoming appointments.' } },
        { id: '2', title: { es: 'Acción directa o módulo', en: 'Quick action or module' }, route: '/gimnasio', detail: { es: 'Un toque registra hábitos/tomas o abre la sesión de entrenamiento con temporizador.', en: 'One tap logs habits/doses or opens the live training session with timer.' } },
        { id: '3', title: { es: 'Persistencia RLS', en: 'RLS persistence' }, route: 'Supabase', detail: { es: 'Cada escritura se aísla por auth.uid() en 32 tablas relacionales.', en: 'Every write is isolated by auth.uid() across 32 relational tables.' } },
        { id: '4', title: { es: 'Tendencias y rachas', en: 'Trends & streaks' }, route: '/sueno-habitos', detail: { es: 'Actualiza gráficas de sueño, volumen semanal por músculo y rachas activas.', en: 'Updates sleep charts, weekly muscle volume and active streaks.' } },
      ],
      layers3d: [
        { tag: 'UI · PWA', title: { es: 'Next.js 16 + shadcn/ui + Serwist', en: 'Next.js 16 + shadcn/ui + Serwist' }, items: ['14 widgets Hoy', 'Doto + IBM Plex', 'Claro y Oscuro'] },
        { tag: 'Módulos · Dominio', title: { es: '7 áreas de salud personal', en: '7 personal health areas' }, items: ['Gimnasio 5d', 'Medicación', 'Sueño y hábitos', 'Mente 4-4-4'] },
        { tag: 'Datos · Aislamiento', title: { es: 'Supabase Postgres + RLS', en: 'Supabase Postgres + RLS' }, items: ['32 tablas RLS', '9 migraciones', 'Cuenta demo segura'] },
      ],
    },
    chapter3: {
      intro: {
        es: 'A pesar de ser una app personal, está modelada con rigor multiusuario: 32 tablas en Postgres con Row Level Security y despliegue continuo en Vercel.',
        en: 'Though built as a personal app, it is modeled with strict multi-user isolation: 32 Postgres tables with Row Level Security and continuous deploys on Vercel.',
      },
      hostingSummary: {
        es: 'App y PWA en Vercel (lucare.vercel.app) conectada a proyecto dedicado de Supabase.',
        en: 'App and PWA on Vercel (lucare.vercel.app) connected to a dedicated Supabase project.',
      },
      architecture: [
        { id: 'ui', layer: { es: 'Capa 01 · PWA', en: 'Layer 01 · PWA' }, title: 'Next.js 16 · React 19 · Tailwind 4 · Serwist', tech: ['shadcn/ui', 'Service Worker', 'Responsive'], detail: { es: 'Interfaz instalable en móvil y escritorio con sistema de temas claro/oscuro.', en: 'Installable mobile & desktop interface with light/dark theme tokens.' } },
        { id: 'state', layer: { es: 'Capa 02 · Lógica', en: 'Layer 02 · Logic' }, title: 'App Router + Server/Client Sync', tech: ['TypeScript', 'Widget layout', 'Timers'], detail: { es: 'Cálculo de volumen muscular semanal, rachas de hábitos y disposición del panel Hoy.', en: 'Weekly muscle-volume math, habit streaks and Today widget layout.' } },
        { id: 'db', layer: { es: 'Capa 03 · Datos', en: 'Layer 03 · Data' }, title: 'Supabase Auth + 32 tablas Postgres', tech: ['9 migraciones', 'RLS por usuario', 'Demo seed'], detail: { es: 'Aislamiento estricto por cuenta para salud, citas, rutinas y métricas corporales.', en: 'Strict per-account isolation across health, appointments, routines and body metrics.' } },
        { id: 'host', layer: { es: 'Capa 04 · Hosting', en: 'Layer 04 · Hosting' }, title: 'Vercel', tech: ['Preview deploys', 'Edge headers', 'HTTPS PWA'], detail: { es: 'Publicación automática desde GitHub con soporte completo para manifiesto PWA.', en: 'Automatic GitHub deployments with full PWA manifest support.' } },
      ],
      dataModel: [
        { name: 'dashboard_layout', fields: 'user_id · widgets · orden · tamano', note: { es: 'Persiste los 14 widgets del panel Hoy por usuario.', en: 'Persists the 14 Today panel widgets per user.' } },
        { name: 'gym_plans / sessions / sets', fields: 'dia · ejercicio · peso · reps · rir · descanso', note: { es: 'Plan de 5 días, historial de sesiones y volumen por grupo muscular.', en: '5-day split, session history and per-muscle volume.' } },
        { name: 'medications / appointments / care', fields: 'horario · dosis · fecha · rutina', note: { es: 'Tomas activas, citas médicas y pasos de cuidado personal.', en: 'Active doses, medical appointments and personal care steps.' } },
        { name: 'sleep / habits / mood / body', fields: 'fecha · horas · calidad · racha · peso', note: { es: 'Series temporales para gráficas de descanso, hábitos y medidas.', en: 'Time series powering sleep, habit and body metric charts.' } },
      ],
      testing: [
        { es: 'Verificación de build, rutas autenticadas y aislamiento de la cuenta demo pública.', en: 'Build verification, authenticated route checks and public demo account isolation.' },
        { es: 'Revisión manual de cada módulo en celular y escritorio, en modo claro y oscuro, después del rediseño v0.2.', en: 'Manual review of every module on phone and desktop, in light and dark mode, after the v0.2 redesign.' },
      ],
      docs: ['docs/redesign-spec.md', 'supabase/migrations/ (9 migraciones)', 'src/app/globals.css'],
    },
  },

  'ferreteria-lozada': {
    slug: 'ferreteria-lozada',
    accent: '#F23005',
    location: {
      title: { es: 'Dónde queda la tienda', en: 'Where the store is' },
      address: 'Av. Mariscal Sucre s27-184, Chillogallo, Quito',
      embed: 'https://maps.google.com/maps?q=Ferreter%C3%ADa+Lozada%2C+Av.+Mariscal+Sucre+s27-184%2C+Chillogallo%2C+Quito&z=16&output=embed',
      link: 'https://www.google.com/maps/search/?api=1&query=Ferreter%C3%ADa+Lozada%2C+Av.+Mariscal+Sucre+s27-184%2C+Chillogallo%2C+Quito',
    },
    chapter1: {
      intro: {
        es: 'Ferretería Lozada atiende en Chillogallo (sur de Quito) desde 2002. El objetivo fue llevar su catálogo real de más de mil productos a la web sin romper su forma natural de vender: asesoría cercana y cierre por WhatsApp.',
        en: 'Ferretería Lozada has served Chillogallo (south Quito) since 2002. The goal was to bring its real 1,000+ item catalog online without breaking how the shop naturally sells: personal advice and WhatsApp closing.',
      },
      interviews: [
        {
          es: 'La ferretería es de mis papás y ahí ayudo cada viernes desde 2024. Klever Lozada me pidió una página con un catálogo en línea para que los clientes vieran los productos y se contactaran con la tienda por WhatsApp.',
          en: 'The hardware store belongs to my parents, and I have helped there every Friday since 2024. Klever Lozada asked me for a site with an online catalog so customers could see the products and contact the store over WhatsApp.',
        },
        {
          es: 'En las reuniones también hablamos de mejorar la presencia de la marca y de que actualizar el stock y los precios fuera más fácil, sin depender de mí para cada cambio.',
          en: 'In our meetings we also talked about strengthening the brand presence and making stock and price updates easier, without depending on me for every change.',
        },
        {
          es: 'Decidimos mantener la forma de vender de la tienda: el cliente arma su pedido en el catálogo, recibe una cotización en PDF y la coordina por WhatsApp. Para la administración acordamos un panel propio donde la familia edita productos, precios, ofertas y fotos.',
          en: 'We decided to keep the way the store sells: the customer builds an order in the catalog, gets a PDF quote and coordinates it over WhatsApp. For administration we agreed on a dedicated panel where the family edits products, prices, deals and photos.',
        },
      ],
      goals: [
        { es: 'Buscar productos combinando nombre, medida, color o código (ej. “amoladora 9 pulgadas”, “tornillo 4×1”) con tolerancia a errores.', en: 'Search products combining name, size, color or code (e.g. “grinder 9 inch”, “screw 4×1”) with typo tolerance.' },
        { es: 'Generar cotizaciones PDF confiables con precios recalculados en servidor para evitar manipulaciones desde el navegador.', en: 'Generate trustworthy PDF quotes with server-recalculated prices to prevent client-side tampering.' },
        { es: 'Permitir que la familia actualice precios, categorías, ofertas y fotos desde un panel /admin sin tocar código.', en: 'Let the family update prices, categories, deals and photos from an /admin panel without touching code.' },
      ],
      brandNote: {
        es: 'Rojo oficial de la ferretería (#F23005) combinado con un rojo oscuro accesible (#A32203) para botones con texto blanco — porque #F23005 tiene contraste 4.04:1 y no alcanza AA para texto normal — más tinta #262626 y acentos ámbar/cielo.',
        en: 'Official shop red (#F23005) paired with an accessible darker red (#A32203) for white-text buttons — since #F23005 sits at 4.04:1 below AA for normal text — plus #262626 ink and amber/sky accents.',
      },
      fonts: [
        { role: { es: 'Toda la interfaz y catálogo', en: 'Full UI & catalog' }, name: 'Inter' },
      ],
      palette: [
        { name: 'Rojo oficial', token: '--color-brand-600', hex: '#F23005', ink: 'light', role: { es: 'Identidad, etiquetas de oferta y acentos grandes', en: 'Brand identity, offer badges and large accents' } },
        { name: 'Rojo AA', token: '--color-brand-800', hex: '#A32203', ink: 'light', role: { es: 'Botones con texto blanco (cumple contraste AA)', en: 'White-text buttons (meets AA contrast)' } },
        { name: 'Tinta 900', token: '--color-ink-900', hex: '#262626', ink: 'light', role: { es: 'Titulares y precios', en: 'Headings and prices' } },
        { name: 'Ámbar obra', token: '--color-amber-brand', hex: '#F2A007', ink: 'dark', role: { es: 'Destacados y promociones', en: 'Highlights and promos' } },
        { name: 'Cielo', token: '--color-sky-brand', hex: '#CDE1F4', ink: 'dark', role: { es: 'Fondos suaves informativos', en: 'Soft informational surfaces' } },
      ],
    },
    chapter2: {
      intro: {
        es: 'La tienda equilibra velocidad de compra y simplicidad: filtros persistidos en la URL para compartir búsquedas, variantes claras por medida/presentación y cotización PDF lista para WhatsApp.',
        en: 'The store balances buying speed and clarity: URL-persisted filters for shareable searches, clear size/variant selectors and a PDF quote ready for WhatsApp.',
      },
      sections: [
        { route: '/ · /promociones · /nosotros', title: { es: 'Inicio, ofertas e historia', en: 'Home, deals & story' }, note: { es: 'Buscador principal inmediato, carrusel de ofertas reales y contexto de la tienda en Chillogallo.', en: 'Immediate hero search, real deals carousel and Chillogallo store context.' } },
        { route: '/catalogo', title: { es: 'Catálogo con búsqueda inteligente', en: 'Catalog with smart search' }, note: { es: '1 200+ productos, categorías, filtros de oferta/más vendidos y búsqueda combinada con pg_trgm.', en: '1,200+ products, categories, deal/bestseller filters and combined pg_trgm search.' } },
        { route: '/producto/:codigo', title: { es: 'Ficha de producto y variantes', en: 'Product detail & variants' }, note: { es: 'Descripción práctica “Para qué sirve”, características técnicas, selector de presentación y botón a carrito.', en: 'Practical “What it’s for” guide, specs, variant picker and add-to-cart.' } },
        { route: '/carrito · /carrito/cotizar · /admin', title: { es: 'Cotización PDF y Panel Admin', en: 'PDF Quote & Admin Panel' }, note: { es: 'Carrito en sessionStorage, PDF recalculado en servidor (purgado a los 15 días) y /admin lazy-loaded.', en: 'sessionStorage cart, server-recalculated PDF (auto-purged after 15 days) and lazy-loaded /admin.' } },
      ],
      features: [
        { es: 'El panel /admin se carga bajo demanda (code-splitting) para no penalizar el peso de la tienda pública.', en: 'The /admin panel is lazy-loaded (code-split) so it never bloats the public storefront.' },
        { es: 'Cotizaciones auto-eliminadas a los 15 días para mantener la base limpia y evitar precios viejos.', en: 'Quotes auto-purge after 15 days to keep the database clean and avoid stale prices.' },
        { es: 'Recorte de imágenes integrado en el administrador junto a analítica con Recharts.', en: 'Built-in image cropping in admin alongside Recharts analytics.' },
      ],
      flowTitle: { es: 'Flujo del cliente al pedido por WhatsApp', en: 'Customer-to-WhatsApp order flow' },
      flow: [
        { id: '1', title: { es: 'Búsqueda combinada', en: 'Combined search' }, route: '/catalogo', detail: { es: 'El cliente escribe nombre + medida o marca; Postgres con pg_trgm ordena coincidencias.', en: 'Customer types name + size or brand; Postgres pg_trgm ranks matches.' } },
        { id: '2', title: { es: 'Variante y carrito', en: 'Variant & cart' }, route: '/producto/:codigo', detail: { es: 'Elige presentación y cantidades; el carrito vive en sessionStorage sin exigir registro.', en: 'Picks presentation and quantities; cart stays in sessionStorage with zero signup friction.' } },
        { id: '3', title: { es: 'Cotización en servidor', en: 'Server-side quote' }, route: 'Edge Function', detail: { es: 'Supabase Edge Function recalcula precios vigentes desde Postgres y emite el PDF.', en: 'Supabase Edge Function recalculates live prices from Postgres and issues the PDF.' } },
        { id: '4', title: { es: 'Envío por WhatsApp', en: 'WhatsApp handoff' }, route: '/carrito/cotizar', detail: { es: 'El cliente comparte el pedido y la cotización directamente al WhatsApp de la ferretería.', en: 'Customer sends the order and quote straight to the store’s WhatsApp.' } },
      ],
      layers3d: [
        { tag: 'Tienda · SPA', title: { es: 'React 19 + Vite 7 + Tailwind 4', en: 'React 19 + Vite 7 + Tailwind 4' }, items: ['React Router 7', 'Lenis + GSAP', '/admin lazy-loaded'] },
        { tag: 'Búsqueda · Cotización', title: { es: 'pg_trgm + Edge Functions + Zod', en: 'pg_trgm + Edge Functions + Zod' }, items: ['Recálculo en servidor', 'PDF + WhatsApp', 'Purga 15 días'] },
        { tag: 'Datos · Storage', title: { es: 'Supabase Postgres + Storage + RLS', en: 'Supabase Postgres + Storage + RLS' }, items: ['15+ migraciones', 'Tabla admins', '7 suites Vitest'] },
      ],
    },
    chapter3: {
      intro: {
        es: 'Construida como SPA rápida con Vite y respaldada por Supabase (Postgres, pg_trgm, Storage y Edge Functions) para mantener costo operativo mínimo y administración sencilla.',
        en: 'Built as a fast Vite SPA backed by Supabase (Postgres, pg_trgm, Storage and Edge Functions) for minimal operating cost and easy family administration.',
      },
      hostingSummary: {
        es: 'Frontend estático en Vercel (equipo scorpwik); base de datos, imágenes, autenticación admin y Edge Functions en Supabase.',
        en: 'Static frontend on Vercel (scorpwik team); database, images, admin auth and Edge Functions on Supabase.',
      },
      architecture: [
        { id: 'ui', layer: { es: 'Capa 01 · Tienda y Admin', en: 'Layer 01 · Store & Admin' }, title: 'React 19 · Vite 7 · React Router 7', tech: ['Tailwind 4', 'Lenis + GSAP', 'Recharts'], detail: { es: 'Tienda pública ligera y módulo /admin separado en chunk independiente.', en: 'Lightweight public storefront with /admin split into its own chunk.' } },
        { id: 'edge', layer: { es: 'Capa 02 · Edge Functions', en: 'Layer 02 · Edge Functions' }, title: 'Supabase Edge Functions + Zod', tech: ['Cotización PDF', 'Validación precios', 'WhatsApp'], detail: { es: 'Recalcula totales desde la base real y genera el documento descargable.', en: 'Recalculates totals from live database prices and builds the downloadable quote.' } },
        { id: 'db', layer: { es: 'Capa 03 · Postgres y Storage', en: 'Layer 03 · Postgres & Storage' }, title: 'Supabase Postgres + pg_trgm + Storage', tech: ['15+ migraciones', 'RLS', 'Auto-purga 15d'], detail: { es: 'Catálogo, variantes, categorías, cotizaciones temporales y tabla admins.', en: 'Catalog, variants, categories, temporary quotes and admins table.' } },
        { id: 'host', layer: { es: 'Capa 04 · Hosting y QA', en: 'Layer 04 · Hosting & QA' }, title: 'Vercel + Vitest', tech: ['7 archivos de test', 'Deploy continuo', 'SEO catálogo'], detail: { es: 'Pruebas automatizadas con Vitest y despliegues automáticos en Vercel.', en: 'Automated Vitest suite and automatic deployments on Vercel.' } },
      ],
      dataModel: [
        { name: 'productos & variantes', fields: 'codigo · nombre · categoria_id · precio · oferta · stock', note: { es: 'Soporta presentaciones múltiples e indexación trigram con pg_trgm.', en: 'Supports multiple presentations and pg_trgm trigram indexing.' } },
        { name: 'categorias', fields: 'id · slug · nombre · orden', note: { es: 'Alimenta la barra lateral de filtros y URLs limpias.', en: 'Powers sidebar filtering and clean shareable URLs.' } },
        { name: 'cotizaciones', fields: 'id · items · total_servidor · created_at', note: { es: 'Guardado temporal con borrado automático a los 15 días.', en: 'Temporary storage with automatic 15-day purge.' } },
        { name: 'admins', fields: 'user_id · rol', note: { es: 'Controla mediante RLS quién puede editar catálogo e imágenes.', en: 'Controls via RLS who can edit catalog items and images.' } },
      ],
      testing: [
        { es: '7 archivos de pruebas con Vitest validando lógica de catálogo, carrito y cotización.', en: '7 Vitest test files covering catalog, cart and quote logic.' },
        { es: 'Verificación de contraste AA que llevó a crear el token --color-brand-800 (#A32203) para botones.', en: 'AA contrast audit that led to introducing --color-brand-800 (#A32203) for buttons.' },
      ],
      docs: ['src/index.css (tokens de marca y contraste)', 'supabase/migrations/ (15+ migraciones)', 'supabase/functions/'],
    },
  },

  planeta: {
    slug: 'planeta',
    accent: '#5CE1FF',
    chapter1: {
      intro: {
        es: 'Planeta nació de una necesidad real: coordinar pasantías de verano 2027 para dos personas con perfiles distintos en ciudades de Colombia y Chile, comparando distancias, vivienda y trámites en un mismo lugar.',
        en: 'Planeta grew out of a real need: coordinating summer 2027 internships for two people with different profiles across cities in Colombia and Chile, comparing distances, housing and paperwork in one place.',
      },
      interviews: [
        {
          es: 'Planeta es una app para mi propio uso: buscar pasantías en Latinoamérica y filtrarlas por ubicación, ciudad y perfil. Aquí el cliente soy yo, así que partí de lo que necesitaba para comparar opciones sin abrir decenas de pestañas.',
          en: 'Planeta is an app for my own use: searching internships across Latin America and filtering them by location, city and profile. Here I am the client, so I started from what I needed to compare options without opening dozens of tabs.',
        },
        {
          es: 'La usaba para revisar oportunidades de dos perfiles a la vez, ver qué tan cerca quedaban entre sí sobre el globo y el mapa, y tener a mano vivienda y trámites con la fuente marcada.',
          en: 'I used it to review opportunities for two profiles at once, see how close they were on the globe and the map, and keep housing and paperwork handy with the source marked.',
        },
      ],
      goals: [
        { es: 'Visualizar ambos perfiles sobre un globo 3D y bajar a mapa de ciudad para medir distancia real en auto.', en: 'Visualize both profiles on a 3D globe and zoom into a city map to measure real driving distance.' },
        { es: 'Mantener transparencia en trámites migratorios y papeles marcando cada dato como [OFICIAL] o [NO CONFIRMADO].', en: 'Keep immigration and paperwork guidance transparent by tagging every item [OFICIAL] or [NO CONFIRMADO].' },
        { es: 'Permitir exploración pública sin cuenta, con guardado opcional en Supabase.', en: 'Allow public exploration without an account, with optional Supabase persistence.' },
      ],
      brandNote: {
        es: 'Estética cartográfica nocturna (#070910) donde dos colores de perfil — cian (#5CE1FF) y coral (#FF9A6E) — permiten distinguir al instante oportunidades, radios de distancia y arcos de conexión.',
        en: 'Night cartography aesthetic (#070910) where two profile colors — cyan (#5CE1FF) and coral (#FF9A6E) — make opportunities, distance sliders and connecting arcs instantly distinguishable.',
      },
      fonts: [
        { role: { es: 'Interfaz y filtros', en: 'UI & filters' }, name: 'Outfit' },
        { role: { es: 'Títulos editoriales', en: 'Editorial headings' }, name: 'Fraunces' },
        { role: { es: 'Coordenadas y distancias', en: 'Coordinates & distances' }, name: 'Geist Mono' },
      ],
      palette: [
        { name: 'Espacio', token: '--background', hex: '#070910', ink: 'light', role: { es: 'Fondo nocturno del globo y paneles', en: 'Night canvas for globe and panels' } },
        { name: 'Perfil A (Cian)', token: '--color-joshua', hex: '#5CE1FF', ink: 'dark', role: { es: 'Puntos, filtros y radio del primer perfil', en: 'Markers, filters and radius for profile A' } },
        { name: 'Perfil B (Coral)', token: '--color-tifa', hex: '#FF9A6E', ink: 'dark', role: { es: 'Puntos, filtros y radio del segundo perfil', en: 'Markers, filters and radius for profile B' } },
      ],
    },
    chapter2: {
      intro: {
        es: 'Seis secciones conectadas permiten pasar de la vista macro en globo 3D al detalle de cada empresa, oferta, barrio de vivienda y checklist de documentos.',
        en: 'Six connected sections move smoothly from the macro 3D globe down to individual companies, listings, housing neighborhoods and document checklists.',
      },
      sections: [
        { route: '/mapa', title: { es: 'Globo 3D y Mapa de ciudad', en: '3D Globe & City Map' }, note: { es: '169+ puntos en globo (react-globe.gl), filtros de radio en km por perfil, arcos entre dos puntos y vista MapLibre GL.', en: '169+ points on globe (react-globe.gl), per-profile km sliders, pair arcs and MapLibre GL view.' } },
        { route: '/oportunidades · /ofertas', title: { es: 'Oportunidades y Ofertas', en: 'Opportunities & Listings' }, note: { es: 'Directorio filtrable por ciudad, encaje mínimo, stack (ej. Next.js) y estado de convocatoria.', en: 'Directory filterable by city, minimum match, stack (e.g. Next.js) and open status.' } },
        { route: '/vivienda · /papeles', title: { es: 'Vivienda y Papeles', en: 'Housing & Paperwork' }, note: { es: 'Comparativa de barrios y guía de requisitos claramente etiquetada con [OFICIAL] y [NO CONFIRMADO].', en: 'Neighborhood comparison and requirements guide clearly tagged [OFICIAL] and [NO CONFIRMADO].' } },
      ],
      features: [
        { es: 'Cálculo de distancia y tiempo real en ruta consultando OSRM entre cualquier par de ubicaciones.', en: 'Real driving distance and travel time via OSRM between any pair of locations.' },
        { es: 'Sliders de radio máximo independientes por perfil y conmutador Planeta ↔ Mapa de ciudad.', en: 'Independent max-radius sliders per profile and Planet ↔ City Map toggle.' },
        { es: 'Guía de recorrido inicial y diseño pensado para comparar dos carreras a la vez.', en: 'First-visit guided tour and layout built specifically for two-person coordination.' },
      ],
      flowTitle: { es: 'Flujo de comparación entre dos perfiles', en: 'Two-profile matching flow' },
      flow: [
        { id: '1', title: { es: 'Filtrar ciudad y radios', en: 'Filter city & radii' }, route: '/mapa', detail: { es: 'Selecciona Medellín, Bogotá o Santiago y ajusta km máximos y encaje por perfil.', en: 'Pick Medellín, Bogotá or Santiago and tune max km and match per profile.' } },
        { id: '2', title: { es: 'Unir dos puntos', en: 'Connect two points' }, route: 'OSRM + Arc', detail: { es: 'Traza un arco sobre el globo y calcula distancia/tiempo en auto con OSRM.', en: 'Draws a globe arc and computes driving distance/time with OSRM.' } },
        { id: '3', title: { es: 'Revisar oportunidades', en: 'Review opportunities' }, route: '/oportunidades', detail: { es: 'Inspecciona stack, estado de convocatoria y descarta o guarda opciones.', en: 'Inspects stack, call status and bookmarks or discards options.' } },
        { id: '4', title: { es: 'Validar vivienda y papeles', en: 'Check housing & paperwork' }, route: '/papeles', detail: { es: 'Cruza zonas para vivir y trámites diferenciando fuentes oficiales de pendientes.', en: 'Cross-checks living areas and visas distinguishing official from unconfirmed items.' } },
      ],
      layers3d: [
        { tag: 'Visualización · 3D', title: { es: 'react-globe.gl + MapLibre GL', en: 'react-globe.gl + MapLibre GL' }, items: ['Globo WebGL', 'Arcos entre pares', 'Mapa vectorial'] },
        { tag: 'Ruteo · Filtros', title: { es: 'Next.js 16 + OSRM API', en: 'Next.js 16 + OSRM API' }, items: ['Perfil A / Perfil B', 'Tiempo en auto', 'Filtros combinados'] },
        { tag: 'Datos · Verificación', title: { es: 'Catálogo estructurado + Supabase opcional', en: 'Structured dataset + optional Supabase' }, items: ['169+ puntos', '[OFICIAL] / [NO CONFIRMADO]', 'Despliegue Vercel'] },
      ],
    },
    chapter3: {
      intro: {
        es: 'Combina renderizado interactivo de globo 3D y mapas vectoriales dentro de Next.js App Router, manteniendo los datos rápidos de filtrar en cliente y persistencia opcional en Supabase.',
        en: 'Combines interactive 3D globe rendering and vector maps inside Next.js App Router, keeping client-side filtering snappy with optional Supabase persistence.',
      },
      hostingSummary: {
        es: 'Publicada en Vercel (internship-finder-woad.vercel.app), consume ruteo público de OSRM y soporta Supabase opcional.',
        en: 'Published on Vercel (internship-finder-woad.vercel.app), queries OSRM routing and supports optional Supabase.',
      },
      architecture: [
        { id: 'ui', layer: { es: 'Capa 01 · Geo & UI', en: 'Layer 01 · Geo & UI' }, title: 'Next.js 16 · react-globe.gl · MapLibre GL', tech: ['TypeScript', 'Tailwind 4', 'shadcn/ui'], detail: { es: 'Carga progresiva del globo 3D y mapa de ciudad con controles sincronizados.', en: 'Progressive loading of the 3D globe and city map with synced controls.' } },
        { id: 'route', layer: { es: 'Capa 02 · Ruteo', en: 'Layer 02 · Routing' }, title: 'OSRM Driving Distance API', tech: ['Distancia km', 'Tiempo en auto', 'Arcos 3D'], detail: { es: 'Calcula trayectos reales entre dos puntos elegidos por ambos perfiles.', en: 'Computes real routes between any two points chosen for both profiles.' } },
        { id: 'data', layer: { es: 'Capa 03 · Datos', en: 'Layer 03 · Data' }, title: 'Dataset curado + Supabase opcional', tech: ['Empresas/Clínicas', 'Ciudades', 'Etiquetas de fuente'], detail: { es: 'Catálogo tipado con coordenadas, encaje y etiquetas verificables de trámites.', en: 'Typed catalog with coordinates, match scores and verifiable paperwork tags.' } },
        { id: 'host', layer: { es: 'Capa 04 · Hosting', en: 'Layer 04 · Hosting' }, title: 'Vercel', tech: ['Acceso sin cuenta', 'SSR/Static', 'Edge CDN'], detail: { es: 'Sitio público sin fricción de login para explorar de inmediato.', en: 'Public site with zero login friction for immediate exploration.' } },
      ],
      dataModel: [
        { name: 'oportunidades', fields: 'id · nombre · perfil · ciudad · lat/lng · encaje · stack', note: { es: 'Empresas e instituciones ubicadas en el globo y filtrables por perfil.', en: 'Companies and institutions plotted on the globe and filterable by profile.' } },
        { name: 'ofertas', fields: 'id · oportunidad_id · estado · enlace · fecha', note: { es: 'Convocatorias activas o cerradas enlazadas a cada ciudad.', en: 'Open or closed listings linked to each city.' } },
        { name: 'vivienda & papeles', fields: 'ciudad · zona · requisito · estado_verificacion', note: { es: 'Separa información [OFICIAL] de puntos [NO CONFIRMADO].', en: 'Separates [OFICIAL] facts from [NO CONFIRMADO] items.' } },
      ],
      testing: [
        { es: 'Auditoría manual de coordenadas, rutas OSRM y marcado explícito de fuentes en /papeles.', en: 'Manual verification of coordinates, OSRM routes and explicit source tagging in /papeles.' },
        { es: 'Pruebas de uso propias en cada ciudad: filtros por perfil, radios en km, unión de dos puntos y cambio entre globo y mapa.', en: 'My own usage testing in each city: profile filters, km radii, joining two points and switching between globe and map.' },
      ],
      docs: ['src/app/globals.css', 'Sección /papeles ([OFICIAL] / [NO CONFIRMADO])'],
    },
  },
};
