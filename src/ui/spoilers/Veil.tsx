import type { HiddenFact } from '../../content';
import { useStrings } from '../../i18n';
import { useSpoilers } from '../../settings';
import './veil.css';

/**
 * A Hidden fact in mist (design: Detail.dc.html, veiled state) with its
 * "show spoiler" action. The reveal lasts for this session only.
 */
export function Veil({ hidden, what = 'fact' }: { hidden: HiddenFact; what?: 'metal' | 'fact' }) {
  const t = useStrings();
  const { reveal } = useSpoilers();
  return (
    <div className="veil">
      <div className="veil__mist" aria-hidden="true" />
      <p className="veil__title">{t.hiddenTitle}</p>
      <p className="veil__text">
        {what === 'metal' ? t.hiddenMetalIn : t.hiddenFactIn} {hidden.firstBook}. {t.hiddenNote}
      </p>
      <button type="button" className="veil__reveal" onClick={() => reveal(hidden.key)}>
        {t.showSpoiler}
      </button>
    </div>
  );
}

/** A short inline Hidden fact (e.g. a Misting name): one tap reveals it. */
export function InlineVeil({ hidden }: { hidden: HiddenFact }) {
  const t = useStrings();
  const { reveal } = useSpoilers();
  return (
    <button
      type="button"
      className="veil-inline"
      aria-label={`${t.showSpoiler}: ${t.hiddenTitle} · ${t.bookShort} ${hidden.firstBook}`}
      onClick={() => reveal(hidden.key)}
    >
      {t.hiddenTitle} · {t.bookShort} {hidden.firstBook}
    </button>
  );
}
