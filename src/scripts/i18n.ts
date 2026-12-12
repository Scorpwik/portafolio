type Lang = 'es' | 'en';

const ATTRS = ['alt', 'aria-label', 'title'];

function apply(lang: Lang) {
  const root = document.documentElement;
  root.lang = lang;
  root.dataset.lang = lang;

  document.querySelectorAll<HTMLElement>('[data-en]').forEach((el) => {
    if (el.dataset.es === undefined) el.dataset.es = el.textContent ?? '';
    el.textContent = lang === 'en' ? (el.dataset.en as string) : (el.dataset.es as string);
  });
  for (const a of ATTRS) {
    document.querySelectorAll<HTMLElement>(`[data-en-${a}]`).forEach((el) => {
      const key = `es${a.replace(/(^|-)(\w)/g, (_, __, c: string) => c.toUpperCase())}`;
      if (el.dataset[key] === undefined) el.dataset[key] = el.getAttribute(a) ?? '';
      el.setAttribute(a, lang === 'en' ? (el.getAttribute(`data-en-${a}`) as string) : (el.dataset[key] as string));
    });
  }

  const titleEn = document.querySelector<HTMLMetaElement>('meta[name="x-title-en"]');
  const descEn = document.querySelector<HTMLMetaElement>('meta[name="x-description-en"]');
  const desc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (titleEn) {
    const t = document.documentElement as HTMLElement & { _titleEs?: string; _descEs?: string };
    t._titleEs ??= document.title;
    document.title = lang === 'en' ? titleEn.content : t._titleEs;
    if (desc && descEn) {
      t._descEs ??= desc.content;
      desc.content = lang === 'en' ? descEn.content : t._descEs;
    }
  }

  document.querySelectorAll<HTMLButtonElement>('[data-set-lang]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.setLang === lang));
  });
  document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
}

export function initI18n() {
  let lang: Lang = 'es';
  try {
    const q = new URLSearchParams(location.search).get('lang');
    const saved = localStorage.getItem('lang');
    if (q === 'en' || q === 'es') lang = q;
    else if (saved === 'en' || saved === 'es') lang = saved;
  } catch {}
  document.querySelectorAll<HTMLButtonElement>('[data-set-lang]').forEach((b) => {
    b.addEventListener('click', () => {
      const next = b.dataset.setLang as Lang;
      try {
        localStorage.setItem('lang', next);
      } catch {}
      apply(next);
    });
  });
  if (lang === 'en') apply('en');
}
