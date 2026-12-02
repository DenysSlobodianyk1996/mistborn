/**
 * Wheel geometry: pure functions from a Segment's Position to SVG shapes.
 * No React, no content. Units are SVG user units in WHEEL_VIEWBOX, angles are
 * degrees in SVG convention (0° = 3 o'clock, clockwise positive).
 * Geometry follows docs/design/ash-and-mist/Wheel.dc.html.
 */
import { QUARTERS, type Position, type Quarter } from '../domain/wheel';

export const WHEEL_VIEWBOX = '-112 -112 224 224';

/** Radii of the two Rings: [inner edge, outer edge]. */
export const RING_RADII = { internal: [22, 56], external: [58, 93] } as const;
/** Radius of the hub drawn in the centre. */
export const HUB_RADIUS = 19;
/** Radius at which Quarter labels sit, outside the External Ring. */
export const QUARTER_LABEL_RADIUS = 103;
/** Visual gap trimmed from each side of a Segment, in degrees. */
const GAP = 1.1;
const SEGMENT_SPAN = 45;

export type Face = 'right' | 'down';

export interface Point {
  x: number;
  y: number;
}

export interface SegmentShape {
  /** Sector start/end in degrees (before the visual gap), already rotated. */
  startAngle: number;
  endAngle: number;
  innerRadius: number;
  outerRadius: number;
  /** Closed SVG path of the drawn Segment (with the visual gap). */
  path: string;
  /** Centre of the metal symbol roundel, and its radius. */
  symbol: Point & { r: number };
  /** Centre of the Segment's name label (text-anchor: middle). */
  label: Point;
}

const rad = (deg: number) => (deg * Math.PI) / 180;
const round = (n: number) => Math.round(n * 100) / 100;
const at = (r: number, deg: number): Point => ({
  x: round(r * Math.cos(rad(deg))),
  y: round(r * Math.sin(rad(deg))),
});
const xy = (p: Point) => `${p.x} ${p.y}`;

const quarterIndex = (q: Quarter) => QUARTERS.indexOf(q);

/** The sector's angle span, unrotated. */
function baseSpan({ quarter, polarity }: Position): [number, number] {
  const start = -90 + quarterIndex(quarter) * 90 + (polarity === 'pull' ? 0 : SEGMENT_SPAN);
  return [start, start + SEGMENT_SPAN];
}

/** Shape of one Segment, with the whole Wheel turned by `rotation` degrees. */
export function segmentShape(position: Position, rotation = 0): SegmentShape {
  const [s, e] = baseSpan(position);
  const startAngle = s + rotation;
  const endAngle = e + rotation;
  const [r1, r2] = RING_RADII[position.ring];
  const a1 = startAngle + GAP;
  const a2 = endAngle - GAP;
  const path =
    `M ${xy(at(r2, a1))} A ${r2} ${r2} 0 0 1 ${xy(at(r2, a2))} ` +
    `L ${xy(at(r1, a2))} A ${r1} ${r1} 0 0 0 ${xy(at(r1, a1))} Z`;

  const mid = at((r1 + r2) / 2, (startAngle + endAngle) / 2);
  const inner = position.ring === 'internal';
  // Symbol above, label below the Segment's centre; both stay upright on screen.
  return {
    startAngle,
    endAngle,
    innerRadius: r1,
    outerRadius: r2,
    path,
    symbol: { x: mid.x, y: round(mid.y - (inner ? 4.8 : 5.6)), r: inner ? 4.6 : 5.4 },
    label: { x: mid.x, y: round(mid.y + (inner ? 6.4 : 7.6)) },
  };
}

/** Where a Quarter's label sits, with the Wheel turned by `rotation` degrees. */
export function quarterLabelAnchor(quarter: Quarter, rotation = 0): Point {
  return at(QUARTER_LABEL_RADIUS, -45 + quarterIndex(quarter) * 90 + rotation);
}

/** The Wheel rotation (degrees) that turns `position` to face right or down. */
export function rotationToFace(position: Position, face: Face): number {
  const [s, e] = baseSpan(position);
  return (face === 'right' ? 0 : 90) - (s + e) / 2;
}
