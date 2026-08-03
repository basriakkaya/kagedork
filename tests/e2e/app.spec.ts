import { test, expect } from '@playwright/test';
test('normalizes a full URL and filters PHP', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('h1')).toContainText('Yetkili');
  await page
    .getByLabel('Domain veya URL')
    .fill(
      'https://sub.example.co.uk:8443/admin/login.php?redirect=/dashboard#top',
    );
  await expect(page.locator('[data-preview]')).toContainText(
    'sub.example.co.uk',
  );
  await page.locator('[data-category="php"]').click();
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
