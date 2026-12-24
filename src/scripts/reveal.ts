export function initReveal() {
  if (document.documentElement.dataset.motion === 'off') return;
  const sel = '.section-head, .card, .series, .lab-item, .facts, .prose, .contact > .wrap > *, .project-body section, .cs-chapter, .cs-route-card, .cs-entity';
  const els = Array.from(document.querySelectorAll<HTMLElement>(sel)).filter((el) => el.getBoundingClientRect().top > innerHeight);
  els.forEach((el) => el.classList.add('rv'));

  let pending = els;
  let ticking = false;
  const check = () => {
    ticking = false;
    const limit = innerHeight - 40;
    pending = pending.filter((el) => {
      if (el.getBoundingClientRect().top < limit) {
        el.classList.add('in');
        return false;
      }
      return true;
    });
    if (!pending.length) {
      clearInterval(timer);
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
    }
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(check);
    }
  };
  const timer = setInterval(check, 1000);
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('load', onScroll);
  addEventListener('resize', onScroll);
  addEventListener('hashchange', onScroll);
  addEventListener('beforeprint', () => els.forEach((el) => el.classList.add('in')));
  check();
}
