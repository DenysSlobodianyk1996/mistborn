import process from 'node:process';
import { defineConfig, devices } from '@playwright/test';

// Smoke tests on the production build: `npm run e2e` (README, Develop).
// PW_PORT lets parallel checkouts run side by side.
const port = Number(process.env.PW_PORT ?? 4180);

export default defineConfig({
  testDir: './e2e',
  testMatch: /\.spec\.ts$/,
  timeout: 30_000,
  expect: { timeout: 5_000 },
  forbidOnly: !!process.env.CI,
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'playwright-report' }]],
  use: {
    baseURL: `http://localhost:${port}/`,
    // A failing flow leaves a trace (DOM, network, console per step) and a
    // screenshot in test-results/; `npx playwright show-report` opens both.
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } } },
    { name: 'phone', use: { ...devices['Pixel 7'], viewport: { width: 390, height: 844 } } },
    { name: 'small-phone', use: { ...devices['Galaxy S8'], viewport: { width: 320, height: 640 } } },
  ],
  webServer: {
    // The production build (service worker included) in its own folder, so it
    // never clashes with `npm run build` in dist/.
    command: `npx vite build --outDir dist-e2e && npx vite preview --outDir dist-e2e --port ${port} --strictPort`,
    port,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
