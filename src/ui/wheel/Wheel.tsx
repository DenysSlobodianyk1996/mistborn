import { useEffect, useRef } from 'react';
import { useMotionValue, useMotionValueEvent, type MotionValue } from 'motion/react';
import { getWheel, type WheelSegment } from '../../content';
import { SYMBOL_GRID, symbolFor } from '../../design/symbols';
import { useLocale, useStrings, type Strings } from '../../i18n';
import { useSpoilers } from '../../settings';
import {
  HUB_RADIUS,
  WHEEL_VIEWBOX,
  quarterLabelAnchor,
  segmentShape,
} from '../../wheel-geometry';
import './wheel.css';

const LOCKED_LABEL = '?';
const VEILED_LABEL = '· · ·';
/** Symbol stroke on screen, in Wheel units (design: 0.75). */
const SYMBOL_STROKE = 0.75;

/** How far the selected Segment lifts out from the centre, in Wheel units. */
const LIFT = 5;

interface WheelProps {
  /**
   * Degrees to turn the whole Wheel (see rotationToFace). Pass a MotionValue to
   * animate the turn: it is applied as one transform, labels counter-turn to stay upright.
   */
  rotation?: number | MotionValue<number>;
  /** The selected Metal: lifted out, the others dimmed. */
  selectedId?: string;
  /** Called when a Metal's Segment is tapped or activated with Enter/Space. */
  onSelect?: (id: string) => void;
  /** Focus this Segment on mount (giving focus back after the Metal detail closes). */
  focusId?: string;
}

/**
 * The Wheel: 16 Segments as focusable buttons, plus Quarter labels.
 * Layout comes from wheel-geometry, names from Content; this is only drawing.
 */
export function Wheel({ rotation = 0, selectedId, onSelect, focusId }: WheelProps) {
  const locale = useLocale();
  const t = useStrings();
  const { readingProgress, revealed } = useSpoilers();
  const { segments, quarters } = getWheel(locale, readingProgress, revealed);
  const rot = useRotation(rotation);
  const turnRef = useRef<SVGGElement>(null);

  // Turn by writing transforms straight to the DOM: no React render per frame.
  const apply = (r: number) => {
    const turn = turnRef.current;
    if (!turn) return;
    turn.setAttribute('transform', turnTransform(r));
    turn.querySelectorAll<SVGElement>('[data-upright]').forEach((el) => {
      el.setAttribute('transform', uprightTransform(r, el.dataset.upright!));
    });
  };
  useMotionValueEvent(rot, 'change', apply);

  const r0 = rot.get();
  return (
    <svg className="wheel" data-has-selection={selectedId ? true : undefined} viewBox={WHEEL_VIEWBOX} role="group" aria-label={t.wheelLabel}>
      <circle className="wheel__rim" r={96} />
      <circle className="wheel__rim wheel__rim--dotted" r={106} />
      <g ref={turnRef} className="wheel__turn" transform={turnTransform(r0)}>
        {segments.map((s) => (
          <Segment
            key={s.id}
            segment={s}
            rotation={r0}
            strings={t}
            selected={s.id === selectedId}
            onSelect={onSelect}
            autoFocus={s.id === focusId}
          />
        ))}
        {quarters.map((q) => {
          const p = quarterLabelAnchor(q.id);
          const pivot = `${p.x} ${p.y}`;
          return (
            <text
              key={q.id}
              className="wheel__quarter"
              data-quarter={q.id}
              x={p.x}
              y={p.y}
              data-upright={pivot}
              transform={uprightTransform(r0, pivot)}
            >
              {q.name.toLocaleUpperCase(locale)}
            </text>
          );
        })}
      </g>
      <g className="wheel__hub" aria-hidden="true">
        <circle r={HUB_RADIUS} />
        <circle r={13} />
        <circle r={7} />
        <circle r={2} />
      </g>
    </svg>
  );
}

const turnTransform = (r: number) => `rotate(${round(r)})`;
/** Counter-turn around `pivot` ("x y") so text and symbols stay upright on screen. */
const uprightTransform = (r: number, pivot: string) => `rotate(${round(-r)} ${pivot})`;
const round = (n: number) => Math.round(n * 100) / 100;

/** A fixed rotation becomes a still MotionValue; a MotionValue is used as is. */
function useRotation(rotation: number | MotionValue<number>): MotionValue<number> {
  const still = useMotionValue(typeof rotation === 'number' ? rotation : 0);
  useEffect(() => {
    if (typeof rotation === 'number') still.set(rotation);
  }, [rotation, still]);
  return typeof rotation === 'number' ? still : rotation;
}

function Segment({
  segment: s,
  rotation,
  strings: t,
  selected,
  onSelect,
  autoFocus,
}: {
  segment: WheelSegment;
  rotation: number;
  strings: Strings;
  selected: boolean;
  onSelect: ((id: string) => void) | undefined;
  autoFocus: boolean;
}) {
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (autoFocus) ref.current?.focus();
    // Only on mount: focus is given back once, when the Wheel appears.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // Drawn unturned; the Wheel's turn group rotates it.
  const shape = segmentShape(s);
  const unknown = s.kind === 'unknown';
  const label = s.name ?? (s.veiled ? VEILED_LABEL : LOCKED_LABEL);
  const shownName =
    s.name ?? (s.hidden ? `${t.hiddenTitle} · ${t.bookShort} ${s.hidden.firstBook}` : t.unknownSlot);
  const accessibleName = `${shownName} — ${s.quarterName}, ${s.ringName}, ${s.polarityName}`;

  // Fit the label to the arc (design: Wheel.dc.html).
  const mid = (shape.innerRadius + shape.outerRadius) / 2;
  const arc = (((shape.endAngle - shape.startAngle - 2.2) * Math.PI) / 180) * mid;
  const maxSize = s.ring === 'internal' ? 6 : 7;
  const fontSize = Math.min(maxSize, (arc * 0.84) / (Math.max(label.length, 3) * 0.58));

  const scale = (shape.symbol.r * 1.344) / SYMBOL_GRID;
  const half = (SYMBOL_GRID / 2) * scale;

  const midAngle = (((shape.startAngle + shape.endAngle) / 2) * Math.PI) / 180;
  const pivot = `${round(mid * Math.cos(midAngle))} ${round(mid * Math.sin(midAngle))}`;
  const lift = selected ? `translate(${LIFT * Math.cos(midAngle)} ${LIFT * Math.sin(midAngle)})` : undefined;
  const select = () => {
    if (!unknown) onSelect?.(s.id);
  };

  return (
    <g
      ref={ref}
      className="segment"
      data-quarter={s.quarter}
      data-ring={s.ring}
      data-kind={s.kind}
      data-veiled={s.veiled || undefined}
      role="button"
      tabIndex={0}
      aria-label={accessibleName}
      aria-disabled={unknown || undefined}
      aria-current={selected || undefined}
      data-selected={selected || undefined}
      transform={lift}
      onClick={select}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          select();
        }
      }}
    >
      <g className="segment__body">
        <path className="segment__shape" d={shape.path} />
        <g data-upright={pivot} transform={uprightTransform(rotation, pivot)}>
          <circle className="segment__roundel" cx={shape.symbol.x} cy={shape.symbol.y} r={shape.symbol.r} />
          {!s.veiled && (
            <path
              className="segment__symbol"
              d={symbolFor(s.id)}
              transform={`translate(${shape.symbol.x - half} ${shape.symbol.y - half}) scale(${scale})`}
              strokeWidth={SYMBOL_STROKE / scale}
            />
          )}
          <text className="segment__label" x={shape.label.x} y={shape.label.y} fontSize={fontSize} aria-hidden="true">
            {label}
          </text>
        </g>
      </g>
    </g>
  );
}
