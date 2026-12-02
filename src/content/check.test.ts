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

  it('fails when an Art summary is missing a Locale', () => {
    const records = broken((r) => {
      const fact = metal(r, 'brass').arts.feruchemy;
      if (fact.known) fact.value.uk = ' ';
    });
    expect(checkContent(records)).toContainEqual(expect.stringMatching(/brass.*feruchemy.*uk/));
  });

  it('fails when a Misting name is missing a Locale', () => {
    const records = broken((r) => {
      const misting = metal(r, 'iron').misting;
      if (misting.known) misting.value.en = '';
    });
    expect(checkContent(records)).toContainEqual(expect.stringMatching(/iron.*Misting.*en/));
  });

  it('fails when a book example is missing a Locale', () => {
    const records = broken((r) => {
      metal(r, 'steel').example!.text.en = '';
    });
    expect(checkContent(records)).toContainEqual(expect.stringMatching(/steel.*example.*en/));
  });

  it('fails on a fact with a First book outside 1–3', () => {
    const records = broken((r) => {
      metal(r, 'zinc').arts.hemalurgy.firstBook = 0 as never;
    });
    expect(checkContent(records)).toContainEqual(expect.stringMatching(/zinc.*hemalurgy.*First book/));
  });

  it('fails on an example with a First book outside 1–3', () => {
    const records = broken((r) => {
      metal(r, 'atium').example!.firstBook = 5 as never;
    });
    expect(checkContent(records)).toContainEqual(expect.stringMatching(/atium.*example.*First book/));
  });

  it('fails when a fact is revealed before its Metal', () => {
    const records = broken((r) => {
      metal(r, 'electrum').arts.allomancy.firstBook = 1;
    });
    expect(checkContent(records)).toContainEqual(expect.stringMatching(/electrum.*allomancy.*before/));
  });

  it('fails when a Metal has no Allomancy summary', () => {
    const records = broken((r) => {
      metal(r, 'tin').arts.allomancy = { known: false, firstBook: 1 };
    });
    expect(checkContent(records)).toContainEqual(expect.stringMatching(/tin.*Allomancy/));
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
      const { misting, arts } = metal(r, 'gold');
      r[i] = { ...slot, kind: 'metal', name: { uk: 'Х', en: 'X' }, misting, arts };
    });
    expect(checkContent(records)).toContainEqual(expect.stringMatching(/Unknown slot/));
  });
});
