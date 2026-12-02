import { registerSW } from 'virtual:pwa-register';
import { CAPACITOR_MODE } from './mode';
import { offerUpdate } from './updates';

/**
 * Registers the Workbox service worker (vite-plugin-pwa, prompt mode). When a
 * new version is installed and waiting, the UpdatePrompt offers it; applying
 * it activates the new worker and reloads the page.
 *
 * The Android app (Capacitor build) ships its files inside the APK and updates
 * with it, so it never registers a worker.
 */
export function registerServiceWorker(mode: string = import.meta.env.MODE): void {
  if (mode === CAPACITOR_MODE) return;
  const updateServiceWorker = registerSW({
    onNeedRefresh() {
      offerUpdate(() => void updateServiceWorker(true));
    },
  });
}
