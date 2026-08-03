import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import astro from 'eslint-plugin-astro';
import globals from 'globals';
export default [
  { ignores: ['.astro/**', 'dist/**', 'node_modules/**'] },
  ...tseslint.config(js.configs.recommended, ...tseslint.configs.recommended),
  ...astro.configs.recommended,
  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: { 'no-console': 'warn' },
  },
];
