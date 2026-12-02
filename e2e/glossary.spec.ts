import { expect, test } from '@playwright/test';
import { enterApp } from './app';

// The Glossary screen arrives with #13; until then /glossary is a placeholder.
// Remove the fixme (and adjust the names to #13's screen) once it is merged.
test.fixme(true, 'Glossary screen lands with #13');

test('Glossary: search by alias → open the entry', async ({ page }) => {
  await enterApp(page);
  await page.getByRole('group', { name: 'Мова' }).getByRole('button', { name: 'EN' }).click();
  await page.getByRole('navigation', { name: 'Sections' }).getByRole('link', { name: 'Glossary' }).click();

  await page.getByRole('searchbox').fill('Kell');
  await page.getByRole('link', { name: /Kelsier/ }).first().click();

  await expect(page.getByRole('heading', { name: /Kelsier/ })).toBeVisible();
  await expect(page).toHaveURL(/#\/glossary\/[\w-]+$/);
});
