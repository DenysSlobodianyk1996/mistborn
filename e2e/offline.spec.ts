import { expect, test } from '@playwright/test';
import { enterApp, wheel } from './app';

test('after one visit, the app works with the network off', async ({ page, context }) => {
  await enterApp(page);
  // The service worker has precached every built asset.
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });

  await context.setOffline(true);
  await page.reload();

  await expect(wheel(page)).toBeVisible();
  await wheel(page).getByRole('button', { name: /^Сталь — / }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Сталь' })).toBeVisible();
  // Self-hosted fonts come from the cache too.
  const loaded = await page.evaluate(async () => {
    const faces = await document.fonts.load('600 32px "Cormorant Garamond"');
    return faces.map((f) => f.status);
  });
  expect(loaded).toContain('loaded');
});
