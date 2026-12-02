import { POSITIONS, type Quarter } from '../domain/wheel';
import { HUB_RADIUS, segmentShape } from '../wheel-geometry';
import { ASH_GROUND } from './manifest';

/**
 * The app's mark: our own 16-Segment Wheel, drawn from the Wheel's geometry
 * in the Quarter accents of Ash & Mist (design/tokens.css). No book art and
 * no lettering (ADR-0001). `npm run generate-icons` turns it into the PWA
 * icons and favicon in `public/`.
 */
const QUARTER_COLOUR: Record<Quarter, string> = {
  physical: '#8fb4e3',
  mental: '#d6b36a',
  temporal: '#b9a6e0',
  enhancement: '#86c7b5',
};
const MIST = '#9fb3c8';

/** Wheel units from the centre to the edge of the 224-unit viewBox. */
const HALF = 112;

export interface MarkOptions {
  /** Ground tile behind the Wheel, or none for a transparent icon. */
  tile?: boolean;
  /** Corner radius of the tile, as a share of its side (0 = full bleed). */
  tileRadius?: number;
  /** Wheel diameter as a share of the icon side. */
  scale?: number;
}

export function wheelMarkSvg({ tile = true, tileRadius = 0.22, scale = 0.84 }: MarkOptions = {}): string {
  const side = HALF * 2;
  const segments = POSITIONS.map((position) => {
    const { path } = segmentShape(position);
    const colour = QUARTER_COLOUR[position.quarter];
    // Internal Ring filled, External Ring a lighter wash with a solid edge.
    return position.ring === 'internal'
      ? `<path d="${path}" fill="${colour}"/>`
      : `<path d="${path}" fill="${colour}" fill-opacity="0.38" stroke="${colour}" stroke-width="2"/>`;
  }).join('');
  // The Wheel's outer radius is 93 units; fit its diameter to `scale` of the side.
  const k = (scale * HALF) / 93;
  const ground = tile
    ? `<rect x="${-HALF}" y="${-HALF}" width="${side}" height="${side}" rx="${tileRadius * side}" fill="${ASH_GROUND}"/>`
    : '';
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-HALF} ${-HALF} ${side} ${side}">` +
    ground +
    `<g transform="scale(${k.toFixed(4)})" stroke="${ASH_GROUND}" stroke-width="1.5" stroke-linejoin="round">` +
    segments +
    `<circle r="${HUB_RADIUS - 4}" fill="none" stroke="${MIST}" stroke-width="3"/>` +
    `</g></svg>`
  );
}
