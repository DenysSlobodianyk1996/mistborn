import { useCallback, useMemo, useState, type ReactNode } from 'react';
import type { Book } from '../domain/wheel';
import { SpoilerContext, isBook } from './index';
import { readSetting, writeSetting } from './storage';

/**
 * Holds the Reading progress (stored as `allomancy.readingProgress`; absent
 * until the Welcome screen is answered) and the reveals of this session,
 * which live only in memory.
 */
export function SpoilerProvider({ children }: { children: ReactNode }) {
  const [readingProgress, setProgressState] = useState<Book | null>(() =>
    readSetting('readingProgress', (v): v is Book | null => v === null || isBook(v), null),
  );
  const [revealed, setRevealed] = useState<ReadonlySet<string>>(() => new Set());

  const setReadingProgress = useCallback((book: Book) => {
    setProgressState(book);
    writeSetting('readingProgress', book);
  }, []);

  const reveal = useCallback((key: string) => {
    setRevealed((prev) => new Set(prev).add(key));
  }, []);

  const value = useMemo(
    () => ({ readingProgress, setReadingProgress, revealed, reveal }),
    [readingProgress, setReadingProgress, revealed, reveal],
  );
  return <SpoilerContext value={value}>{children}</SpoilerContext>;
}
