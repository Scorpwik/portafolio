import type { L } from './site';

export type Series = {
  id: string;
  anchor: string;
  title: string;
  year: string;
  dir: 'foto' | 'aves';
  prefix: string;
  count: number;
  blurb: L;
  alt: L;
};

export const series: Series[] = [
  {
    id: 'bypass',
    anchor: 'foto-bypass',
    title: 'Bypass',
    year: '2025',
    dir: 'foto',
    prefix: 'foto',
    count: 9,
    blurb: {
      es: 'Serie en blanco y negro sobre la dualidad humana. El deporte y la música aparecen como refugios.',
      en: 'Black and white series on human duality. Sport and music show up as refuges.',
    },
    alt: { es: 'Fotografía de la serie Bypass', en: 'Photo from the Bypass series' },
  },
  {
    id: 'imponencia',
    anchor: 'foto-imponencia',
    title: 'Imponencia Natural',
    year: '2024',
    dir: 'aves',
    prefix: 'ave',
    count: 8,
    blurb: {
      es: 'Aves de Ecuador, hechas para un certamen de fotografía de naturaleza de la USFQ por el día del medio ambiente.',
      en: 'Birds of Ecuador, made for a USFQ nature photography contest on environment day.',
    },
    alt: { es: 'Ave de Ecuador, serie Imponencia Natural', en: 'Bird of Ecuador, Natural Grandeur series' },
  },
];

export const gear = {
  es: 'Canon EOS 90D. Revelado en Lightroom y Photoshop.',
  en: 'Canon EOS 90D. Edited in Lightroom and Photoshop.',
};

export type YT = { id: string; title: string; label: L; desc: L; ytTitle: string };

export const classClips: YT[] = [
  {
    id: 'J--BRRlv5PQ',
    title: 'Lobo marino, clip 1',
    ytTitle: '1983 Joshua Lozada Frase 23',
    label: { es: 'Lobo marino, clip 1', en: 'Sea lion, clip 1' },
    desc: { es: 'Animación 2D sobre la fauna de Galápagos.', en: '2D animation about Galápagos wildlife.' },
  },
  {
    id: '6g2zuxlX5iE',
    title: 'Lobo marino, clip 2',
    ytTitle: '1983 Joshua Lozada Frase 4',
    label: { es: 'Lobo marino, clip 2', en: 'Sea lion, clip 2' },
    desc: { es: 'Animación 2D sobre la fauna de Galápagos.', en: '2D animation about Galápagos wildlife.' },
  },
  {
    id: '9JOxnMCVwuo',
    title: 'Lobo marino, clip 3',
    ytTitle: '1983 Joshua Lozada Frase 54',
    label: { es: 'Lobo marino, clip 3', en: 'Sea lion, clip 3' },
    desc: { es: 'Animación 2D sobre la fauna de Galápagos.', en: '2D animation about Galápagos wildlife.' },
  },
];

export const finalWork: YT = {
  id: '7qI9F2r_FTQ',
  title: 'Trabajo final',
  ytTitle: 'trabajo final',
  label: { es: 'Trabajo final', en: 'Final project' },
  desc: { es: 'Animación 2D con un personaje.', en: '2D animation with a character.' },
};

export const videoCopy = {
  galapagos: {
    es: 'Tres clips animados sobre la conservación de Galápagos, pensados para niños. Son un proyecto de la clase de Video y Motion y ganaron un concurso.',
    en: 'Three animated clips about Galápagos conservation, made for children. They are a Video and Motion class project and won a contest.',
  },
};

export const extras = [
  {
    id: 'videoclip',
    src: 'videoclip3d',
    ratio: '16 / 9',
    title: { es: 'Videoclip 3D', en: '3D music video' },
    desc: {
      es: 'Un viaje por el espacio con cámaras virtuales y paralaje, hecho en After Effects. Fragmento de 15 s, sin audio.',
      en: 'A trip through space with virtual cameras and parallax, made in After Effects. 15 s excerpt, no audio.',
    },
  },
  {
    id: 'compost',
    src: 'compost',
    ratio: '9 / 16',
    title: { es: 'Compost educativo', en: 'Educational compost video' },
    desc: {
      es: 'Video vertical sobre cómo aprovechar café y plátano para hacer compost. Sin audio en esta versión.',
      en: 'Vertical video on turning coffee and banana waste into compost. No audio in this version.',
    },
  },
];

export const lab = [
  {
    id: 'nave',
    anchor: 'lab-nave',
    title: { es: 'Space Shooter', en: 'Space Shooter' },
    desc: {
      es: 'Juego de naves hecho en Processing (Java): enemigos, asteroides, power-ups y niveles. Se corre en el IDE, no tiene versión web.',
      en: 'Spaceship game made in Processing (Java): enemies, asteroids, power-ups and levels. It runs in the IDE, there is no web version.',
    },
    tags: ['Processing', 'Java'],
    video: 'nave',
    repo: 'https://github.com/Scorpwik/demo-videojuego-nave',
  },
  {
    id: 'cartas',
    anchor: 'lab-cartas',
    title: { es: 'Mesa de cartas', en: 'Card table' },
    desc: {
      es: 'Juego de mesa con tres mazos: reto, adivinanza y categoría. Saca cartas sin repetir y tiene cuenta regresiva. Se juega en el navegador.',
      en: 'Table game with three decks: challenge, riddle and category. Draws without repeats and has a countdown. Plays in the browser.',
    },
    tags: ['HTML', 'CSS', 'JavaScript'],
    video: 'cartas',
    live: 'https://scorpwik.github.io/juego-de-mesa-cartas/',
    repo: 'https://github.com/Scorpwik/juego-de-mesa-cartas',
  },
  {
    id: 'unity',
    anchor: 'lab-unity',
    title: { es: 'Prácticas de Unity', en: 'Unity practice' },
    desc: {
      es: 'Ejercicios de Programación 2 en Unity 6 y C#: personaje, terrenos, raycasting y un juego con energía, arma y NavMesh. Repositorio de clase, sin demo pública.',
      en: 'Programming 2 exercises in Unity 6 and C#: character, terrains, raycasting and a game with energy, weapon and NavMesh. Class repo, no public demo.',
    },
    tags: ['Unity 6', 'C#'],
    still: 'media/unity-poster.webp',
  },
];
