import type { Locale } from '../config/site';
export type PageId =
  'home' | 'guide' | 'about' | 'acceptable' | 'privacy' | 'disclaimer';
export const routes: Record<Locale, Record<PageId, string>> = {
  tr: {
    home: '/',
    guide: '/dork-nedir/',
    about: '/hakkinda/',
    acceptable: '/politikalar/kabul-edilebilir-kullanim/',
    privacy: '/politikalar/gizlilik/',
    disclaimer: '/politikalar/yasal-uyari/',
  },
  en: {
    home: '/en/',
    guide: '/en/what-is-google-dorking/',
    about: '/en/about/',
    acceptable: '/en/policies/acceptable-use/',
    privacy: '/en/policies/privacy/',
    disclaimer: '/en/policies/disclaimer/',
  },
  mk: {
    home: '/mk/',
    guide: '/mk/shto-e-google-dorking/',
    about: '/mk/za-proektot/',
    acceptable: '/mk/politiki/prifatliva-upotreba/',
    privacy: '/mk/politiki/privatnost/',
    disclaimer: '/mk/politiki/ogranichuvanje-na-odgovornost/',
  },
};
export const withBase = (path: string) =>
  `/kagedork${path === '/' ? '/' : path}`;
