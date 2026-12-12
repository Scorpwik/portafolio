import { initI18n } from './i18n';

const idle = (fn: () => void) =>
  'requestIdleCallback' in window ? (window as Window).requestIdleCallback(fn, { timeout: 1500 }) : setTimeout(fn, 200);

export function boot() {
  initI18n();
  idle(async () => {
    const [{ initMedia }, { initFilters }, { initYouTube }, { initReveal }] = await Promise.all([
      import('./media'),
      import('./filters'),
      import('./youtube'),
      import('./reveal'),
    ]);
    initMedia();
    initFilters();
    initYouTube();
    initReveal();
  });
  idle(async () => {
    const [{ initNetwork }, { initLightbox }] = await Promise.all([import('./network'), import('./lightbox')]);
    initNetwork();
    initLightbox();
  });
}
