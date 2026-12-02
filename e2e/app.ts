import { expect, type Page } from '@playwright/test';

/** Opens the app as a first visit and answers the Welcome (all three books read). */
export async function enterApp(page: Page, path = '/'): Promise<void> {
  await page.goto(`./#${path}`);
  const enter = page.getByRole('button', { name: 'Увійти в імлу' });
  await enter.click();
  await expect(enter).toBeHidden();
  if (path === '/') await expect(wheel(page)).toBeVisible();
}

export const wheel = (page: Page) => page.getByRole('group', { name: /Коло Алломантії: 16/ });

/** True on the wide layout (≥ 1024 px): Arts show as cards, not tabs. */
export const isWide = (page: Page) => (page.viewportSize()?.width ?? 0) >= 1024;
