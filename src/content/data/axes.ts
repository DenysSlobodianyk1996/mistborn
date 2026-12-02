import type { Art, Book, GlossaryCategory, Localized, Polarity, Quarter, Ring } from '../../domain/wheel';

/** Names of the three Arts. UA «Гемалургія» is a translator's choice (not in the UA Book 2; final per #6). */
export const ART_NAMES: Record<Art, Localized> = {
  allomancy: { uk: 'Алломантія', en: 'Allomancy' },
  feruchemy: { uk: 'Ферухімія', en: 'Feruchemy' },
  hemalurgy: { uk: 'Гемалургія', en: 'Hemalurgy' },
};

/** Names of the Wheel's axes. UA terms from the UA Source edition. */
export const QUARTER_NAMES: Record<Quarter, Localized> = {
  physical: { uk: 'Фізичні', en: 'Physical' },
  mental: { uk: 'Ментальні', en: 'Mental' },
  temporal: { uk: 'Часові', en: 'Temporal' },
  // Translator's choice, not in the UA Source edition (final per #6).
  enhancement: { uk: 'Підсилювальні', en: 'Enhancement' },
};

export const RING_NAMES: Record<Ring, Localized> = {
  internal: { uk: 'Внутрішні', en: 'Internal' },
  external: { uk: 'Зовнішні', en: 'External' },
};

export const POLARITY_NAMES: Record<Polarity, Localized> = {
  pull: { uk: 'притягальний', en: 'Pull' },
  push: { uk: 'штовхальний', en: 'Push' },
};

/** The trilogy's titles. UA titles confirmed by the owner (#6); Book 2 from the UA Source edition. */
export const BOOK_TITLES: Record<Book, Localized> = {
  1: { uk: 'Остання Імперія', en: 'The Final Empire' },
  2: { uk: 'Джерело Вознесіння', en: 'The Well of Ascension' },
  3: { uk: 'Герой Віків', en: 'The Hero of Ages' },
};

/** Names of the Glossary categories (GLOSSARY.md). UA names follow the approved design (Glossary.dc.html). */
export const GLOSSARY_CATEGORY_NAMES: Record<GlossaryCategory, Localized> = {
  magic: { uk: 'Магія', en: 'Magic' },
  mistings: { uk: 'Імлисті', en: 'Mistings' },
  metals: { uk: 'Метали', en: 'Metals' },
  people: { uk: 'Люди', en: 'People' },
  'kandra-terris': { uk: 'Кандра та Террис', en: 'Kandra & Terris' },
  places: { uk: 'Місця та світ', en: 'Places & World' },
  powers: { uk: 'Сили', en: 'Powers' },
};

/** "Book N" group titles in the Glossary's First-book Grouping. */
export const BOOK_LABEL: Localized = { uk: 'Книга', en: 'Book' };
