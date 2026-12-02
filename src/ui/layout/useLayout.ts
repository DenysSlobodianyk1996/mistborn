import { useSyncExternalStore } from 'react';

/**
 * The two layouts of the app (design: Desktop.dc.html vs the phone boards).
 * - `wide`: ≥ 1024 px. Header navigation; Wheel and Metal detail side by side,
 *   the selected Segment faces right; the three Arts as cards.
 * - `phone`: everything narrower (320 px phones up to tablets). Bottom
 *   navigation; Metal detail below the Wheel, the Segment faces down; Arts as tabs.
 */
export type Layout = 'wide' | 'phone';

/** The breakpoint, in CSS px. Keep in sync with the `@media` rules in shell.css. */
export const WIDE_MIN_WIDTH = 1024;
export const WIDE_QUERY = `(min-width: ${WIDE_MIN_WIDTH}px)`;

function subscribe(onChange: () => void) {
  if (typeof window.matchMedia !== 'function') return () => {};
  const query = window.matchMedia(WIDE_QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

function snapshot(): Layout {
  if (typeof window.matchMedia !== 'function') return 'phone';
  return window.matchMedia(WIDE_QUERY).matches ? 'wide' : 'phone';
}

/**
 * The current Layout, live: re-renders when the window crosses the
 * breakpoint. Without `matchMedia` (jsdom) it is `phone`. The same value is
 * on the app shell as `data-layout="wide|phone"` for CSS.
 */
export function useLayout(): Layout {
  return useSyncExternalStore(subscribe, snapshot, () => 'phone');
}
