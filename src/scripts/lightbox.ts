export function initLightbox() {
  const dlg = document.getElementById('lightbox') as HTMLDialogElement | null;
  if (!dlg || typeof dlg.showModal !== 'function') return;
  const img = document.getElementById('lb-img') as HTMLImageElement;
  const cap = document.getElementById('lb-caption') as HTMLElement;
  const count = document.getElementById('lb-count') as HTMLElement;

  let items: HTMLButtonElement[] = [];
  let i = 0;
  let opener: HTMLElement | null = null;

  const show = (n: number) => {
    i = (n + items.length) % items.length;
    const b = items[i];
    img.src = b.dataset.full as string;
    img.alt = b.querySelector('img')?.alt ?? '';
    cap.textContent = b.dataset.caption ?? '';
    count.textContent = `${i + 1} / ${items.length}`;
    [i + 1, i - 1].forEach((k) => {
      const nb = items[(k + items.length) % items.length];
      if (nb) new Image().src = nb.dataset.full as string;
    });
  };

  document.querySelectorAll<HTMLButtonElement>('.shot').forEach((b) => {
    b.addEventListener('click', () => {
      const series = b.closest('.series') as HTMLElement;
      items = Array.from(series.querySelectorAll<HTMLButtonElement>('.shot'));
      opener = b;
      show(items.indexOf(b));
      dlg.showModal();
    });
  });

  const prev = () => show(i - 1);
  const next = () => show(i + 1);
  document.getElementById('lb-prev')?.addEventListener('click', prev);
  document.getElementById('lb-next')?.addEventListener('click', next);
  document.getElementById('lb-close')?.addEventListener('click', () => dlg.close());
  dlg.addEventListener('close', () => {
    img.removeAttribute('src');
    opener?.focus();
  });
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
  });
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg || (e.target as HTMLElement).classList.contains('lb-stage')) dlg.close();
  });

  let x0 = 0;
  dlg.addEventListener('touchstart', (e) => (x0 = e.touches[0].clientX), { passive: true });
  dlg.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) (dx > 0 ? prev : next)();
  });
}
