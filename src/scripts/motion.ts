type Listener = (on: boolean) => void;
const listeners = new Set<Listener>();

export const motionOn = () => document.documentElement.dataset.motion !== 'off';

export function onMotionChange(fn: Listener) {
  listeners.add(fn);
}

function label(btn: HTMLElement) {
  const en = document.documentElement.dataset.lang === 'en';
  const on = motionOn();
  const text = en ? (on ? 'Motion on' : 'Motion off') : on ? 'Movimiento activo' : 'Movimiento pausado';
  const span = btn.querySelector('[data-motion-label]');
  if (span) span.textContent = text;
  btn.setAttribute('aria-pressed', String(!on));
  btn.setAttribute('aria-label', en ? 'Toggle animations' : 'Activar o pausar animaciones');
}

export function initMotionToggle() {
  const btn = document.getElementById('motion-toggle');
  if (!btn) return;
  btn.hidden = false;
  label(btn);
  btn.addEventListener('click', () => {
    const next = motionOn() ? 'off' : 'on';
    if (next === 'off') document.documentElement.dataset.motion = 'off';
    else delete document.documentElement.dataset.motion;
    try {
      localStorage.setItem('motion', next);
    } catch {}
    label(btn);
    listeners.forEach((fn) => fn(motionOn()));
  });
  document.addEventListener('langchange', () => label(btn));
}
