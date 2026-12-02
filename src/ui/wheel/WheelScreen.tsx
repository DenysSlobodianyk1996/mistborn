import { useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { useStrings } from '../../i18n';
import { useSpoilers } from '../../settings';
import { useLayout } from '../layout/useLayout';
import { openState, readReturnState } from '../motion/navigation';
import { LocaleSwitch } from '../shell/LocaleSwitch';
import { Wheel } from './Wheel';

/** The Wheel screen (design: Main.dc.html). */
export function WheelScreen() {
  const t = useStrings();
  const navigate = useNavigate();
  const layout = useLayout();
  const location = useLocation();
  const wheelRef = useRef<HTMLDivElement>(null);
  // Back from a Metal detail: focus returns to its Segment.
  const focusId = readReturnState(location.state)?.focusId;
  const { readingProgress } = useSpoilers();
  const progressLabel = { 1: t.progressChip1, 2: t.progressChip2, 3: t.progressChip3 }[readingProgress];
  return (
    <section className="screen">
      <header className="screen__header screen__header--with-actions">
        <div className="screen__heading">
          <h1 className="screen__title">{t.appTitle}</h1>
          <p className="screen__subtitle">{t.wheelHint}</p>
        </div>
        {/* On wide screens the Locale switch lives in the top header. */}
        {layout === 'phone' && <LocaleSwitch />}
      </header>

      <div className="progress-chip">
        <Link to="/settings" className="progress-chip__link">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="progress-chip__icon">
            <path d="M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4z" />
            <path d="M20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z" />
          </svg>
          {progressLabel}
        </Link>
      </div>

            <div className="wheel-screen__wheel" ref={wheelRef}>
        <Wheel
          focusId={focusId}
          onSelect={(id) => void navigate(`/metal/${id}`, { state: openState(wheelRef.current) })}
        />
      </div>

      <section className="legend" aria-label={t.legendLabel}>
        <div className="legend__item">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="8" cy="8" r="6" className="legend__filled" />
          </svg>
          <span>{t.legendInternal}</span>
        </div>
        <div className="legend__item">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="8" cy="8" r="5.5" className="legend__hollow" />
          </svg>
          <span>{t.legendExternal}</span>
        </div>
        <div className="legend__item legend__item--wide">
          <svg width="34" height="16" viewBox="0 0 34 16" aria-hidden="true">
            <path d="M2 14 A14 14 0 0 1 15 2" className="legend__arc" />
            <path d="M19 2 A14 14 0 0 1 32 14" className="legend__arc legend__arc--faint" />
          </svg>
          <span>{t.legendPair}</span>
        </div>
      </section>
    </section>
  );
}
