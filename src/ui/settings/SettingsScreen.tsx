import { Link } from 'react-router';
import { useStrings } from '../../i18n';
import { useSetReadingProgress, useSpoilers } from '../../settings';
import { LocaleSwitch } from '../shell/LocaleSwitch';
import { ReadingProgressPicker } from './ReadingProgressPicker';
import './settings.css';

/** Settings: Reading progress and Locale, changed at any time; link to About. */
export function SettingsScreen() {
  const t = useStrings();
  const { readingProgress } = useSpoilers();
  const setReadingProgress = useSetReadingProgress();

  return (
    <section className="screen">
      <header className="screen__header">
        <h1 className="screen__title">{t.navSettings}</h1>
      </header>
      <div className="settings">
        <ReadingProgressPicker value={readingProgress} onChange={setReadingProgress} />
        <p className="settings__note">{t.settingsNote}</p>
        <div className="settings__row">
          <span className="settings__label">{t.localeLabel}</span>
          <LocaleSwitch />
        </div>
        <Link to="/about" className="settings__link">
          {t.aboutTitle}
        </Link>
      </div>
    </section>
  );
}
