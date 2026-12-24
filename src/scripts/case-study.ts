import { motionOn } from './motion';

export function initCaseStudy() {
  const root = document.querySelector<HTMLElement>('[data-case-study]');
  if (!root) return;

  // 1. Copy color hex swatches
  root.querySelectorAll<HTMLButtonElement>('[data-copy-hex]').forEach((btn) => {
    let timer: number | undefined;
    btn.addEventListener('click', () => {
      const hex = btn.dataset.copyHex;
      if (!hex) return;
      navigator.clipboard?.writeText(hex).catch(() => {});
      btn.classList.add('is-copied');
      clearTimeout(timer);
      timer = window.setTimeout(() => btn.classList.remove('is-copied'), 1400);
    });
  });

  // 2. Interactive flow tabs
  root.querySelectorAll<HTMLElement>('[data-cs-flow]').forEach((flow) => {
    const btns = Array.from(flow.querySelectorAll<HTMLButtonElement>('[data-flow-btn]'));
    const panels = Array.from(flow.querySelectorAll<HTMLElement>('[data-flow-panel]'));
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = btn.dataset.flowBtn;
        btns.forEach((b) => {
          const on = b.dataset.flowBtn === idx;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-selected', String(on));
        });
        panels.forEach((p) => {
          const on = p.dataset.flowPanel === idx;
          p.classList.toggle('is-active', on);
          p.hidden = !on;
        });
      });
    });
  });

  // 3. Interactive architecture tabs
  root.querySelectorAll<HTMLElement>('[data-cs-arch]').forEach((arch) => {
    const btns = Array.from(arch.querySelectorAll<HTMLButtonElement>('[data-arch-btn]'));
    const panels = Array.from(arch.querySelectorAll<HTMLElement>('[data-arch-panel]'));
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = btn.dataset.archBtn;
        btns.forEach((b) => {
          const on = b.dataset.archBtn === idx;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-selected', String(on));
        });
        panels.forEach((p) => {
          const on = p.dataset.archPanel === idx;
          p.classList.toggle('is-active', on);
          p.hidden = !on;
        });
      });
    });
  });

  // 4. Sticky rail active chapter tracking
  const chapters = Array.from(root.querySelectorAll<HTMLElement>('[data-cs-chapter]'));
  const navLinks = Array.from(root.querySelectorAll<HTMLAnchorElement>('[data-cs-nav]'));
  if (chapters.length && navLinks.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.csNav === id));
          }
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0.05 },
    );
    chapters.forEach((c) => io.observe(c));
  }

  // 5. Lightweight CSS 3D pointer tilt (respects reduced motion)
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!reduce && fine && motionOn()) {
    root.querySelectorAll<HTMLElement>('[data-cs-3d]').forEach((stage) => {
      stage.addEventListener('pointermove', (e) => {
        const r = stage.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        stage.style.setProperty('--rx', `${(16 - y * 14).toFixed(2)}deg`);
        stage.style.setProperty('--ry', `${(-14 + x * 18).toFixed(2)}deg`);
      });
      stage.addEventListener('pointerleave', () => {
        stage.style.removeProperty('--rx');
        stage.style.removeProperty('--ry');
      });
    });
  }
}
