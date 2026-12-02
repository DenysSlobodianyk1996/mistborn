import { LOCALES, type Locale } from '../domain/wheel';

/**
 * Interface strings per Locale (typed dictionary, ADR-0003). Content (Metal
 * names, axis names, descriptions) lives in the Content module, not here.
 * `satisfies Record<Locale, Strings>` makes a missing EN or UA key a type error.
 */
const uk = {
  appTitle: 'Коло Алломантії',
  updateAvailable: 'Доступна нова версія',
  updateApply: 'Оновити',
  updateLater: 'Пізніше',
  wheelHint: 'Торкніться металу, щоб дізнатися більше',
  wheelLabel: 'Коло Алломантії: 16 металів у чотирьох чвертях',
  unknownSlot: 'Невідомий метал (замкнено)',
  legendLabel: 'Легенда',
  legendInternal: 'Внутрішні — на себе',
  legendExternal: 'Зовнішні — на світ',
  legendPair: 'Сусіди в кільці — пара: притягальний і штовхальний',
  navLabel: 'Розділи',
  navWheel: 'Коло',
  navGlossary: 'Словник',
  navSettings: 'Налаштування',
  comingSoon: 'Цей розділ ще в роботі.',
  localeLabel: 'Мова',
  backToWheel: 'Коло',
  prevMetal: 'Попередній метал',
  nextMetal: 'Наступний метал',
  artsLabel: 'Мистецтва',
  notRevealed: 'У трилогії не розкрито',
  mistingNotNamed: 'Імлистого в трилогії не названо',
  pairLabel: 'Пара',
  inBook: 'У книзі',
};

export type Strings = typeof uk;

const en: Strings = {
  appTitle: 'Allomancy Wheel',
  updateAvailable: 'A new version is ready',
  updateApply: 'Update',
  updateLater: 'Later',
  wheelHint: 'Tap a metal to learn more',
  wheelLabel: 'Allomancy Wheel: 16 metals in four quarters',
  unknownSlot: 'Unknown metal (locked)',
  legendLabel: 'Legend',
  legendInternal: 'Internal: act on yourself',
  legendExternal: 'External: act on the world',
  legendPair: 'Neighbours in a ring are a pair: Pull and Push',
  navLabel: 'Sections',
  navWheel: 'Wheel',
  navGlossary: 'Glossary',
  navSettings: 'Settings',
  comingSoon: 'This section is on its way.',
  localeLabel: 'Language',
  backToWheel: 'Wheel',
  prevMetal: 'Previous metal',
  nextMetal: 'Next metal',
  artsLabel: 'Arts',
  notRevealed: 'Not revealed in the trilogy',
  mistingNotNamed: 'Misting not named in the trilogy',
  pairLabel: 'Pair',
  inBook: 'In Book',
};

export const STRINGS = { uk, en } satisfies Record<Locale, Strings>;

/** Each Locale's own name on the Locale switch, the same in every Locale. */
export const LOCALE_NAMES = { uk: 'УКР', en: 'EN' } satisfies Record<Locale, string>;

/**
 * Every interface string key exists, non-blank, in every Locale. Returns one
 * message per gap (empty = valid). The `Strings` type catches gaps at compile
 * time; this is the runtime guard `npm run check` runs.
 */
export function checkStrings(dictionary: Partial<Record<string, Record<string, string>>>): string[] {
  const keys = [...new Set(LOCALES.flatMap((l) => Object.keys(dictionary[l] ?? {})))].sort();
  return keys.flatMap((key) =>
    LOCALES.filter((l) => !dictionary[l]?.[key]?.trim()).map((l) => `${key}: missing ${l}`),
  );
}
