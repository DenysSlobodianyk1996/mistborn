import type { Art, Book, Localized, Position } from '../domain/wheel';

/**
 * One content fact with the Book that first reveals it. `known: false` means
 * the trilogy does not reveal it ("Not revealed in the trilogy"); its
 * `firstBook` is when that absence becomes meaningful (e.g. 3 for Hemalurgy).
 */
export type Fact<T> = { known: true; firstBook: Book; value: T } | { known: false; firstBook: Book };

/** A book example: an own-words illustration from the trilogy. */
export interface Example {
  firstBook: Book;
  text: Localized;
}

/** Stored record for a Segment holding a named Metal. */
export interface MetalRecord extends Position {
  kind: 'metal';
  id: string;
  firstBook: Book;
  /** The other half of this Quarter × Ring's Pull/Push pair. */
  pairId: string;
  name: Localized;
  /** The Misting's name; unknown when the trilogy does not name one. */
  misting: Fact<Localized>;
  /** One own-words summary per Art (ADR-0001). */
  arts: Record<Art, Fact<Localized>>;
  /** Optional book example, shown on the Allomancy tab. */
  example?: Example;
}

/** Stored record for an Unknown slot (ADR-0002): no name, always locked. */
export interface UnknownSlotRecord extends Position {
  kind: 'unknown';
  id: string;
  firstBook: Book;
  pairId: string;
}

export type SegmentRecord = MetalRecord | UnknownSlotRecord;
