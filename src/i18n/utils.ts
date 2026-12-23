import { defaultLocale, locales, type Locale } from './config';
import en from './dictionaries/en.json';
import hr from './dictionaries/hr.json';
import type { Dictionary } from './types';

const dictionaries: Record<Locale, Dictionary> = { en, hr };

export function getLangFromUrl(url: URL): Locale {
  const [, segment] = url.pathname.split('/');
  if (locales.some((locale) => locale === segment)) {
    return segment as Locale;
  }
  return defaultLocale;
}

export function useTranslations(lang: Locale) {
  return function translate<Key extends keyof Dictionary>(key: Key): Dictionary[Key] {
    return dictionaries[lang][key];
  };
}

export function stripLocalePrefix(pathname: string): string {
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length > 0 && locales.some((locale) => locale === parts[0])) {
    parts.shift();
  }
  return parts.length === 0 ? '/' : `/${parts.join('/')}`;
}

export function localizedPath(lang: Locale, path: string): string {
  if (/^https?:\/\//.test(path)) {
    return path;
  }

  const hashIndex = path.indexOf('#');
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : '';
  const pathname = hashIndex >= 0 ? path.slice(0, hashIndex) : path;
  const base = stripLocalePrefix(pathname);

  if (lang === defaultLocale) {
    return base === '/' ? (hash ? `/${hash}` : '/') : `${base}${hash}`;
  }

  return base === '/' ? (hash ? `/${lang}/${hash}` : `/${lang}/`) : `/${lang}${base}${hash}`;
}
