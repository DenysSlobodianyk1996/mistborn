import { createContext, useContext } from 'react';
import { DEFAULT_LOCALE, type Locale } from '../domain/wheel';
import { STRINGS, type Strings } from './strings';

/** The current Locale. UA by default; #8 adds switching and persistence. */
export const LocaleContext = createContext<Locale>(DEFAULT_LOCALE);

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

/** Interface strings (not content) for the current Locale. */
export function useStrings(): Strings {
  return STRINGS[useLocale()];
}

export type { Strings };
