import { describe, expect, it } from 'vitest';
import { buildDork, validateTemplate } from '../../src/lib/dork-engine';
import { normalizeDomain } from '../../src/lib/domain';
import { dorks } from '../../src/data/dorks';
import { searchEngines } from '../../src/lib/search-engines';
describe('dork engine', () => {
  const domain = normalizeDomain(
    'https://sub.example.co.uk:8443/admin/login.php?redirect=/dashboard#top',
  );
  it('keeps only exact host', () => {
    const d = dorks.find((x) => x.id === 'php-parameterized')!;
    expect(buildDork(d, domain, 'host')).toBe(
      'site:sub.example.co.uk ext:php inurl:"?"',
    );
  });
  it('uses root domain', () => {
    const d = dorks.find((x) => x.id === 'admin-admin-paths')!;
    expect(buildDork(d, domain, 'root')).toContain('site:example.co.uk');
  });
  it('rejects tokens and defanging', () => {
    expect(() => validateTemplate('{nope}')).toThrow();
    expect(() => validateTemplate('example[.]com')).toThrow();
  });
  it('encodes URLs', () =>
    expect(
      searchEngines.google
        .buildSearchUrl('site:example.com ext:php')
        .searchParams.get('q'),
    ).toBe('site:example.com ext:php'));
});
