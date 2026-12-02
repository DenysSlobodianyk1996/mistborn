import { describe, expect, it } from 'vitest';
import { checkStrings, STRINGS } from './strings';

type Dictionary = Record<string, Record<string, string>>;

describe('interface strings', () => {
  it('exist in both Locales', () => {
    expect(checkStrings(STRINGS)).toEqual([]);
  });

  it('flags a key that lacks EN', () => {
    const broken: Dictionary = structuredClone(STRINGS);
    delete broken.en!.navWheel;
    expect(checkStrings(broken)).toEqual(['navWheel: missing en']);
  });

  it('flags a key that lacks UA, and a blank string', () => {
    const broken: Dictionary = structuredClone(STRINGS);
    delete broken.uk!.legendLabel;
    broken.en!.appTitle = '  ';
    expect(checkStrings(broken)).toEqual(['appTitle: missing en', 'legendLabel: missing uk']);
  });
});
