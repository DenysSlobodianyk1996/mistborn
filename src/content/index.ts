/**
 * Content module: the only door to Metal and Wheel data. Pure, synchronous,
 * bundled; UI code calls these functions and never imports ./data directly.
 */
export { checkContent } from './check';
export { SEGMENT_RECORDS } from './data/segments';
export { getMetal, type MetalArt, type MetalDetail } from './metal';
export type { Example, Fact, MetalRecord, SegmentRecord, UnknownSlotRecord } from './types';
export { getWheel, type Wheel, type WheelQuarter, type WheelSegment } from './wheel';
