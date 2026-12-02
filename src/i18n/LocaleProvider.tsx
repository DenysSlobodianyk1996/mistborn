import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { DEFAULT_LOCALE, LOCALES, type Locale } from '../domain/wheel';
import { readSetting, writeSetting } from '../settings/storage';
import { LocaleContext } from './index';

const isLocale = (value: unknown): value is Locale => LOCALES.includes(value as Locale);

/**
 * Holds the reader's Locale: UA on a first visit, then whatever they chose
 * last (remembered across visits). Keeps `<html lang>` in step.
 */
export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => readSetting('locale', isLocale, DEFAULT_LOCALE));

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    writeSetting('locale', next);
  }, []);

  const value = useMemo(() => ({ locale, setLocale }), [locale, setLocale]);
  return <LocaleContext value={value}>{children}</LocaleContext>;
}
