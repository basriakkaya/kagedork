import type { Locale } from '../config/site';
export const locales = {
  tr: { code: 'tr', htmlLang: 'tr', label: 'Türkçe' },
  en: { code: 'en', htmlLang: 'en', label: 'English' },
  mk: { code: 'mk', htmlLang: 'mk', label: 'Македонски' },
} as const;
export const isLocale = (value: string): value is Locale => value in locales;
