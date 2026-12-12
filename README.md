# El Taller — portafolio de Joshua Lozada

Sitio de **Joshua Lozada**, estudiante de Diseño de Medios Interactivos en la Universidad San Francisco de Quito (USFQ). El concepto es un taller: cobre sobre un fondo oscuro, encargos reales al frente y un laboratorio para juegos.

**URL (no cambia):** [https://scorpwik.github.io/portafolio-web-v1/](https://scorpwik.github.io/portafolio-web-v1/)

## Stack

- [Astro](https://astro.build) (estático)
- [Tailwind CSS](https://tailwindcss.com) 4
- [GSAP](https://gsap.com) + ScrollTrigger
- [Lenis](https://github.com/darkroomengineering/lenis) para el scroll
- GitHub Pages, solo desde `main`

Si el sistema pide menos movimiento (`prefers-reduced-motion`), Lenis y GSAP no se activan.

## Local

```bash
npm install
npm run dev
```

Abre [http://127.0.0.1:4321/portafolio-web-v1/](http://127.0.0.1:4321/portafolio-web-v1/). El `base` de Astro es `/portafolio-web-v1/` para que coincida con GitHub Pages.

```bash
npm run build
npm run preview
```

## Publicación

El workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) construye y publica **solo** cuando hay un push a `main` (o `workflow_dispatch`). En el repositorio, Settings → Pages → Source debe ser **GitHub Actions** después del primer merge de esta versión. Hasta entonces, Pages puede seguir sirviendo el HTML viejo desde la rama.

La URL pública sigue siendo `https://scorpwik.github.io/portafolio-web-v1/`.

## Contenido

Encargos (orden): LuCare, Planeta (internship-finder), Interact2Hack, Ferretería Lozada, Mi Cartelera, Tracker de gimnasio, más Asistencia baloncesto y Uso de pantallas.

Laboratorio: Space Shooter (Processing), mesa de cartas, prácticas de Unity (sin demo pública).

Contacto: [joshua-lozada@hotmail.com](mailto:joshua-lozada@hotmail.com), [LinkedIn](https://www.linkedin.com/in/joshua-lozada-95817a232), [GitHub](https://github.com/Scorpwik).

El sitio está en español, con un interruptor EN.
