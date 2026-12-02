/**
 * Settings remembered across visits (Locale #8, Reading progress #10, …),
 * stored in localStorage under `allomancy.<name>`. Reads validate the stored
 * value and fall back to the default; storage failures (private mode, quota)
 * never break the app, the setting just isn't remembered.
 */
const PREFIX = 'allomancy.';

export function readSetting<T>(name: string, isValid: (value: unknown) => value is T, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(PREFIX + name);
    if (raw === null) return fallback;
    const value: unknown = JSON.parse(raw);
    return isValid(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

export function writeSetting(name: string, value: unknown): void {
  try {
    window.localStorage.setItem(PREFIX + name, JSON.stringify(value));
  } catch {
    // Not remembered; the in-memory choice still applies.
  }
}
