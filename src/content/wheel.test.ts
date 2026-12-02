import { describe, expect, it } from 'vitest';
import { getWheel } from './index';

describe('getWheel', () => {
  it('returns the 16 Segments with Metal names and axis names in Ukrainian', () => {
    const { segments } = getWheel('uk');
    expect(segments).toHaveLength(16);
    expect(segments.find((s) => s.id === 'steel')).toMatchObject({
      kind: 'metal',
      name: 'Сталь',
      quarterName: 'Фізичні',
      ringName: 'Зовнішні',
      polarityName: 'штовхальний',
    });
  });

  it('returns the same Segments in English', () => {
    expect(getWheel('en').segments.find((s) => s.id === 'copper')).toMatchObject({
      name: 'Copper',
      quarterName: 'Mental',
      ringName: 'Internal',
      polarityName: 'Pull',
    });
  });

  it('shows the two Enhancement External Segments as unnamed Unknown slots', () => {
    const unknown = getWheel('uk').segments.filter((s) => s.kind === 'unknown');
    expect(unknown).toHaveLength(2);
    for (const s of unknown) {
      expect(s).toMatchObject({ quarter: 'enhancement', ring: 'external', name: null });
    }
  });

  it('names the four Quarters clockwise from the top', () => {
    expect(getWheel('uk').quarters.map((q) => q.name)).toEqual([
      'Фізичні',
      'Ментальні',
      'Часові',
      'Підсилювальні',
    ]);
  });
});
