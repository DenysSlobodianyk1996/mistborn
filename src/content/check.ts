import { ARTS, BOOKS, GLOSSARY_CATEGORIES, LOCALES, POSITIONS, type Book, type Localized } from '../domain/wheel';
import { SEGMENT_RECORDS } from './data/segments';
import type { Fact, GlossaryEntryRecord, MetalRecord, SegmentRecord } from './types';

/**
 * The content check: structural and bilingual integrity of the bundled content.
 * Returns human-readable problems; an empty list means the content is valid.
 */
export function checkContent(segments: readonly SegmentRecord[]): string[] {
  const problems: string[] = [];
  const byId = new Map(segments.map((s) => [s.id, s]));

  if (segments.length !== 16) problems.push(`expected 16 Segments, found ${segments.length}`);
  if (byId.size !== segments.length) problems.push('Segment ids are not unique');

  for (const pos of POSITIONS) {
    const here = segments.filter(
      (s) => s.quarter === pos.quarter && s.ring === pos.ring && s.polarity === pos.polarity,
    );
    if (here.length !== 1) {
      problems.push(`${pos.quarter} ${pos.ring} ${pos.polarity}: expected 1 Segment, found ${here.length}`);
    }
    const shouldBeUnknown = pos.quarter === 'enhancement' && pos.ring === 'external';
    for (const s of here) {
      if ((s.kind === 'unknown') !== shouldBeUnknown) {
        problems.push(`${s.id}: only Enhancement External positions are Unknown slots (ADR-0002)`);
      }
    }
  }

  for (const s of segments) {
    if (!BOOKS.includes(s.firstBook)) problems.push(`${s.id}: invalid First book ${String(s.firstBook)}`);

    if (s.kind === 'metal') {
      for (const locale of LOCALES) {
        if (!s.name?.[locale]?.trim()) problems.push(`${s.id}: missing name in ${locale}`);
      }
      problems.push(...checkMetalFacts(s));
    }

    const pair = byId.get(s.pairId);
    if (!pair) {
      problems.push(`${s.id}: pair ${s.pairId} does not exist`);
    } else if (pair.pairId !== s.id) {
      problems.push(`${s.id}: pair ${s.pairId} is not symmetric (it pairs with ${pair.pairId})`);
    } else if (pair.quarter !== s.quarter || pair.ring !== s.ring || pair.polarity === s.polarity) {
      problems.push(`${s.id}: pair ${s.pairId} must share Quarter and Ring with the opposite Polarity`);
    }
  }

  return problems;
}

/** Every Art, Misting and example fact: both Locales, a valid First book, not before its Metal. */
function checkMetalFacts(m: MetalRecord): string[] {
  const problems: string[] = [];
  const checkBook = (what: string, book: Book) => {
    if (!BOOKS.includes(book)) problems.push(`${m.id}: ${what} has invalid First book ${String(book)}`);
    else if (BOOKS.includes(m.firstBook) && book < m.firstBook) {
      problems.push(`${m.id}: ${what} is revealed in Book ${book}, before the Metal (Book ${m.firstBook})`);
    }
  };
  const checkText = (what: string, text: Localized | undefined) => {
    for (const locale of LOCALES) {
      if (!text?.[locale]?.trim()) problems.push(`${m.id}: ${what} missing in ${locale}`);
    }
  };
  const checkFact = (what: string, fact: Fact<Localized> | undefined) => {
    if (!fact) {
      problems.push(`${m.id}: ${what} is missing`);
      return;
    }
    checkBook(what, fact.firstBook);
    if (fact.known) checkText(what, fact.value);
  };

  checkFact('Misting', m.misting);
  for (const art of ARTS) checkFact(art, m.arts?.[art]);
  if (m.arts?.allomancy && !m.arts.allomancy.known) {
    problems.push(`${m.id}: every Metal has a known Allomancy summary`);
  }
  if (m.example) {
    checkBook('example', m.example.firstBook);
    checkText('example', m.example.text);
  }
  return problems;
}

/**
 * The content check for Glossary entries: unique kebab-case ids, a valid
 * Glossary category, a First book on every entry and alias (an alias never
 * before its entry), title and definition in both Locales, `seeAlso` targets
 * that exist and link back (symmetric), Metal entries pointing at a Metal on the Wheel (not before it),
 * and at least one entry per Glossary category. Empty list = valid.
 */
export function checkGlossary(
  entries: readonly GlossaryEntryRecord[],
  segments: readonly SegmentRecord[] = SEGMENT_RECORDS,
): string[] {
  const problems: string[] = [];
  const ids = new Set(entries.map((e) => e.id));
  const seen = new Set<string>();

  for (const e of entries) {
    if (seen.has(e.id)) problems.push(`${e.id}: Glossary entry ids are not unique`);
    seen.add(e.id);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(e.id)) problems.push(`${e.id}: id must be kebab-case`);
    if (!GLOSSARY_CATEGORIES.includes(e.category)) problems.push(`${e.id}: unknown Glossary category ${String(e.category)}`);
    const bookOk = BOOKS.includes(e.firstBook);
    if (!bookOk) problems.push(`${e.id}: invalid First book ${String(e.firstBook)}`);

    for (const locale of LOCALES) {
      if (!e.title?.[locale]?.trim()) problems.push(`${e.id}: title missing in ${locale}`);
      if (!e.definition?.[locale]?.trim()) problems.push(`${e.id}: definition missing in ${locale}`);
    }

    (e.aliases ?? []).forEach((a, n) => {
      if (!BOOKS.includes(a.firstBook)) {
        problems.push(`${e.id}: alias ${n + 1} has invalid First book ${String(a.firstBook)}`);
      } else if (bookOk && a.firstBook < e.firstBook) {
        problems.push(`${e.id}: alias ${n + 1} is revealed in Book ${a.firstBook}, before the entry (Book ${e.firstBook})`);
      }
      for (const locale of LOCALES) {
        if (!a.text?.[locale]?.trim()) problems.push(`${e.id}: alias ${n + 1} missing in ${locale}`);
      }
    });

    for (const target of e.seeAlso ?? []) {
      if (target === e.id) problems.push(`${e.id}: seeAlso points at itself`);
      else if (!ids.has(target)) problems.push(`${e.id}: seeAlso target ${target} does not exist`);
      else if (!entries.some((t) => t.id === target && (t.seeAlso ?? []).includes(e.id))) {
        problems.push(`${e.id}: seeAlso target ${target} does not link back`);
      }
    }

    if (e.metalId !== undefined) {
      const metal = segments.find((s) => s.id === e.metalId);
      if (!metal || metal.kind !== 'metal') problems.push(`${e.id}: metalId ${e.metalId} is not a Metal on the Wheel`);
      else if (bookOk && e.firstBook < metal.firstBook) {
        problems.push(`${e.id}: entry is in Book ${e.firstBook}, before its Metal ${metal.id} (Book ${metal.firstBook})`);
      }
    } else if (e.category === 'metals') {
      problems.push(`${e.id}: entries in the Metals category need a metalId (the Metal the Wheel link opens)`);
    }
  }

  for (const category of GLOSSARY_CATEGORIES) {
    if (!entries.some((e) => e.category === category)) problems.push(`Glossary category ${category} has no entries`);
  }
  return problems;
}
