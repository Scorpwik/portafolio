import { initI18n } from './i18n';

const idle = (fn: () => void) =>
  'requestIdleCallback' in window ? (window as Window).requestIdleCallback(fn, { timeout: 1500 }) : setTimeout(fn, 200);

export function boot() {
  initI18n();
  idle(async () => {
    const [{ initMedia }, { initFilters }, { initYouTube }, { initReveal }, { initParallax }] = await Promise.all([
      import('./media'),
      import('./filters'),
      import('./youtube'),
      import('./reveal'),
      import('./parallax'),
    ]);
    initMedia();
    initFilters();
    initYouTube();
    initReveal();
    initParallax();
  });
  idle(async () => {
    const [{ initNetwork }, { initLightbox }, { initCaseStudy }] = await Promise.all([
      import('./network'),
      import('./lightbox'),
      import('./case-study'),
    ]);
    initNetwork();
    initLightbox();
    initCaseStudy();
  });
}
