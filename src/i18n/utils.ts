import { ui, defaultLang, type Lang, type UiKey } from './ui';

export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  return first === 'ar' ? 'ar' : 'en';
}

export function useTranslations(lang: Lang) {
  return function t(key: UiKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

export function dirFor(lang: Lang): 'ltr' | 'rtl' {
  return lang === 'ar' ? 'rtl' : 'ltr';
}

/** Home path for a language ('/' for en, '/ar/' for ar). */
export function homePath(lang: Lang): string {
  return lang === 'ar' ? '/ar/' : '/';
}

/** Anchor on the localized home page, e.g. localizedAnchor('ar', 'projects') → '/ar/#projects' */
export function localizedAnchor(lang: Lang, anchor: string): string {
  return `${homePath(lang)}#${anchor}`;
}
