/**
 * The Wheel's axes (see GLOSSARY.md). Shared vocabulary for the Content and
 * Wheel geometry modules; no data and no layout lives here.
 */

/** Clockwise from the top of the Wheel. */
export const QUARTERS = ['physical', 'mental', 'temporal', 'enhancement'] as const;
export type Quarter = (typeof QUARTERS)[number];

/** Internal = inner Ring, External = outer Ring. */
export const RINGS = ['internal', 'external'] as const;
export type Ring = (typeof RINGS)[number];

/** Pull sits first (counter-clockwise side) in each Quarter × Ring. */
export const POLARITIES = ['pull', 'push'] as const;
export type Polarity = (typeof POLARITIES)[number];

/** A Segment's place on the Wheel. */
export interface Position {
  quarter: Quarter;
  ring: Ring;
  polarity: Polarity;
}

/** All 16 Segment positions. */
export const POSITIONS: readonly Position[] = QUARTERS.flatMap((quarter) =>
  RINGS.flatMap((ring) => POLARITIES.map((polarity) => ({ quarter, ring, polarity }))),
);

/** The three metallic Arts, in Metal detail tab order. */
export const ARTS = ['allomancy', 'feruchemy', 'hemalurgy'] as const;
export type Art = (typeof ARTS)[number];

export type Book = 1 | 2 | 3;
export const BOOKS: readonly Book[] = [1, 2, 3];

export type Locale = 'uk' | 'en';
export const LOCALES: readonly Locale[] = ['uk', 'en'];
export const DEFAULT_LOCALE: Locale = 'uk';

/** A string in every Locale. The content check fails if one is missing. */
export type Localized = Record<Locale, string>;

/** Glossary categories (GLOSSARY.md), in the Glossary's default Grouping order. */
export const GLOSSARY_CATEGORIES = ['magic', 'mistings', 'metals', 'people', 'kandra-terris', 'places', 'powers'] as const;
export type GlossaryCategory = (typeof GLOSSARY_CATEGORIES)[number];

/** How the Glossary list is arranged: by Glossary category (default), by First book, or alphabetically. */
export const GROUPINGS = ['category', 'book', 'letter'] as const;
export type Grouping = (typeof GROUPINGS)[number];
