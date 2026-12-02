/**
 * Original metal symbols (ADR-0001: our own drawings, not traced), copied from
 * docs/design/ash-and-mist/Symbols.dc.html (`ICON`). Each is a stroke-only path on
 * a 24 × 24 grid, drawn with round caps and joins. Internal metals sit in a
 * filled roundel, External ones in a hollow ring; that is the renderer's job.
 */
export const SYMBOL_GRID = 24;

export const METAL_SYMBOLS: Readonly<Record<string, string>> = {
  // Physical
  iron: 'M6 4v8a6 6 0 0 0 12 0V4 M10 4v8a2 2 0 0 0 4 0V4 M6 4h4 M14 4h4 M6 7h4 M14 7h4', // horseshoe magnet
  steel: 'M14 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10 M14 10v4 M2 9h5 M1 12h5 M2 15h5', // coin in flight
  tin: 'M2 12c3-5 7-7 10-7s7 2 10 7c-3 5-7 7-10 7s-7-2-10-7z M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6', // eye
  pewter: 'M12 3l8 3v6c0 5-4 8-8 9c-4-1-8-4-8-9V6z M8 14l4-4l4 4', // shield, rising chevron
  // Mental
  zinc: 'M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6c1 1 2 2 2 4c1-2 1-5 1-8z', // flame
  brass: 'M3 9c2-2 4-2 6 0s4 2 6 0s4-2 6 0 M3 15c2-2 4-2 6 0s4 2 6 0s4-2 6 0', // calm waves
  copper: 'M7 18h10a4 4 0 0 0 0-8a6 6 0 0 0-11.5 1.5A3.5 3.5 0 0 0 7 18z', // cloud
  bronze: 'M5 11a1 1 0 1 0 0 2a1 1 0 1 0 0-2 M9 8a6 6 0 0 1 0 8 M13 5a10 10 0 0 1 0 14 M17 2.5a14 14 0 0 1 0 19', // waves from a point
  // Temporal
  gold: 'M4 12a8 8 0 1 0 2.5-5.8 M4 4v4h4 M12 8v4l-2 2', // clock turning back
  electrum: 'M20 12a8 8 0 1 1-2.5-5.8 M20 4v4h-4 M12 8v4l2 2', // clock turning forward
  atium: 'M8 5a2 2 0 1 0 0 4a2 2 0 1 0 0-4 M4 19a4 4 0 0 1 8 0 M14 5a2 2 0 0 1 0 4 M13 19a4 4 0 0 1 3.5-4 M19 5a2 2 0 0 1 0 4 M18 19a4 4 0 0 1 3-3.9', // shadows ahead
  malatium: 'M16 5a2 2 0 1 0 0 4a2 2 0 1 0 0-4 M12 19a4 4 0 0 1 8 0 M10 5a2 2 0 0 0 0 4 M11 19a4 4 0 0 0-3.5-4 M5 5a2 2 0 0 0 0 4 M6 19a4 4 0 0 0-3-3.9', // shadows behind
  // Enhancement
  aluminum: 'M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16 M6.5 17.5l11-11', // empty crossed-out circle
  duralumin: 'M12 2v5 M12 17v5 M2 12h5 M17 12h5 M5 5l3.5 3.5 M15.5 15.5L19 19 M19 5l-3.5 3.5 M8.5 15.5L5 19 M12 10a2 2 0 1 0 0 4a2 2 0 1 0 0-4', // burst
};

/** Question mark for Unknown slots. */
export const UNKNOWN_SYMBOL = 'M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14 M12 17.5v.01';

/** The symbol for a Segment id, falling back to the Unknown slot's symbol. */
export function symbolFor(id: string): string {
  return METAL_SYMBOLS[id] ?? UNKNOWN_SYMBOL;
}
