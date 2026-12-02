import type { SegmentRecord } from '../types';

/**
 * The 16 Segments of the Wheel (ADR-0002). Facts only, from
 * docs/content-catalogue.md; names are the Source editions' vocabulary.
 * UA names marked provisional in the catalogue (Електрум, Дюралюміній) follow
 * the approved design until #6 verifies them.
 *
 * Order: Quarter clockwise from the top, Internal before External, Pull before Push.
 */
export const SEGMENT_RECORDS: readonly SegmentRecord[] = [
  // Physical
  { kind: 'metal', id: 'tin', quarter: 'physical', ring: 'internal', polarity: 'pull', firstBook: 1, pairId: 'pewter', name: { uk: 'Олово', en: 'Tin' } },
  { kind: 'metal', id: 'pewter', quarter: 'physical', ring: 'internal', polarity: 'push', firstBook: 1, pairId: 'tin', name: { uk: "П'ютер", en: 'Pewter' } },
  { kind: 'metal', id: 'iron', quarter: 'physical', ring: 'external', polarity: 'pull', firstBook: 1, pairId: 'steel', name: { uk: 'Залізо', en: 'Iron' } },
  { kind: 'metal', id: 'steel', quarter: 'physical', ring: 'external', polarity: 'push', firstBook: 1, pairId: 'iron', name: { uk: 'Сталь', en: 'Steel' } },
  // Mental
  { kind: 'metal', id: 'copper', quarter: 'mental', ring: 'internal', polarity: 'pull', firstBook: 1, pairId: 'bronze', name: { uk: 'Мідь', en: 'Copper' } },
  { kind: 'metal', id: 'bronze', quarter: 'mental', ring: 'internal', polarity: 'push', firstBook: 1, pairId: 'copper', name: { uk: 'Бронза', en: 'Bronze' } },
  { kind: 'metal', id: 'zinc', quarter: 'mental', ring: 'external', polarity: 'pull', firstBook: 1, pairId: 'brass', name: { uk: 'Цинк', en: 'Zinc' } },
  { kind: 'metal', id: 'brass', quarter: 'mental', ring: 'external', polarity: 'push', firstBook: 1, pairId: 'zinc', name: { uk: 'Латунь', en: 'Brass' } },
  // Temporal
  { kind: 'metal', id: 'gold', quarter: 'temporal', ring: 'internal', polarity: 'pull', firstBook: 1, pairId: 'electrum', name: { uk: 'Золото', en: 'Gold' } },
  { kind: 'metal', id: 'electrum', quarter: 'temporal', ring: 'internal', polarity: 'push', firstBook: 2, pairId: 'gold', name: { uk: 'Електрум', en: 'Electrum' } },
  { kind: 'metal', id: 'atium', quarter: 'temporal', ring: 'external', polarity: 'pull', firstBook: 1, pairId: 'malatium', name: { uk: 'Атій', en: 'Atium' } },
  { kind: 'metal', id: 'malatium', quarter: 'temporal', ring: 'external', polarity: 'push', firstBook: 1, pairId: 'atium', name: { uk: 'Малатій', en: 'Malatium' } },
  // Enhancement
  { kind: 'metal', id: 'aluminum', quarter: 'enhancement', ring: 'internal', polarity: 'pull', firstBook: 2, pairId: 'duralumin', name: { uk: 'Алюміній', en: 'Aluminum' } },
  { kind: 'metal', id: 'duralumin', quarter: 'enhancement', ring: 'internal', polarity: 'push', firstBook: 2, pairId: 'aluminum', name: { uk: 'Дюралюміній', en: 'Duralumin' } },
  // Unknown slots: locked and unnamed at every Reading progress, so their
  // (nameless) existence is safe from Book 1 on.
  { kind: 'unknown', id: 'unknown-pull', quarter: 'enhancement', ring: 'external', polarity: 'pull', firstBook: 1, pairId: 'unknown-push' },
  { kind: 'unknown', id: 'unknown-push', quarter: 'enhancement', ring: 'external', polarity: 'push', firstBook: 1, pairId: 'unknown-pull' },
];
