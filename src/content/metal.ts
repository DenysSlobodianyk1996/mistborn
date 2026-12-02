import { ARTS, LOCALES, type Art, type Book, type Locale, type Position } from '../domain/wheel';
import { ART_NAMES, POLARITY_NAMES, QUARTER_NAMES, RING_NAMES } from './data/axes';
import { SEGMENT_RECORDS } from './data/segments';
import { NOTHING_REVEALED, factKey, hide, type HiddenFact, type Revealed } from './spoilers';
import type { MetalRecord } from './types';

/** One Art tab of the Metal detail, resolved for a Locale. */
export interface MetalArt {
  art: Art;
  name: string;
  firstBook: Book;
  /** Own-words summary; null when the trilogy does not reveal it, or while hidden. */
  summary: string | null;
  /** Set while this Art is a Hidden fact (e.g. Hemalurgy before Book 3). */
  hidden: HiddenFact | null;
}

/** A Metal as the Metal detail shows it, resolved for a Locale. */
export interface MetalDetail extends Position {
  id: string;
  firstBook: Book;
  /** The whole Metal is beyond the Reading progress and not revealed: only its place on the Wheel shows. */
  veiled: boolean;
  /** What to reveal to unveil the Metal; null unless veiled. */
  hidden: HiddenFact | null;
  /** Null while veiled. */
  name: string | null;
  /** The Metal's name in the other Locale (shown small); null while veiled. */
  otherName: string | null;
  /** The Misting's name; null when the trilogy does not name one, or while hidden. */
  misting: string | null;
  mistingHidden: HiddenFact | null;
  quarterName: string;
  ringName: string;
  polarityName: string;
  /** Allomancy, Feruchemy, Hemalurgy, in tab order. */
  arts: MetalArt[];
  example: { firstBook: Book; text: string | null; hidden: HiddenFact | null } | null;
  /** The pair's name is null while that Metal is veiled. */
  pair: { id: string; name: string | null; polarityName: string };
  /** Neighbouring Metals in Wheel order, wrapping around. */
  prevId: string;
  nextId: string;
}

const METALS = SEGMENT_RECORDS.filter((r): r is MetalRecord => r.kind === 'metal');

/**
 * The Metal detail for `id`, or null if `id` is not a Metal (unknown id or
 * Unknown slot). Facts beyond the Reading progress (default: all three Books)
 * come back stripped, with a HiddenFact to reveal, unless already `revealed`.
 * Revealing the Metal also reveals its facts from the same Book.
 */
export function getMetal(
  id: string,
  locale: Locale,
  readingProgress: Book = 3,
  revealed: Revealed = NOTHING_REVEALED,
): MetalDetail | null {
  const i = METALS.findIndex((m) => m.id === id);
  const m = METALS[i];
  if (!m) return null;
  const pair = METALS.find((p) => p.id === m.pairId);
  if (!pair) return null;
  const at = (k: number) => METALS[(k + METALS.length) % METALS.length]!.id;
  const other = LOCALES.find((l) => l !== locale) ?? locale;
  const metalHidden = hide(m.firstBook, factKey(m.id), readingProgress, revealed);
  const hidePart = (firstBook: Book, part: string) =>
    metalHidden ??
    hide(firstBook, firstBook <= m.firstBook ? factKey(m.id) : factKey(m.id, part), readingProgress, revealed);
  const mistingHidden = hidePart(m.misting.firstBook, 'misting');
  const exampleHidden = m.example ? hidePart(m.example.firstBook, 'example') : null;
  const pairHidden = hide(pair.firstBook, factKey(pair.id), readingProgress, revealed);

  return {
    id: m.id,
    firstBook: m.firstBook,
    veiled: metalHidden !== null,
    hidden: metalHidden,
    quarter: m.quarter,
    ring: m.ring,
    polarity: m.polarity,
    name: metalHidden ? null : m.name[locale],
    otherName: metalHidden ? null : m.name[other],
    misting: m.misting.known && !mistingHidden ? m.misting.value[locale] : null,
    mistingHidden,
    quarterName: QUARTER_NAMES[m.quarter][locale],
    ringName: RING_NAMES[m.ring][locale],
    polarityName: POLARITY_NAMES[m.polarity][locale],
    arts: ARTS.map((art) => {
      const fact = m.arts[art];
      const hidden = hidePart(fact.firstBook, art);
      return {
        art,
        name: ART_NAMES[art][locale],
        firstBook: fact.firstBook,
        summary: fact.known && !hidden ? fact.value[locale] : null,
        hidden,
      };
    }),
    example: m.example
      ? { firstBook: m.example.firstBook, text: exampleHidden ? null : m.example.text[locale], hidden: exampleHidden }
      : null,
    pair: {
      id: pair.id,
      name: pairHidden ? null : pair.name[locale],
      polarityName: POLARITY_NAMES[pair.polarity][locale],
    },
    prevId: at(i - 1),
    nextId: at(i + 1),
  };
}
