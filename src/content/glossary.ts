import { GLOSSARY_CATEGORIES, type Book, type GlossaryCategory, type Grouping, type Locale } from '../domain/wheel';
import { BOOK_LABEL, GLOSSARY_CATEGORY_NAMES } from './data/axes';
import { GLOSSARY_ENTRIES } from './data/glossary';
import { hide, NOTHING_REVEALED, type HiddenFact, type Revealed } from './spoilers';
import type { GlossaryEntryRecord } from './types';

/** A Glossary entry resolved for a Locale and Reading progress. Veiled entries carry only their category and First book. */
export interface GlossaryEntry {
  id: string;
  category: GlossaryCategory;
  firstBook: Book;
  veiled: boolean;
  /** What to reveal to unveil the entry; null unless veiled. */
  hidden: HiddenFact | null;
  /** Null while veiled. */
  title: string | null;
  definition: string | null;
  /** Each alias's text is null while it is a Hidden fact. Empty while the entry is veiled. */
  aliases: { text: string | null; hidden: HiddenFact | null }[];
  /** Cross-links; a target beyond the Reading progress has a null title. Empty while veiled. */
  seeAlso: { id: string; title: string | null; hidden: HiddenFact | null }[];
  /** The Metal the Wheel link opens (Metal entries); null otherwise or while veiled. */
  metalId: string | null;
}

export interface GlossaryGroup {
  /** Stable within a Grouping: the category id, the Book number, or the letter. */
  key: string;
  title: string;
  /** Set for category groups (drives the accent colour). */
  category: GlossaryCategory | null;
  entries: GlossaryEntry[];
}

export interface GlossaryView {
  groups: GlossaryGroup[];
}

export interface GlossaryOptions {
  grouping?: Grouping;
  /** Instant search over titles, visible aliases and definitions in the Locale. Veiled content never matches. */
  query?: string;
}

/** The title of the A–Я / A–Z group that collects veiled entries (their first letter would be a spoiler). */
export const VEILED_GROUP = '· · ·';

/** Hidden-fact keys for Glossary entries: `glossary/<id>`, aliases `glossary/<id>/alias/<n>` (no clash with Metal ids). */
const entryKey = (id: string) => `glossary/${id}`;
const aliasKey = (id: string, n: number) => `${entryKey(id)}/alias/${n}`;

/**
 * The Glossary for a Locale: entries filtered by `query`, arranged by
 * `grouping` (default: Glossary category). Entries and aliases beyond the
 * Reading progress come back veiled unless revealed; revealing an entry also
 * reveals its aliases from the same Book. Empty groups are left out.
 */
export function getGlossary(
  locale: Locale,
  readingProgress: Book = 3,
  revealed: Revealed = NOTHING_REVEALED,
  { grouping = 'category', query = '' }: GlossaryOptions = {},
): GlossaryView {
  const needle = normalize(query);
  const entries = GLOSSARY_ENTRIES.map((r) => resolve(r, locale, readingProgress, revealed)).filter(
    (e) => !needle || matches(e, needle),
  );
  const collator = new Intl.Collator(locale);
  const keyOf = (e: GlossaryEntry): string =>
    grouping === 'book'
      ? String(e.firstBook)
      : grouping === 'letter'
        ? (e.title?.charAt(0).toLocaleUpperCase(locale) ?? VEILED_GROUP)
        : e.category;

  const byKey = new Map<string, GlossaryEntry[]>();
  for (const e of entries) byKey.set(keyOf(e), [...(byKey.get(keyOf(e)) ?? []), e]);

  const keys = [...byKey.keys()];
  if (grouping === 'category') {
    keys.sort((a, b) => GLOSSARY_CATEGORIES.indexOf(a as GlossaryCategory) - GLOSSARY_CATEGORIES.indexOf(b as GlossaryCategory));
  } else if (grouping === 'book') {
    keys.sort();
  } else {
    keys.sort((a, b) => (a === VEILED_GROUP ? 1 : b === VEILED_GROUP ? -1 : collator.compare(a, b)));
  }

  return {
    groups: keys.map((key) => ({
      key,
      title:
        grouping === 'category'
          ? GLOSSARY_CATEGORY_NAMES[key as GlossaryCategory][locale]
          : grouping === 'book'
            ? `${BOOK_LABEL[locale]} ${key}`
            : key,
      category: grouping === 'category' ? (key as GlossaryCategory) : null,
      // Visible entries A–Z; veiled ones after them by Book, so their place doesn't hint at a title.
      entries: [...byKey.get(key)!].sort((a, b) =>
        a.title !== null && b.title !== null
          ? collator.compare(a.title, b.title)
          : a.title !== null
            ? -1
            : b.title !== null
              ? 1
              : a.firstBook - b.firstBook || a.id.localeCompare(b.id),
      ),
    })),
  };
}

/** One entry by id (deep link `/glossary/:id`), or null for an unknown id. */
export function getGlossaryEntry(
  id: string,
  locale: Locale,
  readingProgress: Book = 3,
  revealed: Revealed = NOTHING_REVEALED,
): GlossaryEntry | null {
  const r = GLOSSARY_ENTRIES.find((e) => e.id === id);
  return r ? resolve(r, locale, readingProgress, revealed) : null;
}

function resolve(r: GlossaryEntryRecord, locale: Locale, progress: Book, revealed: Revealed): GlossaryEntry {
  const hidden = hide(r.firstBook, entryKey(r.id), progress, revealed);
  const base = { id: r.id, category: r.category, firstBook: r.firstBook, veiled: hidden !== null, hidden };
  if (hidden) return { ...base, title: null, definition: null, aliases: [], seeAlso: [], metalId: null };
  return {
    ...base,
    title: r.title[locale],
    definition: r.definition[locale],
    aliases: (r.aliases ?? []).map((a, n) => {
      const aHidden = hide(a.firstBook, a.firstBook <= r.firstBook ? entryKey(r.id) : aliasKey(r.id, n), progress, revealed);
      return { text: aHidden ? null : a.text[locale], hidden: aHidden };
    }),
    seeAlso: (r.seeAlso ?? []).flatMap((id) => {
      const target = GLOSSARY_ENTRIES.find((e) => e.id === id);
      if (!target) return [];
      const tHidden = hide(target.firstBook, entryKey(id), progress, revealed);
      return [{ id, title: tHidden ? null : target.title[locale], hidden: tHidden }];
    }),
    metalId: r.metalId ?? null,
  };
}

/** Case-insensitive, with every apostrophe variant (' ʼ ’ `) treated alike. */
function normalize(text: string): string {
  return text.trim().toLocaleLowerCase().replace(/['ʼ’`]/g, "'");
}

function matches(e: GlossaryEntry, needle: string): boolean {
  if (e.veiled) return false;
  const haystack = [e.title, e.definition, ...e.aliases.map((a) => a.text)];
  return haystack.some((text) => text !== null && normalize(text).includes(needle));
}
