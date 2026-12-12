import type { CopyKey, Lang } from '../data/i18n';
import { i18n } from '../data/i18n';

const STORAGE = 'el-taller-lang';

function isLang(value: string | null): value is Lang {
  return value === 'es' || value === 'en';
}

export function currentLang(): Lang {
  const stored = localStorage.getItem(STORAGE);
  if (isLang(stored)) return stored;
  return 'es';
}

export function applyLang(lang: Lang): void {
  localStorage.setItem(STORAGE, lang);
  document.documentElement.lang = lang;
  document.documentElement.dataset.lang = lang;

  document.querySelectorAll<HTMLElement>('[data-i]').forEach((node) => {
    const key = node.dataset.i as CopyKey | undefined;
    if (!key || !(key in i18n[lang])) return;
    node.textContent = i18n[lang][key];
  });

  document.querySelectorAll<HTMLElement>('[data-i-es]').forEach((node) => {
    const next = lang === 'en' ? node.dataset.iEn : node.dataset.iEs;
    if (typeof next === 'string') node.textContent = next;
  });

  document.querySelectorAll<HTMLImageElement>('[data-alt-es]').forEach((img) => {
    const next = lang === 'en' ? img.dataset.altEn : img.dataset.altEs;
    if (typeof next === 'string') img.alt = next;
  });

  const toggle = document.querySelector('[data-lang-toggle]');
  if (toggle) {
    toggle.setAttribute('aria-label', i18n[lang].lang_label);
    toggle.textContent = i18n[lang].lang;
  }
}

export function initI18n(): void {
  applyLang(currentLang());
  document.querySelector('[data-lang-toggle]')?.addEventListener('click', () => {
    applyLang(currentLang() === 'es' ? 'en' : 'es');
  });
}
