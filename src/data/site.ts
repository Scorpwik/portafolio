import portrait from '../assets/people/yo.png';

export type L = { es: string; en: string };

/** Para cambiar la foto: reemplaza src/assets/people/yo.png (o cambia este import). */
export { portrait };

export const contact = {
  email: 'joshua-lozada@hotmail.com',
  linkedin: 'https://www.linkedin.com/in/joshua-lozada-95817a232',
  github: 'https://github.com/Scorpwik',
};

export const nav: { id: string; label: L }[] = [
  { id: 'trabajo', label: { es: 'Trabajo', en: 'Work' } },
  { id: 'foto', label: { es: 'Foto', en: 'Photo' } },
  { id: 'video', label: { es: 'Video y motion', en: 'Video & motion' } },
  { id: 'laboratorio', label: { es: 'Laboratorio', en: 'Lab' } },
  { id: 'sobre-mi', label: { es: 'Sobre mí', en: 'About' } },
  { id: 'contacto', label: { es: 'Contacto', en: 'Contact' } },
];

export const hero = {
  eyebrow: { es: 'Quito, Ecuador · USFQ', en: 'Quito, Ecuador · USFQ' },
  title: {
    es: 'Diseñador de medios interactivos que programa, fotografía y edita video.',
    en: 'Interactive media designer who codes, photographs and edits video.',
  },
  lead: {
    es: 'Soy Joshua, estudio Diseño de Medios Interactivos en la USFQ (Quito). Programo apps web, fotografío aves y hago animación en After Effects.',
    en: "I'm Joshua. I study Interactive Media Design at USFQ (Quito). I build web apps, photograph birds and animate in After Effects.",
  },
  seeking: {
    es: 'Busco pasantías y proyectos freelance de desarrollo web. Escríbeme.',
    en: "I'm looking for internships and freelance web development projects. Write to me.",
  },
  portraitAlt: { es: 'Retrato de Joshua Lozada', en: 'Portrait of Joshua Lozada' },
};

export const about = {
  paragraphs: [
    {
      es: 'Estudio Diseño de Medios Interactivos en la Universidad San Francisco de Quito. La carrera junta código, imagen, video y juegos, y uso las cuatro cosas.',
      en: 'I study Interactive Media Design at Universidad San Francisco de Quito. The degree mixes code, image, video and games, and I use all four.',
    },
    {
      es: 'Programo en Next.js, React y Supabase. Fotografío con una Canon EOS 90D y reviso en Lightroom y Photoshop. Edito video y animo en After Effects.',
      en: 'I code with Next.js, React and Supabase. I shoot with a Canon EOS 90D and edit in Lightroom and Photoshop. I edit video and animate in After Effects.',
    },
    {
      es: 'Ahora busco pasantías y proyectos freelance de desarrollo web.',
      en: "Right now I'm looking for internships and freelance web development projects.",
    },
  ] as L[],
  facts: [
    { k: { es: 'Estudio', en: 'Studying' }, v: { es: 'Diseño de Medios Interactivos, USFQ', en: 'Interactive Media Design, USFQ' } },
    { k: { es: 'Ciudad', en: 'Based in' }, v: { es: 'Quito, Ecuador', en: 'Quito, Ecuador' } },
    { k: { es: 'Busco', en: 'Looking for' }, v: { es: 'Pasantías y freelance web', en: 'Internships and freelance web work' } },
    { k: { es: 'Código', en: 'Code' }, v: { es: 'Next.js, React, TypeScript, Tailwind, Supabase, Astro', en: 'Next.js, React, TypeScript, Tailwind, Supabase, Astro' } },
    { k: { es: 'Imagen', en: 'Image' }, v: { es: 'Canon EOS 90D, Lightroom, Photoshop', en: 'Canon EOS 90D, Lightroom, Photoshop' } },
    { k: { es: 'Video y juegos', en: 'Video & games' }, v: { es: 'After Effects, Processing, Unity', en: 'After Effects, Processing, Unity' } },
  ],
};

export const contactCopy = {
  title: { es: 'Escríbeme', en: 'Write to me' },
  text: {
    es: 'Cuéntame qué necesitas y para cuándo. Para pasantías o freelance de desarrollo web, el correo es lo más directo.',
    en: 'Tell me what you need and by when. For internships or freelance web development, email is the most direct.',
  },
};
