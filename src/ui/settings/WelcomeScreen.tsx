import { useState } from 'react';
import type { Book } from '../../domain/wheel';
import { useStrings } from '../../i18n';
import { DEFAULT_READING_PROGRESS, useSetReadingProgress } from '../../settings';
import { LocaleSwitch } from '../shell/LocaleSwitch';
import '../shell/shell.css';
import { ReadingProgressPicker } from './ReadingProgressPicker';

/** First launch only (design: Welcome.dc.html): asks the Reading progress, all three preselected. */
export function WelcomeScreen() {
  const t = useStrings();
  const setReadingProgress = useSetReadingProgress();
  const [picked, setPicked] = useState<Book>(DEFAULT_READING_PROGRESS);

  return (
    <main className="welcome">
      <div className="mist" aria-hidden="true">
        <span className="mist__layer mist__layer--1" />
        <span className="mist__layer mist__layer--2" />
      </div>
      <div className="welcome__top">
        <LocaleSwitch />
      </div>
      <div className="welcome__intro">
        <svg width="88" height="88" viewBox="0 0 88 88" aria-hidden="true" className="welcome__mark">
          <circle cx="44" cy="44" r="40" fill="none" stroke="var(--line)" />
          <circle cx="44" cy="44" r="28" fill="none" stroke="var(--mist)" strokeOpacity="0.45" />
          <path d="M44 4 V84 M4 44 H84" stroke="var(--line)" />
          <circle cx="44" cy="44" r="10" fill="var(--quarter-physical)" fillOpacity="0.85" />
        </svg>
        <h1 className="welcome__title">{t.appTitle}</h1>
        <p className="welcome__tagline">{t.welcomeTagline}</p>
      </div>
      <ReadingProgressPicker value={picked} onChange={setPicked} />
      <p className="welcome__note">{t.welcomeNote}</p>
      <button type="button" className="welcome__enter" onClick={() => setReadingProgress(picked)}>
        {t.welcomeEnter}
      </button>
    </main>
  );
}
