import { useStrings } from '../i18n';
import { dismissUpdate, useOfferedUpdate } from './updates';
import './pwa.css';

/** A quiet bar above the navigation when a new version is waiting. */
export function UpdatePrompt() {
  const t = useStrings();
  const apply = useOfferedUpdate();
  if (!apply) return null;
  return (
    <div className="update" role="status">
      <span className="update__text">{t.updateAvailable}</span>
      <button type="button" className="update__button update__button--quiet" onClick={dismissUpdate}>
        {t.updateLater}
      </button>
      <button type="button" className="update__button" onClick={apply}>
        {t.updateApply}
      </button>
    </div>
  );
}
