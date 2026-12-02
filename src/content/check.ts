import { BOOKS, LOCALES, POSITIONS } from '../domain/wheel';
import type { SegmentRecord } from './types';

/**
 * The content check: structural and bilingual integrity of the bundled content.
 * Returns human-readable problems; an empty list means the content is valid.
 */
export function checkContent(segments: readonly SegmentRecord[]): string[] {
  const problems: string[] = [];
  const byId = new Map(segments.map((s) => [s.id, s]));

  if (segments.length !== 16) problems.push(`expected 16 Segments, found ${segments.length}`);
  if (byId.size !== segments.length) problems.push('Segment ids are not unique');

  for (const pos of POSITIONS) {
    const here = segments.filter(
      (s) => s.quarter === pos.quarter && s.ring === pos.ring && s.polarity === pos.polarity,
    );
    if (here.length !== 1) {
      problems.push(`${pos.quarter} ${pos.ring} ${pos.polarity}: expected 1 Segment, found ${here.length}`);
    }
    const shouldBeUnknown = pos.quarter === 'enhancement' && pos.ring === 'external';
    for (const s of here) {
      if ((s.kind === 'unknown') !== shouldBeUnknown) {
        problems.push(`${s.id}: only Enhancement External positions are Unknown slots (ADR-0002)`);
      }
    }
  }

  for (const s of segments) {
    if (!BOOKS.includes(s.firstBook)) problems.push(`${s.id}: invalid First book ${String(s.firstBook)}`);

    if (s.kind === 'metal') {
      for (const locale of LOCALES) {
        if (!s.name?.[locale]?.trim()) problems.push(`${s.id}: missing name in ${locale}`);
      }
    }

    const pair = byId.get(s.pairId);
    if (!pair) {
      problems.push(`${s.id}: pair ${s.pairId} does not exist`);
    } else if (pair.pairId !== s.id) {
      problems.push(`${s.id}: pair ${s.pairId} is not symmetric (it pairs with ${pair.pairId})`);
    } else if (pair.quarter !== s.quarter || pair.ring !== s.ring || pair.polarity === s.polarity) {
      problems.push(`${s.id}: pair ${s.pairId} must share Quarter and Ring with the opposite Polarity`);
    }
  }

  return problems;
}
