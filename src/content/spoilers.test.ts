import { describe, expect, it } from 'vitest';
import { getBooks, getMetal, getWheel } from './index';

describe('getBooks', () => {
  it('lists the trilogy by Book in each Locale', () => {
    expect(getBooks('uk')).toEqual([
      { book: 1, title: 'Остання Імперія' },
      { book: 2, title: 'Джерело Вознесіння' },
      { book: 3, title: 'Герой Віків' },
    ]);
    expect(getBooks('en').map((b) => b.title)).toEqual(['The Final Empire', 'The Well of Ascension', 'The Hero of Ages']);
  });
});

const veiledIds = (progress: 1 | 2 | 3) =>
  getWheel('en', progress)
    .segments.filter((s) => s.veiled)
    .map((s) => s.id)
    .sort();

describe('spoiler filter: the Wheel per Book', () => {
  it('veils the Book 2 Metals for a reader of Book 1, without their names', () => {
    expect(veiledIds(1)).toEqual(['aluminum', 'duralumin', 'electrum']);
    const aluminum = getWheel('uk', 1).segments.find((s) => s.id === 'aluminum');
    expect(aluminum).toMatchObject({ kind: 'metal', veiled: true, name: null, hidden: { firstBook: 2 } });
  });

  it('veils nothing for readers of Book 2 or all three', () => {
    expect(veiledIds(2)).toEqual([]);
    expect(veiledIds(3)).toEqual([]);
  });

  it('defaults to all three Books read', () => {
    expect(getWheel('en').segments.some((s) => s.veiled)).toBe(false);
  });

  it('never veils Unknown slots: they are locked and nameless anyway', () => {
    const unknown = getWheel('en', 1).segments.filter((s) => s.kind === 'unknown');
    expect(unknown.map((s) => s.veiled)).toEqual([false, false]);
  });

  it('shows a revealed Metal by name', () => {
    const veiled = getWheel('en', 1).segments.find((s) => s.id === 'electrum');
    const key = veiled?.hidden?.key ?? '';
    const revealed = getWheel('en', 1, new Set([key])).segments.find((s) => s.id === 'electrum');
    expect(revealed).toMatchObject({ veiled: false, name: 'Electrum', hidden: null });
  });
});

describe('spoiler filter: the Metal detail per Book', () => {
  const art = (id: string, a: string, progress: 1 | 2 | 3, revealed?: Set<string>) =>
    getMetal(id, 'en', progress, revealed)?.arts.find((x) => x.art === a);

  it('veils a Book 2 Metal for a reader of Book 1: no name, Misting or Arts', () => {
    const aluminum = getMetal('aluminum', 'en', 1);
    expect(aluminum).toMatchObject({ veiled: true, name: null, otherName: null, misting: null, hidden: { firstBook: 2 } });
    expect(aluminum?.arts.every((a) => a.summary === null && a.hidden !== null)).toBe(true);
    expect(aluminum).toMatchObject({ quarterName: 'Enhancement', ringName: 'Internal', polarityName: 'Pull' });
  });

  it('veils Hemalurgy before Book 3 and shows it after', () => {
    expect(art('steel', 'hemalurgy', 1)).toMatchObject({ summary: null, hidden: { firstBook: 3 } });
    expect(art('steel', 'hemalurgy', 2)).toMatchObject({ summary: null, hidden: { firstBook: 3 } });
    expect(art('steel', 'hemalurgy', 3)?.hidden).toBeNull();
    expect(art('steel', 'hemalurgy', 3)?.summary).toMatch(/Steals/);
  });

  it('veils each fact by its own First book', () => {
    expect(art('steel', 'allomancy', 1)?.hidden).toBeNull();
    expect(art('steel', 'feruchemy', 1)).toMatchObject({ summary: null, hidden: { firstBook: 2 } });
    expect(art('steel', 'feruchemy', 2)).toMatchObject({ hidden: null });
  });

  it('veils a Misting first named in a later Book', () => {
    expect(getMetal('electrum', 'en', 2)).toMatchObject({ misting: null, mistingHidden: { firstBook: 3 } });
    expect(getMetal('steel', 'en', 1)).toMatchObject({ misting: 'Coinshot', mistingHidden: null });
  });

  it('veils the name of a paired Metal from a later Book', () => {
    expect(getMetal('gold', 'en', 1)?.pair).toMatchObject({ id: 'electrum', name: null });
    expect(getMetal('gold', 'en', 2)?.pair).toMatchObject({ name: 'Electrum' });
  });

  it('shows a revealed fact, and only that fact', () => {
    const key = art('steel', 'hemalurgy', 1)?.hidden?.key ?? '';
    expect(art('steel', 'hemalurgy', 1, new Set([key]))?.summary).toMatch(/Steals/);
    expect(art('iron', 'hemalurgy', 1, new Set([key]))?.summary).toBeNull();
  });

  it('veils the book example by its First book', () => {
    expect(getMetal('steel', 'en', 1)?.example).toMatchObject({ hidden: null });
    expect(getMetal('steel', 'en', 1)?.example?.text).toBeTruthy();
  });

  it('unveils a revealed Metal with its same-Book facts, while later facts stay hidden', () => {
    const key = getMetal('aluminum', 'en', 1)?.hidden?.key ?? '';
    const aluminum = getMetal('aluminum', 'en', 1, new Set([key]));
    expect(aluminum).toMatchObject({ veiled: false, name: 'Aluminum', hidden: null });
    expect(aluminum?.arts.find((a) => a.art === 'allomancy')?.summary).not.toBeNull();
    expect(aluminum?.arts.find((a) => a.art === 'hemalurgy')?.hidden).toMatchObject({ firstBook: 3 });
  });
});
