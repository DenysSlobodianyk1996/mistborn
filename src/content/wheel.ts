import { QUARTERS, type Locale, type Position, type Quarter } from '../domain/wheel';
import { POLARITY_NAMES, QUARTER_NAMES, RING_NAMES } from './data/axes';
import { SEGMENT_RECORDS } from './data/segments';

/** One Segment as the Wheel shows it, resolved for a Locale. */
export interface WheelSegment extends Position {
  id: string;
  kind: 'metal' | 'unknown';
  /** Metal name in the Locale; null for an Unknown slot. */
  name: string | null;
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

export function getWheel(locale: Locale): Wheel {
  return {
    segments: SEGMENT_RECORDS.map((r) => ({
      id: r.id,
      kind: r.kind,
      quarter: r.quarter,
      ring: r.ring,
      polarity: r.polarity,
      name: r.kind === 'metal' ? r.name[locale] : null,
      quarterName: QUARTER_NAMES[r.quarter][locale],
      ringName: RING_NAMES[r.ring][locale],
      polarityName: POLARITY_NAMES[r.polarity][locale],
    })),
    quarters: QUARTERS.map((id) => ({ id, name: QUARTER_NAMES[id][locale] })),
  };
}
