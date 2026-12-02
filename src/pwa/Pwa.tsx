import { ManifestLink } from './ManifestLink';
import { CAPACITOR_MODE } from './mode';
import { UpdatePrompt } from './UpdatePrompt';

/**
 * The PWA's in-page parts: the Locale's manifest link and the update prompt.
 * The Android app (Capacitor build) has no install manifest, so no link there.
 */
export function Pwa() {
  return (
    <>
      {import.meta.env.MODE !== CAPACITOR_MODE && <ManifestLink />}
      <UpdatePrompt />
    </>
  );
}
