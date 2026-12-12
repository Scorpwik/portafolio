const SVG = 'http://www.w3.org/2000/svg';

export function initFilters() {
  const bar = document.querySelector<HTMLElement>('.filters');
  const list = document.getElementById('work-list');
  if (!bar || !list) return;
  bar.hidden = false;

  const chips = Array.from(bar.querySelectorAll<HTMLButtonElement>('[data-chip]'));
  const cards = Array.from(list.querySelectorAll<HTMLElement>('.card[data-cat]'));
  const layer = list.querySelector<SVGGElement>('#links-layer');
  const counter = document.getElementById('work-count');
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  let current = 'todo';
  let hideTimer = 0;

  const chipFor = (cat: string) => chips.find((c) => c.dataset.chip === cat);

  const clear = () => {
    if (!layer) return;
    layer.querySelectorAll('path, circle').forEach((n) => n.classList.add('off'));
    const old = Array.from(layer.children);
    setTimeout(() => old.forEach((n) => n.remove()), 520);
    cards.forEach((c) => c.classList.remove('is-linked'));
  };

  const link = (from: HTMLElement, to: HTMLElement[]) => {
    if (!layer) return;
    clearTimeout(hideTimer);
    layer.replaceChildren();
    const base = list.getBoundingClientRect();
    const a = from.getBoundingClientRect();
    const ax = a.left + a.width / 2 - base.left;
    const ay = a.bottom - base.top;
    to.forEach((card) => {
      const node = card.querySelector<HTMLElement>('[data-card-node]');
      if (!node) return;
      const r = node.getBoundingClientRect();
      const bx = r.left + r.width / 2 - base.left;
      const by = r.top + r.height / 2 - base.top;
      const dy = Math.max(60, Math.abs(by - ay) * 0.45);
      const path = document.createElementNS(SVG, 'path');
      path.setAttribute('d', `M${ax},${ay} C${ax},${ay + dy} ${bx},${by - dy} ${bx},${by}`);
      layer.appendChild(path);
      const len = path.getTotalLength();
      path.style.setProperty('--len', String(len));
      card.classList.add('is-linked');
      requestAnimationFrame(() => requestAnimationFrame(() => path.classList.add('on')));
    });
    const dot = document.createElementNS(SVG, 'circle');
    dot.setAttribute('cx', String(ax));
    dot.setAttribute('cy', String(ay));
    dot.setAttribute('r', '4');
    layer.appendChild(dot);
  };

  const visibleIn = (cat: string) => cards.filter((c) => !c.hidden && (cat === 'todo' || c.dataset.cat === cat));

  const apply = (cat: string) => {
    current = cat;
    let n = 0;
    cards.forEach((c) => {
      const show = cat === 'todo' || c.dataset.cat === cat;
      c.hidden = !show;
      if (show) n++;
    });
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.chip === cat)));
    if (counter) counter.textContent = String(n);
    clear();
    dispatchEvent(new Event('resize'));
  };

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const cat = chip.dataset.chip as string;
      apply(cat);
      if (cat !== 'todo') {
        requestAnimationFrame(() => {
          link(chip, visibleIn(cat).slice(0, 4));
          hideTimer = window.setTimeout(clear, 2200);
        });
      }
    });
    if (fine) {
      chip.addEventListener('pointerenter', () => {
        const cat = chip.dataset.chip as string;
        if (cat === 'todo') return;
        link(chip, visibleIn(cat).slice(0, 4));
      });
      chip.addEventListener('pointerleave', clear);
    }
    chip.addEventListener('focus', () => {
      const cat = chip.dataset.chip as string;
      if (cat !== 'todo') link(chip, visibleIn(cat).slice(0, 4));
    });
    chip.addEventListener('blur', clear);
  });

  if (fine) {
    cards.forEach((card) => {
      card.addEventListener('pointerenter', () => {
        const chip = chipFor(card.dataset.cat as string);
        if (chip) link(chip, [card]);
      });
      card.addEventListener('pointerleave', clear);
    });
  }
  void current;
}
