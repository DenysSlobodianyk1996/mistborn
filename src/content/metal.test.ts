import { describe, expect, it } from 'vitest';
import { getMetal } from './index';

describe('getMetal', () => {
  it('resolves Steel in English, with the Ukrainian name as the other Locale', () => {
    const steel = getMetal('steel', 'en');
    expect(steel).toMatchObject({
      name: 'Steel',
      otherName: 'Сталь',
      misting: 'Coinshot',
      quarterName: 'Physical',
      ringName: 'External',
      polarityName: 'Push',
      pair: { id: 'iron', name: 'Iron', polarityName: 'Pull' },
    });
    expect(steel?.arts.map((a) => a.name)).toEqual(['Allomancy', 'Feruchemy', 'Hemalurgy']);
    expect(steel?.arts[0]?.summary).toMatch(/^Pushes nearby metal/);
  });

  it('gives no summary for an Art the trilogy does not reveal, tagged Book 3', () => {
    const hemalurgy = getMetal('electrum', 'en')?.arts.find((a) => a.art === 'hemalurgy');
    expect(hemalurgy).toMatchObject({ summary: null, firstBook: 3 });
  });

  it('is null for Unknown slots and unknown ids', () => {
    expect(getMetal('unknown-push', 'uk')).toBeNull();
    expect(getMetal('mithril', 'uk')).toBeNull();
  });
});
