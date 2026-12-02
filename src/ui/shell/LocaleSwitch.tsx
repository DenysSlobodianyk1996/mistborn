import { LOCALES } from '../../domain/wheel';
import { LOCALE_NAMES, useLocale, useSetLocale, useStrings } from '../../i18n';

/** УКР ⇄ EN pill in the screen header (design: Main.dc.html). */
export function LocaleSwitch() {
  const t = useStrings();
  const locale = useLocale();
  const setLocale = useSetLocale();
  return (
    <div role="group" aria-label={t.localeLabel} className="locale-switch">
      {LOCALES.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={l === locale}
          className="locale-switch__option"
          onClick={() => setLocale(l)}
        >
          {LOCALE_NAMES[l]}
        </button>
      ))}
    </div>
  );
}
