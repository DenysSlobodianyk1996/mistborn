/**
 * Release signing for the Android build, read from the environment so no
 * keystore or password ever lives in the repo (ADR-0004). android/app/build.gradle
 * reads the same variables; this check runs first so a release build either
 * signs, or is unsigned on purpose with a clear warning, never half-configured.
 */
export const SIGNING_VARS = {
  keystore: 'ANDROID_KEYSTORE_FILE',
  password: 'ANDROID_KEYSTORE_PASSWORD',
  alias: 'ANDROID_KEYSTORE_ALIAS',
  /** Optional: defaults to the keystore password (as in a PKCS12 keystore). */
  keyPassword: 'ANDROID_KEYSTORE_KEY_PASSWORD',
} as const;

const REQUIRED = [SIGNING_VARS.keystore, SIGNING_VARS.password, SIGNING_VARS.alias];
const ALL = [...REQUIRED, SIGNING_VARS.keyPassword];

export type ReleaseSigning =
  | { signed: true; keystore: string; alias: string }
  | { signed: false; warning: string };

type Env = Record<string, string | undefined>;

export function releaseSigning(env: Env): ReleaseSigning {
  const value = (name: string) => env[name]?.trim() || undefined;
  const set = ALL.filter((name) => value(name));
  if (set.length === 0) {
    return {
      signed: false,
      warning:
        `No ${REQUIRED.join(', ')} set: the release build is UNSIGNED. ` +
        'It will not install on a device until signed; see docs/android-build.md.',
    };
  }
  const missing = REQUIRED.filter((name) => !value(name));
  if (missing.length > 0) {
    throw new Error(
      `Release signing is half set up: ${set.join(', ')} set, but ${missing.join(', ')} missing. ` +
        'Set all of them to sign, or none for an unsigned build.',
    );
  }
  return { signed: true, keystore: value(SIGNING_VARS.keystore)!, alias: value(SIGNING_VARS.alias)! };
}
