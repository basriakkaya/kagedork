import { describe, expect, it } from 'vitest';
import { dorks, validateDorks } from '../../src/data/dorks';
import { messages } from '../../src/i18n/messages';
describe('catalog', () => {
  it('has at least 80 unique validated dorks', () => {
    expect(validateDorks).not.toThrow();
    expect(dorks.length).toBeGreaterThanOrEqual(80);
    expect(new Set(dorks.map((x) => x.template)).size).toBe(dorks.length);
  });
  it('has three non-empty message sets', () => {
    for (const locale of Object.values(messages))
      for (const value of Object.values(locale))
        expect(value.trim()).not.toBe('');
  });
});
