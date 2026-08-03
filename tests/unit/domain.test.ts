import { describe, expect, it } from 'vitest';
import { normalizeDomain } from '../../src/lib/domain';

describe('domain normalization', () => {
  it.each([
    ['example.com', 'example.com', 'example.com'],
    ['https://example.com/path', 'example.com', 'example.com'],
    [
      'https://sub.example.co.uk:8443/path?q=1#x',
      'sub.example.co.uk',
      'example.co.uk',
    ],
    ['EXAMPLE.COM', 'example.com', 'example.com'],
    ['example.com.', 'example.com', 'example.com'],
  ])('%s', (input, host, root) => {
    const result = normalizeDomain(input);
    expect(result.isValid).toBe(true);
    expect(result.normalizedHostname).toBe(host);
    expect(result.registrableDomain).toBe(root);
  });

  it.each([
    'javascript:alert(1)',
    'data:text/html,test',
    'hello world',
    'https://',
    '*',
    '*.example.com',
  ])('rejects %s', (value) =>
    expect(normalizeDomain(value).isValid).toBe(false),
  );
});
