import { registerSW } from 'virtual:pwa-register';
import { offerUpdate } from './updates';

/**
 * Registers the Workbox service worker (vite-plugin-pwa, prompt mode). When a
 * new version is installed and waiting, the UpdatePrompt offers it; applying
 * it activates the new worker and reloads the page.
 */
export function registerServiceWorker(): void {
  const updateServiceWorker = registerSW({
    onNeedRefresh() {
      offerUpdate(() => void updateServiceWorker(true));
    },
  });
}
