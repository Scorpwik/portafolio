# Portafolio de Joshua Lozada

Diseñador de medios interactivos que programa, fotografía y edita video. Estudia Diseño de Medios Interactivos en la USFQ (Quito, Ecuador).

**URL (no cambia):** https://scorpwik.github.io/portafolio-web-v1/

## Stack

- [Astro](https://astro.build) 5, sitio estático
- [Tailwind CSS](https://tailwindcss.com) 4 + CSS propio
- Fuentes autoalojadas con `@fontsource-variable` (Bricolage Grotesque, Inter, JetBrains Mono)
- Sin librerías de scroll ni de animación: el movimiento es CSS, canvas 2D y SVG

## Principios de movimiento

- El contenido es visible por defecto. El JS solo agrega mejoras (reveal suave que nunca baja de 35 % de opacidad, videos, líneas).
- No hay pinning, scrub de scroll, ni oscurecimiento al hacer scroll.
- Respeta `prefers-reduced-motion` y tiene un botón "Movimiento" en el encabezado.
- Videos, canvas y marquesina se pausan fuera de pantalla y cuando la pestaña está oculta.

## Local

```bash
npm install
npm run dev     # http://127.0.0.1:4321/portafolio-web-v1/
npm run build
npm run preview
```

## Dónde cambiar cosas

| Qué | Dónde |
| --- | --- |
| Textos de portada, sobre mí, contacto (ES/EN) | `src/data/site.ts` |
| **Foto de retrato** | reemplaza `src/assets/people/yo.png` (PNG con fondo transparente se ve mejor, se muestra sobre un panel claro) |
| Proyectos web (problema, qué hice, herramientas, resultado, enlaces) | `src/data/projects.ts` |
| Series de foto, videos de YouTube, laboratorio | `src/data/media.ts` |
| Fotos de las series | `src/assets/foto/fotoN.jpg`, `src/assets/aves/aveN.jpg` (Astro genera AVIF/WebP responsivos) |
| Loops de los proyectos (muted) | `public/media/<nombre>.mp4` + `<nombre>-poster.jpg` |

Para agregar un video de YouTube, añade su ID en `src/data/media.ts`; el sitio usa una portada local y carga el iframe solo al hacer clic.

## Publicación

`.github/workflows/deploy.yml` construye y publica solo con push a `main` (o `workflow_dispatch`). `ci.yml` corre `npm run build` en cada PR.
