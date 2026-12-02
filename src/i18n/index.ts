import { createContext, useContext } from 'react';
import { DEFAULT_LOCALE, type Locale } from '../domain/wheel';
import { STRINGS, type Strings } from './strings';

interface LocaleState {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

/** The current Locale and how to change it. Provided by `LocaleProvider` inside `App`. */
export const LocaleContext = createContext<LocaleState>({
  locale: DEFAULT_LOCALE,
  setLocale: () => {},
});

export function useLocale(): Locale {
  return useContext(LocaleContext).locale;
}

/** Switch the Locale; the choice is remembered across visits. */
export function useSetLocale(): (locale: Locale) => void {
  return useContext(LocaleContext).setLocale;
}

/** Interface strings (not content) for the current Locale. */
export function useStrings(): Strings {
  return STRINGS[useLocale()];
}

export { LOCALE_NAMES } from './strings';
export type { Strings };
