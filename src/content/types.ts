import type { Book, Localized, Position } from '../domain/wheel';

/** Stored record for a Segment holding a named Metal. */
export interface MetalRecord extends Position {
  kind: 'metal';
  id: string;
  firstBook: Book;
  /** The other half of this Quarter × Ring's Pull/Push pair. */
  pairId: string;
  name: Localized;
}

/** Stored record for an Unknown slot (ADR-0002): no name, always locked. */
export interface UnknownSlotRecord extends Position {
  kind: 'unknown';
  id: string;
  firstBook: Book;
  pairId: string;
}

export type SegmentRecord = MetalRecord | UnknownSlotRecord;
