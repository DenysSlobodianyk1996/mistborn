import { createContext, useContext } from 'react';
import { NOTHING_REVEALED, type Revealed } from '../content';
import { BOOKS, type Book } from '../domain/wheel';

export { readSetting, writeSetting } from './storage';

export const DEFAULT_READING_PROGRESS: Book = 3;
export const isBook = (value: unknown): value is Book => BOOKS.includes(value as Book);

interface SpoilerState {
  /** Null until the reader answers the Welcome question (first launch). */
  readingProgress: Book | null;
  setReadingProgress: (book: Book) => void;
  /** Hidden facts revealed this session; never stored, so a reload forgets them. */
  revealed: Revealed;
  reveal: (key: string) => void;
}

/** Reading progress and this session's reveals. Provided by `SpoilerProvider` inside `App`. */
export const SpoilerContext = createContext<SpoilerState>({
  readingProgress: DEFAULT_READING_PROGRESS,
  setReadingProgress: () => {},
  revealed: NOTHING_REVEALED,
  reveal: () => {},
});

/**
 * What content calls need: `getWheel(locale, readingProgress, revealed)`,
 * `getMetal(id, locale, readingProgress, revealed)`, plus `reveal(key)` for a
 * Hidden fact's "show spoiler" action.
 */
export function useSpoilers(): { readingProgress: Book; revealed: Revealed; reveal: (key: string) => void } {
  const { readingProgress, revealed, reveal } = useContext(SpoilerContext);
  return { readingProgress: readingProgress ?? DEFAULT_READING_PROGRESS, revealed, reveal };
}

/** Null on first launch (the Welcome screen asks). */
export function useReadingProgress(): Book | null {
  return useContext(SpoilerContext).readingProgress;
}

/** Change the Reading progress; remembered across visits. */
export function useSetReadingProgress(): (book: Book) => void {
  return useContext(SpoilerContext).setReadingProgress;
}
