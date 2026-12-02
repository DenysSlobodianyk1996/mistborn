import { QUARTERS, type Book, type Locale, type Position, type Quarter } from '../domain/wheel';
import { POLARITY_NAMES, QUARTER_NAMES, RING_NAMES } from './data/axes';
import { SEGMENT_RECORDS } from './data/segments';
import { NOTHING_REVEALED, factKey, hide, type HiddenFact, type Revealed } from './spoilers';

/** One Segment as the Wheel shows it, resolved for a Locale. */
export interface WheelSegment extends Position {
  id: string;
  kind: 'metal' | 'unknown';
  /** Metal name in the Locale; null for an Unknown slot or a veiled Metal. */
  name: string | null;
  /** A Metal beyond the Reading progress, not revealed: shown in mist, nameless. */
  veiled: boolean;
  /** What to reveal to unveil it; null unless veiled. */
  hidden: HiddenFact | null;
  quarterName: string;
  ringName: string;
  polarityName: string;
}

export interface WheelQuarter {
  id: Quarter;
  name: string;
}

export interface Wheel {
  segments: WheelSegment[];
  /** Clockwise from the top. */
  quarters: WheelQuarter[];
}

/**
 * The Wheel for a Locale and Reading progress (default: all three Books).
 * Metals first revealed in a later Book come back veiled unless `revealed`.
 */
export function getWheel(locale: Locale, readingProgress: Book = 3, revealed: Revealed = NOTHING_REVEALED): Wheel {
  return {
    segments: SEGMENT_RECORDS.map((r) => {
      const hidden = r.kind === 'metal' ? hide(r.firstBook, factKey(r.id), readingProgress, revealed) : null;
      return {
        id: r.id,
        kind: r.kind,
        quarter: r.quarter,
        ring: r.ring,
        polarity: r.polarity,
        name: r.kind === 'metal' && !hidden ? r.name[locale] : null,
        veiled: hidden !== null,
        hidden,
        quarterName: QUARTER_NAMES[r.quarter][locale],
        ringName: RING_NAMES[r.ring][locale],
        polarityName: POLARITY_NAMES[r.polarity][locale],
      };
    }),
    quarters: QUARTERS.map((id) => ({ id, name: QUARTER_NAMES[id][locale] })),
  };
}
