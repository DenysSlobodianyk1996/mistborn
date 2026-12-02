import { describe, expect, it } from 'vitest';
import {
  checkGlossary,
  GLOSSARY_ENTRIES,
  getGlossary,
  NOTHING_REVEALED,
  type GlossaryEntryRecord,
  type GlossaryView,
} from './index';

/** A deep copy of the seed entries with one deliberate break applied. */
function broken(breakIt: (entries: GlossaryEntryRecord[]) => void): GlossaryEntryRecord[] {
  const copy = structuredClone(GLOSSARY_ENTRIES) as GlossaryEntryRecord[];
  breakIt(copy);
  return copy;
}
const entry = (entries: GlossaryEntryRecord[], id: string) => {
  const e = entries.find((x) => x.id === id);
  if (!e) throw new Error(`no entry ${id}`);
  return e;
};
const titles = (view: GlossaryView) => view.groups.flatMap((g) => g.entries.map((e) => e.title));
const groupTitles = (view: GlossaryView) => view.groups.map((g) => g.title);

describe('Glossary content check', () => {
  it('passes on the seed entries', () => {
    expect(checkGlossary(GLOSSARY_ENTRIES)).toEqual([]);
  });

  it('fails when an entry is missing a Locale', () => {
    const entries = broken((e) => {
      entry(e, 'kelsier').definition.en = ' ';
    });
    expect(checkGlossary(entries)).toContainEqual(expect.stringMatching(/kelsier.*definition.*en/));
  });

  it('fails on a First book outside 1–3', () => {
    const entries = broken((e) => {
      entry(e, 'mist').firstBook = 0 as never;
    });
    expect(checkGlossary(entries)).toContainEqual(expect.stringMatching(/mist.*First book/));
  });

  it('fails when an alias has no First book or comes before its entry', () => {
    const entries = broken((e) => {
      entry(e, 'kelsier').aliases![0]!.firstBook = 4 as never;
      entry(e, 'tensoon').aliases = [{ firstBook: 1, text: { uk: 'Пес', en: 'Hound' } }];
    });
    const problems = checkGlossary(entries);
    expect(problems).toContainEqual(expect.stringMatching(/kelsier.*alias.*First book/));
    expect(problems).toContainEqual(expect.stringMatching(/tensoon.*alias.*before/));
  });

  it('fails when a seeAlso target does not exist', () => {
    const entries = broken((e) => {
      entry(e, 'allomancy').seeAlso = ['no-such-entry'];
    });
    expect(checkGlossary(entries)).toContainEqual(expect.stringMatching(/allomancy.*no-such-entry/));
  });

  it('fails when a seeAlso link is one-way', () => {
    const entries = broken((e) => {
      entry(e, 'vin').seeAlso = [...(entry(e, 'vin').seeAlso ?? []), 'luthadel'];
    });
    expect(checkGlossary(entries)).toContainEqual(expect.stringMatching(/vin.*luthadel.*not.*back|luthadel.*vin/));
  });

  it('fails on duplicate ids', () => {
    const entries = broken((e) => {
      entry(e, 'vin').id = 'kelsier';
    });
    expect(checkGlossary(entries)).toContainEqual(expect.stringMatching(/kelsier.*unique|unique.*kelsier/));
  });

  it('fails when a Metal entry does not point at a Metal on the Wheel', () => {
    const entries = broken((e) => {
      entry(e, 'steel').metalId = 'unknown-push';
      entry(e, 'iron').metalId = undefined;
    });
    const problems = checkGlossary(entries);
    expect(problems).toContainEqual(expect.stringMatching(/steel.*unknown-push/));
    expect(problems).toContainEqual(expect.stringMatching(/iron.*Metal/));
  });

  it('fails when a Glossary category has no entry', () => {
    const entries = GLOSSARY_ENTRIES.filter((e) => e.category !== 'powers');
    expect(checkGlossary(entries)).toContainEqual(expect.stringMatching(/powers/));
  });
});

describe('Glossary entries', () => {
  // The EN glossary inventory of docs/content-catalogue.md (writing-group entries excluded).
  const INVENTORY: Record<string, string[]> = {
    magic: [
      'allomancy', 'allomantic-metals', 'allomantic-pulse', 'anchor', 'bronzepulse', 'burn', 'coppercloud',
      'extinguish', 'flare', 'ironpull', 'metalmind', 'pull', 'push', 'tap', 'riot', 'soothe', 'feruchemy',
      'feruchemist', 'hemalurgy', 'steel-inquisitor', 'mistsickness', 'hazekiller',
    ],
    mistings: ['misting', 'mistborn', 'coinshot', 'lurcher', 'thug', 'rioter', 'seeker', 'smoker', 'soother', 'tineye'],
    metals: [
      'iron', 'steel', 'tin', 'pewter', 'zinc', 'brass', 'copper', 'bronze', 'atium', 'malatium', 'gold',
      'electrum', 'aluminum', 'duralumin',
    ],
    people: [
      'alendi', 'allrianne', 'beldre', 'breeze', 'camon', 'cett', 'clubs', 'demoux', 'dockson', 'elend',
      'fatren', 'felt', 'goradel', 'hammond', 'hoid', 'janarle', 'jastes', 'kelsier', 'kwaan', 'lord-ruler',
      'mare', 'noorden', 'oreseur', 'penrod', 'quellion', 'reen', 'renoux', 'sazed', 'shan-elariel', 'spook',
      'straff', 'telden', 'tindwyl', 'vin', 'yeden', 'yomen',
    ],
    'kandra-terris': [
      'blessing', 'kandra', 'generations', 'haddek', 'homeland', 'kanpaar', 'melaan', 'tensoon', 'trustwarren',
      'synod', 'terris', 'tathingdwen', 'worldbringers', 'keeper',
    ],
    places: [
      'ashfalls', 'ashmounts', 'burnlands', 'canton', 'channerel', 'conventical-of-seran', 'deepness', 'dominance',
      'fadrex', 'final-empire', 'khlennium', 'koloss', 'kredik-shaw', 'luthadel', 'mist', 'mistwraith',
      'new-empire', 'pits-of-hathsin', 'siege-of-luthadel', 'skaa', 'steel-ministry', 'storage-cavern', 'urteau',
      'well-of-ascension', 'collapse', 'ascension',
    ],
    powers: ['preservation', 'ruin'],
  };

  it.each(Object.entries(INVENTORY))('cover the %s inventory', (category, ids) => {
    const missing = ids.filter((id) => !GLOSSARY_ENTRIES.some((e) => e.id === id && e.category === category));
    expect(missing).toEqual([]);
  });

  it('veil spoiler-sensitive aliases until their Book', () => {
    const aliasBook = (id: string, en: string) =>
      GLOSSARY_ENTRIES.find((e) => e.id === id)?.aliases?.find((a) => a.text.en === en)?.firstBook;
    expect(aliasBook('lord-ruler', 'Rashek')).toBe(1);
    expect(aliasBook('sazed', 'Hero of Ages')).toBe(3);
    expect(aliasBook('cett', 'Ashweather')).toBe(2);
  });
});

describe('getGlossary', () => {
  it('groups by Glossary category by default, in category order, titles sorted', () => {
    const view = getGlossary('en');
    expect(groupTitles(view)).toEqual([
      'Magic',
      'Mistings',
      'Metals',
      'People',
      'Kandra & Terris',
      'Places & World',
      'Powers',
    ]);
    const people = view.groups.find((g) => g.title === 'People')!;
    expect(people.entries.map((e) => e.title)).toEqual([...people.entries.map((e) => e.title)].sort());
    expect(people.entries.map((e) => e.title)).toContain('Kelsier');
  });

  it('groups by First book', () => {
    const view = getGlossary('uk', 3, NOTHING_REVEALED, { grouping: 'book' });
    expect(groupTitles(view)).toEqual(['Книга 1', 'Книга 2', 'Книга 3']);
    expect(view.groups[2]!.entries.map((e) => e.title)).toContain('Гемалургія');
  });

  it('groups A–Я by first letter in the Locale, veiled entries last under · · ·', () => {
    const view = getGlossary('uk', 1, NOTHING_REVEALED, { grouping: 'letter' });
    const keys = groupTitles(view);
    expect(keys.at(-1)).toBe('· · ·');
    expect(keys.slice(0, -1)).toEqual([...keys.slice(0, -1)].sort((a, b) => a.localeCompare(b, 'uk')));
    expect(view.groups.find((g) => g.title === 'К')!.entries.map((e) => e.title)).toContain('Кельсі');
    expect(view.groups.at(-1)!.entries.every((e) => e.veiled)).toBe(true);
  });

  it('veils entries beyond the Reading progress: no title, definition, aliases or links', () => {
    const view = getGlossary('en', 1);
    const veiled = view.groups.flatMap((g) => g.entries).filter((e) => e.veiled);
    expect(veiled.map((e) => e.id).sort()).toContain('preservation');
    for (const e of veiled) {
      expect(e).toMatchObject({ title: null, definition: null, aliases: [], seeAlso: [], metalId: null });
      expect(e.hidden).toEqual({ firstBook: e.firstBook, key: `glossary/${e.id}` });
    }
    expect(titles(view)).not.toContain('Preservation');
  });

  it('unveils an entry once its key is revealed', () => {
    const view = getGlossary('en', 1, new Set(['glossary/preservation']));
    expect(titles(view)).toContain('Preservation');
  });

  it('veils a spoiler alias of a visible entry', () => {
    const sazed = getGlossary('en', 1).groups.flatMap((g) => g.entries).find((e) => e.id === 'sazed')!;
    expect(sazed.title).toBe('Sazed');
    const hiddenAlias = sazed.aliases.find((a) => a.hidden);
    expect(hiddenAlias).toMatchObject({ text: null, hidden: { firstBook: 3 } });
  });

  it('veils a seeAlso link whose target is beyond the Reading progress', () => {
    const feruchemy = getGlossary('en', 2).groups.flatMap((g) => g.entries).find((e) => e.id === 'feruchemy')!;
    const hemalurgy = feruchemy.seeAlso.find((s) => s.id === 'hemalurgy')!;
    expect(hemalurgy).toMatchObject({ title: null, hidden: { firstBook: 3, key: 'glossary/hemalurgy' } });
  });

  describe('search', () => {
    it('finds an entry by alias: "Kell" finds Kelsier, "Ham" finds Hammond', () => {
      expect(titles(getGlossary('en', 3, NOTHING_REVEALED, { query: 'Kell' }))).toEqual(['Kelsier']);
      expect(titles(getGlossary('en', 3, NOTHING_REVEALED, { query: 'ham' }))).toContain('Hammond');
      expect(titles(getGlossary('uk', 3, NOTHING_REVEALED, { query: 'кел' }))).toContain('Кельсі');
    });

    it('matches definitions in the current Locale only', () => {
      expect(titles(getGlossary('uk', 3, NOTHING_REVEALED, { query: 'Survivor' }))).toEqual([]);
      expect(titles(getGlossary('en', 3, NOTHING_REVEALED, { query: 'thieving crew' }))).toContain('Kelsier');
    });

    it('ignores apostrophe variants', () => {
      expect(titles(getGlossary('uk', 3, NOTHING_REVEALED, { query: "п'ютеромʼяз" }))).toContain('Громило');
      expect(titles(getGlossary('uk', 3, NOTHING_REVEALED, { query: 'пʼютер' }))).toContain("П'ютер");
    });

    it('never matches a veiled entry or a veiled alias', () => {
      expect(getGlossary('en', 1, NOTHING_REVEALED, { query: 'Preservation' }).groups).toEqual([]);
      expect(getGlossary('en', 1, NOTHING_REVEALED, { query: 'Hero of Ages' }).groups).toEqual([]);
      expect(titles(getGlossary('en', 3, NOTHING_REVEALED, { query: 'Hero of Ages' }))).toContain('Sazed');
    });
  });
});
