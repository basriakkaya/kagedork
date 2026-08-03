export const siteConfig = {
  name: 'KageDork',
  owner: 'Basri Akkaya',
  repository: 'https://github.com/basriakkaya/kagedork',
  liveUrl: 'https://basriakkaya.github.io/kagedork/',
  website: 'https://www.basriakkaya.com/',
  linkedin: 'https://www.linkedin.com/in/basriakkaya/',
  github: 'https://github.com/basriakkaya',
  email: 'real0kage@protonmail.com',
  license: 'MIT',
  defaultLocale: 'tr',
  locales: ['tr', 'en', 'mk'],
  base: '/kagedork',
} as const;
export type Locale = (typeof siteConfig.locales)[number];
