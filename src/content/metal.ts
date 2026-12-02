import { ARTS, LOCALES, type Art, type Book, type Locale, type Position } from '../domain/wheel';
import { ART_NAMES, POLARITY_NAMES, QUARTER_NAMES, RING_NAMES } from './data/axes';
import { SEGMENT_RECORDS } from './data/segments';
import type { MetalRecord } from './types';

/** One Art tab of the Metal detail, resolved for a Locale. */
export interface MetalArt {
  art: Art;
  name: string;
  firstBook: Book;
  /** Own-words summary; null when the trilogy does not reveal it. */
  summary: string | null;
}

/** A Metal as the Metal detail shows it, resolved for a Locale. */
export interface MetalDetail extends Position {
  id: string;
  firstBook: Book;
  name: string;
  /** The Metal's name in the other Locale (shown small). */
  otherName: string;
  /** The Misting's name; null when the trilogy does not name one. */
  misting: string | null;
  quarterName: string;
  ringName: string;
  polarityName: string;
  /** Allomancy, Feruchemy, Hemalurgy, in tab order. */
  arts: MetalArt[];
  example: { firstBook: Book; text: string } | null;
  pair: { id: string; name: string; polarityName: string };
  /** Neighbouring Metals in Wheel order, wrapping around. */
  prevId: string;
  nextId: string;
}

const METALS = SEGMENT_RECORDS.filter((r): r is MetalRecord => r.kind === 'metal');

/** The Metal detail for `id`, or null if `id` is not a Metal (unknown id or Unknown slot). */
export function getMetal(id: string, locale: Locale): MetalDetail | null {
  const i = METALS.findIndex((m) => m.id === id);
  const m = METALS[i];
  if (!m) return null;
  const pair = METALS.find((p) => p.id === m.pairId);
  if (!pair) return null;
  const at = (k: number) => METALS[(k + METALS.length) % METALS.length]!.id;
  const other = LOCALES.find((l) => l !== locale) ?? locale;

  return {
    id: m.id,
    firstBook: m.firstBook,
    quarter: m.quarter,
    ring: m.ring,
    polarity: m.polarity,
    name: m.name[locale],
    otherName: m.name[other],
    misting: m.misting.known ? m.misting.value[locale] : null,
    quarterName: QUARTER_NAMES[m.quarter][locale],
    ringName: RING_NAMES[m.ring][locale],
    polarityName: POLARITY_NAMES[m.polarity][locale],
    arts: ARTS.map((art) => {
      const fact = m.arts[art];
      return {
        art,
        name: ART_NAMES[art][locale],
        firstBook: fact.firstBook,
        summary: fact.known ? fact.value[locale] : null,
      };
    }),
    example: m.example ? { firstBook: m.example.firstBook, text: m.example.text[locale] } : null,
    pair: { id: pair.id, name: pair.name[locale], polarityName: POLARITY_NAMES[pair.polarity][locale] },
    prevId: at(i - 1),
    nextId: at(i + 1),
  };
}
