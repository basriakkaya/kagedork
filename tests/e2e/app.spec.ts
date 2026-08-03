import { test, expect } from '@playwright/test';
test('normalizes a full URL and filters PHP', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('h1')).toContainText('Yetkili');
  await page
    .getByRole('textbox', { name: 'Domain veya URL' })
    .fill(
      'https://sub.example.co.uk:8443/admin/login.php?redirect=/dashboard#top',
    );
  await expect(page.locator('[data-preview]')).toContainText(
    'sub.example.co.uk',
  );
  await page.locator('button[data-category="php"]').click();
  await expect(page.locator('[data-card]:visible').first()).toHaveAttribute(
    'data-category',
    'php',
  );
});
test('locale routes and policies render', async ({ page }) => {
  await page.goto('./en/');
  await expect(page.locator('h1')).toContainText('Professional');
  await page.goto('./mk/politiki/privatnost/');
  await expect(page.locator('h1')).toContainText('Приватност');
});

const localeRoutes = { tr: './', en: './en/', mk: './mk/' } as const;

for (const [locale, route] of Object.entries(localeRoutes)) {
  for (const width of [320, 375, 430, 768, 1024, 1280, 1440]) {
    test(`${locale} homepage is responsive at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      const layout = await page.evaluate(() => {
        const bounds = (selector: string) => {
          const rect = document
            .querySelector(selector)
            ?.getBoundingClientRect();
          return rect ? { left: rect.left, right: rect.right } : null;
        };
        return {
          viewport: document.documentElement.clientWidth,
          document: document.documentElement.scrollWidth,
          body: document.body.scrollWidth,
          header: bounds('header'),
          panel: bounds('.panel'),
          content: bounds('.workspace-content'),
          card: bounds('[data-card]:not([hidden])'),
        };
      });
      expect(layout.document).toBe(layout.viewport);
      expect(layout.body).toBe(layout.viewport);
      for (const region of [
        layout.header,
        layout.panel,
        layout.content,
        layout.card,
      ]) {
        expect(region).not.toBeNull();
        expect(region!.left).toBeGreaterThanOrEqual(-1);
        expect(region!.right).toBeLessThanOrEqual(width + 1);
      }
      await expect(page.locator('header .brand')).toBeVisible();
      await expect(page.locator('[data-domain]')).toBeVisible();
    });
  }
}

test('mobile navigation opens, closes, and keeps focus behavior', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('./');
  const toggle = page.locator('[data-menu-toggle]');
  const menu = page.locator('[data-menu]');
  await expect(toggle).toBeVisible();
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(menu).toHaveAttribute('data-open', '');
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeFocused();
});

for (const [locale, route] of Object.entries(localeRoutes)) {
  test(`${locale} mobile menu contains all locale controls`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(route);
    await page.locator('[data-menu-toggle]').click();
    await expect(page.locator('[data-menu]')).toBeVisible();
    await expect(page.locator('.locale a')).toHaveCount(3);
    await expect(page.locator(`.locale a[lang="${locale}"]`)).toHaveAttribute(
      'aria-current',
      'page',
    );
  });
}
