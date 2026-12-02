import { describe, expect, it } from 'vitest';
import { manifestFile, manifestFor } from './manifest';

describe('web manifest per Locale', () => {
  it('names the app «Коло Алломантії» in UA and "Allomancy Wheel" in EN', () => {
    expect(manifestFor('uk', '/mistborn/')).toMatchObject({
      lang: 'uk',
      name: 'Коло Алломантії',
    });
    expect(manifestFor('en', '/mistborn/')).toMatchObject({
      lang: 'en',
      name: 'Allomancy Wheel',
    });
  });

  it('never carries "Mistborn" branding (ADR-0001)', () => {
    for (const locale of ['uk', 'en'] as const) {
      const { name, short_name, description } = manifestFor(locale, '/');
      expect(`${name} ${short_name} ${description}`).not.toMatch(/mistborn/i);
    }
  });

  it('uses the Ash & Mist ground as background and theme colour', () => {
    expect(manifestFor('uk', '/')).toMatchObject({
      background_color: '#0e1013',
      theme_color: '#0e1013',
      display: 'standalone',
    });
  });

  it('starts and scopes the app at the base path', () => {
    expect(manifestFor('en', '/mistborn/')).toMatchObject({
      id: '/mistborn/',
      start_url: '/mistborn/',
      scope: '/mistborn/',
    });
  });

  it('lists 192 and 512 icons plus a maskable one, as installability needs', () => {
    const { icons } = manifestFor('uk', '/');
    expect(icons).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ sizes: '192x192', type: 'image/png' }),
        expect.objectContaining({ sizes: '512x512', type: 'image/png' }),
        expect.objectContaining({ sizes: '512x512', purpose: 'maskable' }),
      ]),
    );
  });

  it('gives each Locale its own manifest file', () => {
    expect(manifestFile('uk')).toBe('manifest.uk.webmanifest');
    expect(manifestFile('en')).toBe('manifest.en.webmanifest');
  });
});
