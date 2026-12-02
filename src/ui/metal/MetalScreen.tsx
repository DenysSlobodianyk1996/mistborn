import { useId, useState, type CSSProperties, type KeyboardEvent, type Ref } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router';
import { getMetal, type MetalArt, type MetalDetail } from '../../content';
import { SYMBOL_GRID, symbolFor } from '../../design/symbols';
import { ARTS, type Art } from '../../domain/wheel';
import { useLocale, useStrings } from '../../i18n';
import { useSpoilers } from '../../settings';
import { rotationToFace } from '../../wheel-geometry';
import { useSegmentTransition } from '../motion/useSegmentTransition';
import { useLayout, type Layout } from '../layout/useLayout';
import { InlineVeil, Veil } from '../spoilers/Veil';
import { Wheel } from '../wheel/Wheel';
import './metal.css';

/**
 * The Metal detail screen. Phone (Detail.dc.html): the Wheel turned so the
 * selected Segment faces down, the detail sheet below, Arts as tabs. Wide
 * (Desktop.dc.html): Wheel and detail side by side, the Segment faces right,
 * Arts as cards. The chosen Art tab survives a resize across the breakpoint.
 * Deep link: `/metal/:id`; anything that is not a Metal goes back to the Wheel.
 */
export function MetalScreen() {
  const { id = '' } = useParams();
  const locale = useLocale();
  const t = useStrings();
  const navigate = useNavigate();
  const layout = useLayout();
  const face = layout === 'wide' ? 'right' : 'down';
  const [art, setArt] = useState<Art>('allomancy');
  const { readingProgress, revealed } = useSpoilers();
  const metal = getMetal(id, locale, readingProgress, revealed);
  const { turn, close, headingRef, headRef, wheelRef, screenProps } = useSegmentTransition({
    id,
    rotation: metal ? rotationToFace(metal, face) : 0,
  });

  if (!metal) return <Navigate to="/" replace />;
  const go = (to: string) => void navigate(`/metal/${to}`);

  return (
    <section className="metal-screen" {...screenProps}>
      <header className="metal-screen__bar">
        <Link to="/" className="metal-screen__back" onClick={close}>
          <svg viewBox="0 0 24 24" aria-hidden="true" className="metal-screen__icon">
            <path d="M15 5 L8 12 L15 19" />
          </svg>
          {t.backToWheel}
        </Link>
        <div className="metal-screen__steps">
          <button type="button" className="metal-screen__step" aria-label={t.prevMetal} onClick={() => go(metal.prevId)}>
            <svg viewBox="0 0 24 24" aria-hidden="true" className="metal-screen__icon">
              <path d="M15 5 L8 12 L15 19" />
            </svg>
          </button>
          <button type="button" className="metal-screen__step" aria-label={t.nextMetal} onClick={() => go(metal.nextId)}>
            <svg viewBox="0 0 24 24" aria-hidden="true" className="metal-screen__icon">
              <path d="M9 5 L16 12 L9 19" />
            </svg>
          </button>
        </div>
      </header>

      <div className="metal-screen__body">
        <div className="metal-screen__wheel" data-face={face}>
          <div className="metal-screen__wheel-inner">
            <div className="metal-screen__wheel-flip" ref={wheelRef}>
              <Wheel rotation={turn} selectedId={metal.id} onSelect={go} />
            </div>
          </div>
        </div>

        <MetalSheet
          metal={metal}
          headingRef={headingRef}
          headRef={headRef}
          layout={layout}
          art={art}
          onArt={setArt}
          onPair={() => go(metal.pair.id)}
        />
      </div>
    </section>
  );
}

function MetalSheet({
  metal: m,
  headingRef,
  headRef,
  layout,
  art,
  onArt,
  onPair,
}: {
  metal: MetalDetail;
  headingRef: Ref<HTMLHeadingElement>;
  headRef: Ref<HTMLDivElement>;
  layout: Layout;
  art: Art;
  onArt: (art: Art) => void;
  onPair: () => void;
}) {
  const t = useStrings();
  const locale = useLocale();
  const uid = useId();
  const tabId = (a: Art) => `${uid}-tab-${a}`;
  const panelId = `${uid}-panel`;
  const current = m.arts.find((a) => a.art === art) ?? m.arts[0]!;
  const example = art === 'allomancy' ? m.example : null;
  const inner = m.ring === 'internal';
  const scale = 0.6;
  const half = (SYMBOL_GRID / 2) * scale;

  // Arrow keys move between tabs (WAI-ARIA tabs pattern).
  const onTabKey = (e: KeyboardEvent) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = ARTS[(ARTS.indexOf(art) + step + ARTS.length) % ARTS.length]!;
    onArt(next);
    document.getElementById(tabId(next))?.focus();
  };

  return (
    <section
      className="metal-sheet"
      data-quarter={m.quarter}
      data-ring={m.ring}
      data-veiled={m.veiled || undefined}
      aria-label={m.name ?? t.hiddenTitle}
    >
      <div className="metal-sheet__glow" aria-hidden="true" />
      <div className="metal-sheet__head" ref={headRef}>
        <svg className="metal-sheet__symbol" viewBox="-12 -12 24 24" aria-hidden="true">
          <circle r={10.5} className={inner ? 'metal-sheet__roundel metal-sheet__roundel--filled' : 'metal-sheet__roundel'} />
          {!m.veiled && (
            <path d={symbolFor(m.id)} transform={`translate(${-half} ${-half}) scale(${scale})`} className="metal-sheet__glyph" />
          )}
        </svg>
        <div className="metal-sheet__titles">
          <h1 className="metal-sheet__name" ref={headingRef} tabIndex={-1}>{m.name ?? t.hiddenTitle}</h1>
          {!m.veiled && (
            <p className="metal-sheet__sub">
              <span lang={locale === 'uk' ? 'en' : 'uk'}>{m.otherName}</span> ·{' '}
              {m.mistingHidden ? <InlineVeil hidden={m.mistingHidden} /> : (m.misting ?? t.mistingNotNamed)}
            </p>
          )}
        </div>
      </div>

      <ul className="metal-sheet__badges metal-sheet__reveal" style={reveal(0)}>
        <li className="metal-sheet__badge metal-sheet__badge--quarter">{m.quarterName}</li>
        <li className="metal-sheet__badge">{m.ringName}</li>
        <li className="metal-sheet__badge">{m.polarityName}</li>
      </ul>

      {m.hidden ? (
        <div className="metal-sheet__panel">
          <Veil hidden={m.hidden} what="metal" />
        </div>
      ) : layout === 'wide' ? (
        <>
          <div className="metal-sheet__cards metal-sheet__reveal" style={reveal(1)}>
            {m.arts.map((a) => (
              <article key={a.art} className="metal-sheet__card" aria-labelledby={`${uid}-card-${a.art}`}>
                <h2 id={`${uid}-card-${a.art}`} className="metal-sheet__card-title">
                  <ArtName art={a} />
                </h2>
                <ArtBody art={a} className="metal-sheet__card-body" />
              </article>
            ))}
          </div>
          {m.example && <Example example={m.example} />}
        </>
      ) : (
        <>
          <div role="tablist" aria-label={t.artsLabel} className="metal-sheet__tabs metal-sheet__reveal" style={reveal(1)}>
            {m.arts.map((a) => (
              <button
                key={a.art}
                id={tabId(a.art)}
                type="button"
                role="tab"
                aria-selected={a.art === art}
                aria-controls={panelId}
                tabIndex={a.art === art ? 0 : -1}
                className="metal-sheet__tab"
                onClick={() => onArt(a.art)}
                onKeyDown={onTabKey}
              >
                <ArtName art={a} />
              </button>
            ))}
          </div>

          <div role="tabpanel" id={panelId} aria-labelledby={tabId(art)} className="metal-sheet__panel metal-sheet__reveal" style={reveal(2)}>
            <ArtBody art={current} className="metal-sheet__body" />
            {example && !current.hidden && <Example example={example} />}
          </div>
        </>
      )}

      <button type="button" className="metal-sheet__pair metal-sheet__reveal" style={reveal(3)} onClick={onPair}>
        <span>
          {t.pairLabel}: <strong>{m.pair.name ?? t.hiddenTitle}</strong> — {m.pair.polarityName}
        </span>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="metal-screen__icon">
          <path d="M4 9h14l-4-4M20 15H6l4 4" />
        </svg>
      </button>
    </section>
  );
}

/** An Art's name, or the veiled title while the Art is beyond Reading progress. */
function ArtName({ art }: { art: MetalArt }) {
  const t = useStrings();
  if (!art.hidden) return art.name;
  return `${t.hiddenTitle} · ${t.bookShort} ${art.hidden.firstBook}`;
}

/** One Art's summary, "Not revealed in the trilogy", or a Hidden fact in mist. */
function ArtBody({ art, className }: { art: MetalArt; className: string }) {
  const t = useStrings();
  if (art.hidden) return <Veil hidden={art.hidden} />;
  if (art.summary) return <p className={className}>{art.summary}</p>;
  return <p className={`${className} metal-sheet__body--unknown`}>{t.notRevealed}</p>;
}

function Example({ example }: { example: NonNullable<MetalDetail['example']> }) {
  const t = useStrings();
  if (example.hidden) return <Veil hidden={example.hidden} />;
  return (
    <div className="metal-sheet__example">
      <span className="metal-sheet__example-book">
        {t.inBook} {example.firstBook}
      </span>
      {example.text}
    </div>
  );
}

/** Mist reveal stagger: the n-th line of the detail body (see metal.css). */
const reveal = (n: number) => ({ '--reveal-index': n }) as CSSProperties;
