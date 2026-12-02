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
  localeLabel: 'Мова',
  backToWheel: 'Коло',
  prevMetal: 'Попередній метал',
  nextMetal: 'Наступний метал',
  artsLabel: 'Мистецтва',
  notRevealed: 'У трилогії не розкрито',
  mistingNotNamed: 'Імлистого в трилогії не названо',
  pairLabel: 'Пара',
  inBook: 'У книзі',
  bookShort: 'книга',
  welcomeTagline: 'Неофіційний фанатський довідник до трилогії Брендона Сандерсона «З-імли-народжені».',
  progressQuestion: 'Скільки книг ви вже прочитали?',
  progressOne: 'Лише першу',
  progressTwo: 'Дві книги',
  progressThree: 'Усі три',
  progressBook: 'Книга',
  welcomeNote: 'Факти з пізніших книг сховаються в імлі — їх можна відкрити дотиком. Змінити вибір можна в Налаштуваннях.',
  welcomeEnter: 'Увійти в імлу',
  progressChip1: 'Прочитано: книга 1',
  progressChip2: 'Прочитано: книги 1–2',
  progressChip3: 'Прочитано: усі 3 книги',
  hiddenTitle: 'Сховано в імлі',
  hiddenMetalIn: 'Цей метал з’являється в книзі',
  hiddenFactIn: 'Це розкривається в книзі',
  hiddenNote: 'Ви позначили, що прочитали менше.',
  showSpoiler: 'Показати спойлер',
  settingsNote: 'Відкриті спойлери забуваються, щойно ви закриєте застосунок.',
  aboutTitle: 'Про застосунок',
  aboutDisclaimer:
    'Неофіційний фанатський проєкт. Його не створювали, не схвалювали й не підтримують Брендон Сандерсон, Dragonsteel чи видавці книжок.',
  aboutCreditsTitle: 'Автори та джерела',
  aboutAuthor: 'Світ «З-імли-народжених», його магія та назви — творіння Брендона Сандерсона. © Dragonsteel, LLC.',
  aboutSourceUk: '«Джерело Вознесіння», Артвидавництво «Небо», Київ, 2024. Переклад: Олексій Чупа.',
  aboutSourceEn: '«The Hero of Ages», Gollancz, Лондон, 2010.',
  aboutOwnWords:
    'Усі тексти переказано власними словами; Коло й символи металів намальовано заново. Жодних сканів книжок.',
  aboutBooksTitle: 'Книги трилогії',
  glossarySearchLabel: 'Пошук у словнику',
  glossarySearchPlaceholder: 'Пошук: імена, місця, терміни',
  groupingLabel: 'Групування',
  groupingCategory: 'Категорії',
  groupingBook: 'Книга',
  groupingLetter: 'А–Я',
  glossaryEmpty: 'Нічого не знайдено в імлі.',
  glossaryAliases: 'Також:',
  glossarySeeAlso: 'Дивіться також:',
  glossaryOnWheel: 'Показати на Колі',
  bookBadge: 'КН.',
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
  localeLabel: 'Language',
  backToWheel: 'Wheel',
  prevMetal: 'Previous metal',
  nextMetal: 'Next metal',
  artsLabel: 'Arts',
  notRevealed: 'Not revealed in the trilogy',
  mistingNotNamed: 'Misting not named in the trilogy',
  pairLabel: 'Pair',
  inBook: 'In Book',
  bookShort: 'Book',
  welcomeTagline: 'An unofficial fan reference to Brandon Sanderson’s Mistborn trilogy.',
  progressQuestion: 'How many books have you read?',
  progressOne: 'Just the first',
  progressTwo: 'Two books',
  progressThree: 'All three',
  progressBook: 'Book',
  welcomeNote: 'Facts from later books hide in the mist; a tap reveals them. You can change this in Settings.',
  welcomeEnter: 'Enter the mist',
  progressChip1: 'Read: Book 1',
  progressChip2: 'Read: Books 1–2',
  progressChip3: 'Read: all 3 books',
  hiddenTitle: 'Hidden in the mist',
  hiddenMetalIn: 'This metal appears in Book',
  hiddenFactIn: 'This is revealed in Book',
  hiddenNote: 'You said you have read fewer books.',
  showSpoiler: 'Show spoiler',
  settingsNote: 'Revealed spoilers are forgotten once you close the app.',
  aboutTitle: 'About',
  aboutDisclaimer:
    'Unofficial fan project. Not made, endorsed or supported by Brandon Sanderson, Dragonsteel or the books’ publishers.',
  aboutCreditsTitle: 'Credits and sources',
  aboutAuthor: 'The world of Mistborn, its magic and its names are the creation of Brandon Sanderson. © Dragonsteel, LLC.',
  aboutSourceUk: 'Джерело Вознесіння (The Well of Ascension, Ukrainian edition), Nebo, Kyiv, 2024. Translated by Oleksii Chupa.',
  aboutSourceEn: 'The Hero of Ages, Gollancz, London, 2010.',
  aboutOwnWords: 'All text is retold in our own words; the Wheel and metal symbols are our own drawings. No book scans.',
  aboutBooksTitle: 'Books of the trilogy',
  glossarySearchLabel: 'Search the glossary',
  glossarySearchPlaceholder: 'Search: names, places, terms',
  groupingLabel: 'Grouping',
  groupingCategory: 'Categories',
  groupingBook: 'Book',
  groupingLetter: 'A–Z',
  glossaryEmpty: 'Nothing found in the mist.',
  glossaryAliases: 'Also:',
  glossarySeeAlso: 'See also:',
  glossaryOnWheel: 'Show on the Wheel',
  bookBadge: 'BK.',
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
