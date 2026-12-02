import type { Locale } from '../domain/wheel';

/**
 * The install manifest, one per Locale so the installed app's name follows
 * the reader's language. vite.config.ts emits both under the base path; the
 * page links the current Locale's (see `ManifestLink`). vite.config.ts loads
 * it natively, so it has no runtime imports (only `import type`).
 */

/** Ash & Mist ground (`--ground` in design/tokens.css). */
export const ASH_GROUND = '#0e1013';

/** Icon files in `public/`, written by `npm run generate-icons`. */
export const ICONS = {
  any192: 'pwa-192x192.png',
  any512: 'pwa-512x512.png',
  maskable512: 'maskable-icon-512x512.png',
  appleTouch: 'apple-touch-icon-180x180.png',
  favicon: 'favicon.svg',
} as const;

// Same as the UI's `appTitle` (i18n/strings.ts). Launchers truncate long
// labels, hence the short name.
const NAME: Record<Locale, string> = { uk: 'Коло Алломантії', en: 'Allomancy Wheel' };
const SHORT_NAME: Record<Locale, string> = { uk: 'Коло', en: 'Wheel' };
const DESCRIPTION: Record<Locale, string> = {
  uk: 'Неофіційний фанатський довідник: Коло Алломантії та словник.',
  en: 'An unofficial fan reference: the Allomancy Wheel and a glossary.',
};

export interface WebManifest {
  id: string;
  lang: Locale;
  name: string;
  short_name: string;
  description: string;
  start_url: string;
  scope: string;
  display: 'standalone';
  orientation: 'any';
  background_color: string;
  theme_color: string;
  icons: { src: string; sizes: string; type: string; purpose?: string }[];
}

export function manifestFile(locale: Locale): string {
  return `manifest.${locale}.webmanifest`;
}

/** Icon paths are relative to the manifest, which sits at the base. */
export function manifestFor(locale: Locale, base: string): WebManifest {
  return {
    id: base,
    lang: locale,
    name: NAME[locale],
    short_name: SHORT_NAME[locale],
    description: DESCRIPTION[locale],
    start_url: base,
    scope: base,
    display: 'standalone',
    orientation: 'any',
    background_color: ASH_GROUND,
    theme_color: ASH_GROUND,
    icons: [
      { src: ICONS.any192, sizes: '192x192', type: 'image/png' },
      { src: ICONS.any512, sizes: '512x512', type: 'image/png' },
      { src: ICONS.maskable512, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
