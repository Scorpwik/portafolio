import { motionOn } from './motion';

type Layer = {
  el: HTMLElement;
  speed: number;
  scope: HTMLElement;
  fade?: boolean;
};

export function initParallax() {
  if (!motionOn()) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const layers: Layer[] = [];
  const hero = document.querySelector<HTMLElement>('.hero');
  if (hero) {
    const net = hero.querySelector<HTMLElement>('.net');
    const copy = hero.querySelector<HTMLElement>('.hero-copy');
    const photo = hero.querySelector<HTMLElement>('.hero-photo');
    if (net) layers.push({ el: net, speed: 0.16, scope: hero });
    if (copy) layers.push({ el: copy, speed: 0.08, scope: hero, fade: true });
    if (photo) layers.push({ el: photo, speed: -0.07, scope: hero });
    const tagSpeeds = [-0.14, -0.2, -0.11, -0.17];
    hero.querySelectorAll<HTMLElement>('.hero-tags li').forEach((li, i) => {
      layers.push({ el: li, speed: tagSpeeds[i % tagSpeeds.length], scope: hero });
    });
  }

  document.querySelectorAll<HTMLElement>('.card-feature').forEach((card) => {
    const media = card.querySelector<HTMLElement>('.card-media');
    const body = card.querySelector<HTMLElement>('.card-body');
    if (media) layers.push({ el: media, speed: -0.045, scope: card });
    if (body) layers.push({ el: body, speed: 0.032, scope: card });
  });

  document.querySelectorAll<HTMLElement>('.cs-chapter-media, .project-device').forEach((el) => {
    layers.push({ el, speed: -0.035, scope: el });
  });

  const heads = Array.from(document.querySelectorAll<HTMLElement>('.section-head'));

  if (!layers.length && !heads.length) return;

  let raf = 0;

  const update = () => {
    raf = 0;
    if (!motionOn()) return;
    const vh = window.innerHeight || 800;
    const compact = window.innerWidth < 900;
    const damp = compact ? 0.35 : 1;

    // Batch reads first to avoid layout thrash
    const layerReads = layers.map((l) => {
      const r = l.scope.getBoundingClientRect();
      return { l, top: r.top, height: r.height, bottom: r.bottom };
    });
    const headReads = heads.map((el) => {
      const r = el.getBoundingClientRect();
      return { el, top: r.top };
    });

    // Batch writes (transform & opacity only)
    for (const { l, top, height, bottom } of layerReads) {
      if (bottom < -160 || top > vh + 160) continue;
      if (l.scope === hero) {
        const scrolled = Math.max(0, -top);
        const shift = Math.round(scrolled * l.speed * damp * 10) / 10;
        l.el.style.transform = `translate3d(0,${shift}px,0)`;
        if (l.fade) {
          const p = Math.min(1, scrolled / Math.max(240, height * 0.9));
          l.el.style.opacity = String(Math.max(0.25, 1 - p * 0.65));
        }
      } else {
        const centerOffset = top + height * 0.5 - vh * 0.5;
        const raw = centerOffset * l.speed * damp;
        const clamped = Math.max(-22, Math.min(22, Math.round(raw * 10) / 10));
        l.el.style.transform = `translate3d(0,${clamped}px,0)`;
      }
    }

    for (const { el, top } of headReads) {
      const progress = Math.max(0, Math.min(1, (vh - top) / (vh * 0.55)));
      el.style.setProperty('--head-p', progress.toFixed(3));
    }
  };

  const schedule = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };

  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule, { passive: true });
  schedule();
}
