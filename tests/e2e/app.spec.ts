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

for (const width of [320, 375, 768, 1024, 1440]) {
  test(`homepage has no document overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('./');
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
      body: document.body.scrollWidth,
    }));
    expect(dimensions.document).toBe(dimensions.viewport);
    expect(dimensions.body).toBe(dimensions.viewport);
  });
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
