import { expect, test, type Page } from '@playwright/test';
import { enterApp, isWide, wheel } from './app';

/** Wheel → tap Steel → Metal detail → switch Arts → close back to the Wheel. */
async function metalDetailFlow(page: Page, motion: 'full' | 'reduced') {
  await enterApp(page);

  await wheel(page).getByRole('button', { name: /^Сталь — / }).click();
  const detail = page.getByRole('region', { name: 'Сталь' });
  await expect(detail.getByRole('heading', { level: 1, name: 'Сталь' })).toBeVisible();
  await expect(page.locator('.metal-screen')).toHaveAttribute('data-motion', motion);

  if (isWide(page)) {
    // Wide: every Art is a card, side by side; nothing to switch.
    for (const art of ['Алломантія', 'Ферухімія', 'Гемалургія']) {
      await expect(detail.getByRole('heading', { level: 2, name: art })).toBeVisible();
    }
  } else {
    const feruchemy = detail.getByRole('tab', { name: 'Ферухімія' });
    await feruchemy.click();
    await expect(feruchemy).toHaveAttribute('aria-selected', 'true');
    await expect(detail.getByRole('tabpanel')).toBeVisible();
  }

  await page.getByRole('main').getByRole('link', { name: 'Коло' }).click();
  await expect(detail).toBeHidden();
  await expect(wheel(page)).toBeVisible();
  // Focus returns to the Segment the reader opened.
  await expect(wheel(page).getByRole('button', { name: /^Сталь — / })).toBeFocused();
}

test('Wheel → Segment → Metal detail → switch Arts → close', async ({ page }) => {
  await metalDetailFlow(page, 'full');
});

test.describe('with reduce motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('the same flow completes', async ({ page }) => {
    await metalDetailFlow(page, 'reduced');
  });
});
