import { describe, expect, it } from 'vitest';
import { checkContent, SEGMENT_RECORDS, type SegmentRecord } from './index';

/** A deep copy of the real content with one deliberate break applied. */
function broken(breakIt: (records: SegmentRecord[]) => void): SegmentRecord[] {
  const copy = structuredClone(SEGMENT_RECORDS) as SegmentRecord[];
  breakIt(copy);
  return copy;
}
const metal = (records: SegmentRecord[], id: string) => {
  const r = records.find((x) => x.id === id);
  if (!r || r.kind !== 'metal') throw new Error(`no metal ${id}`);
  return r;
};

describe('content check', () => {
  it('passes on the bundled content', () => {
    expect(checkContent(SEGMENT_RECORDS)).toEqual([]);
  });

  it('fails when a Metal is missing a Locale', () => {
    const records = broken((r) => {
      metal(r, 'steel').name.en = '';
    });
    expect(checkContent(records)).toContainEqual(expect.stringMatching(/steel.*en/));
  });

  it('fails on a First book outside 1–3', () => {
    const records = broken((r) => {
      metal(r, 'tin').firstBook = 4 as never;
    });
    expect(checkContent(records)).toContainEqual(expect.stringMatching(/tin.*First book/));
  });

  it('fails when a pair is not symmetric', () => {
    const records = broken((r) => {
      metal(r, 'iron').pairId = 'pewter';
    });
    expect(checkContent(records)).toContainEqual(expect.stringMatching(/iron.*pair/));
  });

  it('fails when a pair points to a missing Segment', () => {
    const records = broken((r) => {
      metal(r, 'zinc').pairId = 'unobtainium';
    });
    expect(checkContent(records)).toContainEqual(expect.stringMatching(/zinc.*unobtainium/));
  });

  it('fails when there are not exactly 16 Segments', () => {
    const records = broken((r) => {
      r.pop();
    });
    expect(checkContent(records)).toContainEqual(expect.stringMatching(/16 Segments/));
  });

  it('fails when a Quarter × Ring holds two Pulls instead of a Pull/Push pair', () => {
    const records = broken((r) => {
      metal(r, 'brass').polarity = 'pull';
    });
    expect(checkContent(records)).toContainEqual(expect.stringMatching(/mental.*external.*push/));
  });

  it('fails when a Metal fills one of the Enhancement External Unknown slots', () => {
    const records = broken((r) => {
      const i = r.findIndex((x) => x.kind === 'unknown');
      const slot = r[i]!;
      r[i] = { ...slot, kind: 'metal', name: { uk: 'Х', en: 'X' } };
    });
    expect(checkContent(records)).toContainEqual(expect.stringMatching(/Unknown slot/));
  });
});
