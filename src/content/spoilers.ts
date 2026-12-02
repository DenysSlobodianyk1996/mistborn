import type { Book } from '../domain/wheel';

/**
 * A Hidden fact: content whose First book is beyond the Reading progress and
 * that the reader has not revealed this session. The Content module strips the
 * value; the UI shows mist and offers to reveal `key`.
 */
export interface HiddenFact {
  firstBook: Book;
  /** Pass to the session's reveal set to show this fact. */
  key: string;
}

/** Facts the reader has revealed on purpose this session (keys of Hidden facts). */
export type Revealed = ReadonlySet<string>;

export const NOTHING_REVEALED: Revealed = new Set();

/** Hidden-fact keys: the Metal itself is its id; its parts are `id/part`. */
export const factKey = (metalId: string, part?: string) => (part ? `${metalId}/${part}` : metalId);

/** The spoiler filter: a HiddenFact if `firstBook` is beyond the Reading progress and not revealed, else null. */
export function hide(firstBook: Book, key: string, readingProgress: Book, revealed: Revealed): HiddenFact | null {
  return firstBook > readingProgress && !revealed.has(key) ? { firstBook, key } : null;
}
