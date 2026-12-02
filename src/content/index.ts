/**
 * Content module: the only door to Metal and Wheel data. Pure, synchronous,
 * bundled; UI code calls these functions and never imports ./data directly.
 */
export { getBooks } from './books';
export { checkContent, checkGlossary } from './check';
export { GLOSSARY_ENTRIES } from './data/glossary';
export { SEGMENT_RECORDS } from './data/segments';
export {
  getGlossary,
  getGlossaryEntry,
  VEILED_GROUP,
  type GlossaryEntry,
  type GlossaryGroup,
  type GlossaryOptions,
  type GlossaryView,
} from './glossary';
export { getMetal, type MetalArt, type MetalDetail } from './metal';
export { NOTHING_REVEALED, type HiddenFact, type Revealed } from './spoilers';
export type {
  Example,
  Fact,
  GlossaryAlias,
  GlossaryEntryRecord,
  MetalRecord,
  SegmentRecord,
  UnknownSlotRecord,
} from './types';
export { getWheel, type Wheel, type WheelQuarter, type WheelSegment } from './wheel';
