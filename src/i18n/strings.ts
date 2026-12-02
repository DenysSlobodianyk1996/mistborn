import type { Locale } from '../domain/wheel';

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
};

export const STRINGS = { uk, en } satisfies Record<Locale, Strings>;
