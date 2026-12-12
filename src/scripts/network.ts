import { motionOn } from './motion';

type P = { x: number; y: number; vx: number; vy: number };

export function initNetwork() {
  const canvas = document.getElementById('net') as HTMLCanvasElement | null;
  const hero = canvas?.parentElement;
  if (!canvas || !hero) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const coarse = matchMedia('(pointer: coarse)').matches;
  const dpr = Math.min(devicePixelRatio || 1, coarse ? 1.25 : 1.5);
  let w = 0;
  let h = 0;
  let pts: P[] = [];
  let anchors: { x: number; y: number }[] = [];
  let holes: { x: number; y: number; w: number; h: number }[] = [];
  const mouse = { x: -9999, y: -9999, on: false };
  let raf = 0;
  let last = 0;
  const frameGap = coarse ? 1000 / 30 : 0;
  let inView = true;

  const measure = () => {
    const r = hero.getBoundingClientRect();
    w = r.width;
    h = r.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(coarse ? 34 : 70, Math.max(22, (w * h) / 16000)));
    pts = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
    }));
    readAnchors();
    if (!raf) draw();
  };

  const readAnchors = () => {
    const hr = hero.getBoundingClientRect();
    holes = Array.from(hero.querySelectorAll<HTMLElement>('.hero-title, .hero-lead, .hero-seek, .cta-row, .hero-photo > img')).map((el) => {
      const r = el.getBoundingClientRect();
      return { x: r.left - hr.left - 8, y: r.top - hr.top - 4, w: r.width + 16, h: r.height + 8 };
    });
    anchors = Array.from(hero.querySelectorAll<HTMLElement>('[data-node]')).map((el) => {
      const r = el.getBoundingClientRect();
      return { x: r.left - hr.left + r.width / 2, y: r.top - hr.top + r.height / 2 };
    });
  };

  const LINK = coarse ? 110 : 140;
  const CURSOR = 190;

  const draw = (now = 0) => {
    if (frameGap && raf && now - last < frameGap - 1) {
      raf = requestAnimationFrame(draw);
      return;
    }
    last = now;
    ctx.clearRect(0, 0, w, h);
    const live = motionOn();
    if (live) {
      for (const p of pts) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        if (mouse.on) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const d = Math.hypot(dx, dy);
          if (d < CURSOR && d > 1) {
            p.x += (dx / d) * 0.35;
            p.y += (dy / d) * 0.35;
          }
        }
      }
    }
    ctx.lineWidth = 1;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < LINK) {
          ctx.strokeStyle = `rgba(236,235,230,${(1 - d / LINK) * 0.32})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
      ctx.fillStyle = 'rgba(236,235,230,.7)';
      ctx.fillRect(a.x - 1, a.y - 1, 2, 2);
      if (mouse.on) {
        const d = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (d < CURSOR) {
          ctx.strokeStyle = `rgba(200,255,61,${(1 - d / CURSOR) * 0.8})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
    }
    // Las cuatro disciplinas: se unen entre sí y con los puntos más cercanos.
    ctx.strokeStyle = 'rgba(200,255,61,.55)';
    ctx.lineWidth = 1.2;
    for (let i = 0; i < anchors.length; i++) {
      const a = anchors[i];
      const b = anchors[(i + 1) % anchors.length];
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      for (const p of pts) {
        const d = Math.hypot(a.x - p.x, a.y - p.y);
        if (d < 170) {
          ctx.strokeStyle = `rgba(200,255,61,${(1 - d / 170) * 0.5})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        }
      }
      ctx.strokeStyle = 'rgba(200,255,61,.55)';
    }
    for (const hl of holes) ctx.clearRect(hl.x, hl.y, hl.w, hl.h);
    raf = 0;
    if (live && inView && !document.hidden) raf = requestAnimationFrame(draw);
  };

  const kick = () => {
    if (!raf) draw();
  };

  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
    mouse.on = true;
    if (!motionOn()) kick();
  });
  hero.addEventListener('pointerleave', () => {
    mouse.on = false;
    if (!motionOn()) kick();
  });

  new IntersectionObserver(([e]) => {
    inView = e.isIntersecting;
    if (inView) kick();
  }).observe(hero);
  document.addEventListener('visibilitychange', kick);

  let t: number;
  new ResizeObserver(() => {
    clearTimeout(t);
    t = window.setTimeout(measure, 150);
  }).observe(hero);
  addEventListener('load', () => {
    readAnchors();
    kick();
  });
  document.addEventListener('langchange', () => setTimeout(() => (readAnchors(), kick()), 50));
  measure();
}
