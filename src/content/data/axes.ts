import type { Art, Localized, Polarity, Quarter, Ring } from '../../domain/wheel';

/** Names of the three Arts. UA «Гемалургія» is provisional (not in the UA Book 2). */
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
  // Provisional UA term, not attested in the UA Source edition (see #6).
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
