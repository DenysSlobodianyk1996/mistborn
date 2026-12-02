import { ManifestLink } from './ManifestLink';
import { UpdatePrompt } from './UpdatePrompt';

/** The PWA's in-page parts: the Locale's manifest link and the update prompt. */
export function Pwa() {
  return (
    <>
      <ManifestLink />
      <UpdatePrompt />
    </>
  );
}
