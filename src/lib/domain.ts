import { getDomain, parse } from 'tldts';
export type DomainError =
  'empty' | 'spaces' | 'protocol' | 'wildcard' | 'invalid';
export interface NormalizedDomain {
  originalInput: string;
  hostname: string;
  normalizedHostname: string;
  registrableDomain: string;
  subdomain: string | null;
  isValid: boolean;
  isIp: boolean;
  isPrivate: boolean;
  errorCode?: DomainError;
}
const blocked = /^(?:javascript|data|file|blob|about):/i;
const privateIp =
  /^(?:10\.|127\.|169\.254\.|192\.168\.|172\.(?:1[6-9]|2\d|3[01])\.)/;
export function normalizeDomain(originalInput: string): NormalizedDomain {
  const input = originalInput.trim();
  const fail = (errorCode: DomainError): NormalizedDomain => ({
    originalInput,
    hostname: '',
    normalizedHostname: '',
    registrableDomain: '',
    subdomain: null,
    isValid: false,
    isIp: false,
    isPrivate: false,
    errorCode,
  });
  if (!input) return fail('empty');
  if (/\s/.test(input)) return fail('spaces');
  if (blocked.test(input)) return fail('protocol');
  if (input.includes('*')) return fail('wildcard');
  try {
    const value = /^[a-z][a-z\d+.-]*:\/\//i.test(input)
      ? input
      : `https://${input}`;
    const url = new URL(value);
    if (!['http:', 'https:'].includes(url.protocol)) return fail('protocol');
    const hostname = url.hostname.toLowerCase().replace(/\.$/, '');
    if (!hostname) return fail('invalid');
    const info = parse(hostname, { allowPrivateDomains: true });
    const isIp = info.isIp === true;
    const registrableDomain = isIp
      ? hostname
      : (getDomain(hostname, { allowPrivateDomains: true }) ?? '');
    if (!isIp && !registrableDomain) return fail('invalid');
    const subdomain =
      !isIp && hostname !== registrableDomain
        ? hostname.slice(0, -registrableDomain.length - 1)
        : null;
    return {
      originalInput,
      hostname,
      normalizedHostname: hostname,
      registrableDomain,
      subdomain,
      isValid: true,
      isIp,
      isPrivate: hostname === 'localhost' || privateIp.test(hostname),
    };
  } catch {
    return fail('invalid');
  }
}
