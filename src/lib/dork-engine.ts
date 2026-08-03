import type { DorkDefinition } from '../types/dork';
import type { NormalizedDomain } from './domain';
const allowed = new Set(['domain', 'rootDomain', 'host', 'keyword', 'year']);
export function validateTemplate(template: string) {
  if (template.includes('[.]'))
    throw new Error('Defanged domains are forbidden');
  for (const token of template.matchAll(/\{([^}]+)\}/g))
    if (!allowed.has(token[1] ?? ''))
      throw new Error(`Unknown token: ${token[1]}`);
}
export function buildDork(
  dork: DorkDefinition,
  domain: NormalizedDomain | null,
  mode: 'host' | 'root' = 'host',
  extras: { keyword?: string; year?: string } = {},
) {
  validateTemplate(dork.template);
  if (dork.requiresDomain && !domain?.isValid)
    throw new Error('A valid domain is required');
  const selected = domain
    ? mode === 'root'
      ? domain.registrableDomain
      : domain.normalizedHostname
    : '';
  return dork.template.replace(
    /\{([^}]+)\}/g,
    (_, token: string) =>
      ({
        domain: selected,
        host: domain?.normalizedHostname ?? '',
        rootDomain: domain?.registrableDomain ?? '',
        keyword: extras.keyword ?? '',
        year: extras.year ?? String(new Date().getFullYear()),
      })[token] ?? '',
  );
}
