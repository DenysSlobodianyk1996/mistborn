import { expect, test } from '@playwright/test';
import { enterApp } from './app';

test('Locale switch: УКР → EN, remembered after a reload', async ({ page }) => {
  await enterApp(page);
  await expect(page.locator('html')).toHaveAttribute('lang', 'uk');

  await page.getByRole('group', { name: 'Мова' }).getByRole('button', { name: 'EN' }).click();

  await expect(page.getByRole('group', { name: /Allomancy Wheel: 16/ })).toBeVisible();
  await expect(page.getByRole('button', { name: /^Steel — / })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');

  await page.reload();
  await expect(page.getByRole('button', { name: /^Steel — / })).toBeVisible();
  await expect(page.getByRole('group', { name: 'Language' }).getByRole('button', { name: 'EN' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
});
