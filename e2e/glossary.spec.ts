import { expect, test } from '@playwright/test';
import { enterApp } from './app';

// The Glossary screen arrives with #13 (branch feat/13-glossary); until it is
// merged /glossary is a placeholder. Written against #13's screen and checked
// on it; delete this fixme once #13 is in.
test.fixme(true, 'Glossary screen lands with #13');

test('Glossary: search by alias → open an entry', async ({ page }) => {
  await enterApp(page);
  await page.getByRole('navigation', { name: 'Розділи' }).getByRole('link', { name: 'Словник' }).click();

  await page.getByRole('searchbox', { name: 'Пошук у словнику' }).fill('Кел');
  const kelsier = page.getByRole('article', { name: 'Кельсі' });
  await expect(kelsier).toBeVisible();

  // A seeAlso link opens its entry (deep link /glossary/:id).
  await kelsier.getByRole('link', { name: 'Вен' }).click();
  await expect(page).toHaveURL(/#\/glossary\/vin$/);
  await expect(page.getByRole('article', { name: 'Вен', exact: true })).toHaveAttribute('aria-current', 'true');
});

test("Glossary: a Metal entry's Wheel link opens its Metal detail", async ({ page }) => {
  await enterApp(page, '/glossary');
  await page.getByRole('searchbox', { name: 'Пошук у словнику' }).fill('Сталь');
  await page.getByRole('article', { name: 'Сталь' }).getByRole('link', { name: 'Показати на Колі' }).click();
  await expect(page.getByRole('region', { name: 'Сталь' })).toBeVisible();
});
