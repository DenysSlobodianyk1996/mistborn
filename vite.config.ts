import { configDefaults, defineConfig } from 'vitest/config';
import type { Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { DEFAULT_LOCALE, LOCALES } from './src/domain/wheel.ts';
import { ICONS, manifestFile, manifestFor } from './src/pwa/manifest.ts';
import { CAPACITOR_MODE } from './src/pwa/mode.ts';

// Base path: `./` keeps the build portable (Capacitor, any static host).
// A GitHub Pages build sets BASE_PATH=/mistborn/ (`npm run build:pages`).
const base = process.env.BASE_PATH ?? './';
// The manifest needs an absolute scope; with a relative base it is the
// directory the manifest is served from.
const scope = base.startsWith('/') ? base : './';

const OTHER_LOCALES = LOCALES.filter((l) => l !== DEFAULT_LOCALE);

// The PWA plugin emits the default Locale's manifest; this emits the others
// beside it (precached), and a 404.html copy of the page as the SPA fallback
// for GitHub Pages, so deep links still load the app (not precached: see
// globIgnores). The Android (Capacitor) build needs neither.
function extraPwaFiles(mode: string): Plugin {
  return {
    name: 'allomancy-wheel:extra-pwa-files',
    apply: (_config, { command }) => command === 'build' && mode !== CAPACITOR_MODE,
    enforce: 'post',
    generateBundle(_options, bundle) {
      for (const locale of OTHER_LOCALES) {
        this.emitFile({
          type: 'asset',
          fileName: manifestFile(locale),
          source: JSON.stringify(manifestFor(locale, scope)),
        });
      }
      const page = bundle['index.html'];
      if (page?.type === 'asset') {
        this.emitFile({ type: 'asset', fileName: '404.html', source: page.source });
      }
    },
  };
}

export default defineConfig(({ mode }) => ({
  base,
  plugins: [
    react(),
    extraPwaFiles(mode),
    VitePWA({
      // The Android app ships its files in the APK: no service worker there.
      disable: mode === CAPACITOR_MODE,
      // The page asks before activating a new version (src/pwa/UpdatePrompt).
      registerType: 'prompt',
      injectRegister: false,
      manifestFilename: manifestFile(DEFAULT_LOCALE),
      manifest: manifestFor(DEFAULT_LOCALE, scope),
      includeAssets: [ICONS.favicon, ICONS.appleTouch],
      workbox: {
        // Precache every built asset (fonts included), so after one online
        // visit the app runs fully offline. woff2 only: every target browser
        // reads it, so the .woff fallbacks needn't be stored.
        globPatterns: ['**/*.{js,css,html,svg,png,woff2,webmanifest}'],
        globIgnores: ['404.html'],
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true,
      },
    }),
  ],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: false,
    // Playwright's smoke tests (e2e/, `npm run e2e`) are not Vitest's.
    exclude: [...configDefaults.exclude, 'e2e/**'],
  },
}));
