import { describe, expect, it } from 'vitest';
import { releaseSigning } from './android-signing';

const FULL = {
  ANDROID_KEYSTORE_FILE: '/keys/allomancy.jks',
  ANDROID_KEYSTORE_PASSWORD: 'store-secret',
  ANDROID_KEYSTORE_ALIAS: 'upload',
  ANDROID_KEYSTORE_KEY_PASSWORD: 'key-secret',
};

describe('release signing from the environment', () => {
  it('signs when the keystore, its password and the key alias are set', () => {
    expect(releaseSigning(FULL)).toEqual({ signed: true, keystore: '/keys/allomancy.jks', alias: 'upload' });
  });

  it('lets the key password default to the keystore password', () => {
    const withoutKeyPassword = { ...FULL, ANDROID_KEYSTORE_KEY_PASSWORD: undefined };
    expect(releaseSigning(withoutKeyPassword)).toMatchObject({ signed: true });
  });

  it('builds unsigned, with a warning, when no signing variable is set', () => {
    const result = releaseSigning({ PATH: '/usr/bin' });
    expect(result.signed).toBe(false);
    expect(result.signed === false && result.warning).toMatch(/unsigned/i);
    expect(result.signed === false && result.warning).toMatch(/ANDROID_KEYSTORE_FILE/);
  });

  it('treats blank values as unset', () => {
    expect(releaseSigning({ ANDROID_KEYSTORE_FILE: ' ' })).toMatchObject({ signed: false });
  });

  it('refuses a half-set environment, naming what is missing, instead of guessing', () => {
    expect(() => releaseSigning({ ANDROID_KEYSTORE_FILE: '/keys/allomancy.jks' })).toThrow(
      /ANDROID_KEYSTORE_PASSWORD.*ANDROID_KEYSTORE_ALIAS/,
    );
  });

  it('never echoes a password', () => {
    expect(() => releaseSigning({ ANDROID_KEYSTORE_PASSWORD: 'store-secret' })).toThrow(
      expect.objectContaining({ message: expect.not.stringContaining('store-secret') }),
    );
  });
});
