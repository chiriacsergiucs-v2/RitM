// App context: language, theme and the indexed data. Language and theme are per-viewer conveniences kept in
// localStorage (wrapped: private windows can refuse it).
import { createContext, useContext } from 'react';
import { copy, LOCALE, type CopyKey, type Lang } from './copy.ts';
import type { Data } from './data.ts';

export type Theme = 'dark' | 'light';
export type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  theme: Theme;
  setTheme: (t: Theme) => void;
  data: Data;
};
export const AppContext = createContext<Ctx | null>(null);

export function useApp(): Ctx {
  const v = useContext(AppContext);
  if (!v) throw new Error('useApp outside AppContext');
  return v;
}

/** `t('key', {params})` bound to the current language. */
export function useT(): (key: CopyKey, params?: Record<string, string | number>) => string {
  const { lang } = useApp();
  return (key, params) => copy(lang, key, params);
}

/** The BCP 47 locale of the current language, for Intl formatting. */
export function useLocale(): string {
  const { lang } = useApp();
  return LOCALE[lang];
}

export function readStored(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
export function writeStored(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // a private window or blocked storage: the choice lives for this page only
  }
}
