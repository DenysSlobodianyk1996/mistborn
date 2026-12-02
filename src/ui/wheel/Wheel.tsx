import { getWheel, type WheelSegment } from '../../content';
import { SYMBOL_GRID, symbolFor } from '../../design/symbols';
import { useLocale, useStrings } from '../../i18n';
import {
  HUB_RADIUS,
  WHEEL_VIEWBOX,
  quarterLabelAnchor,
  segmentShape,
} from '../../wheel-geometry';
import './wheel.css';

const LOCKED_LABEL = '?';
/** Symbol stroke on screen, in Wheel units (design: 0.75). */
const SYMBOL_STROKE = 0.75;

interface WheelProps {
  /** Degrees to turn the whole Wheel (see rotationToFace). */
  rotation?: number;
}

/**
 * The Wheel: 16 Segments as focusable buttons, plus Quarter labels.
 * Layout comes from wheel-geometry, names from Content; this is only drawing.
 */
export function Wheel({ rotation = 0 }: WheelProps) {
  const locale = useLocale();
  const t = useStrings();
  const { segments, quarters } = getWheel(locale);

  return (
    <svg className="wheel" viewBox={WHEEL_VIEWBOX} role="group" aria-label={t.wheelLabel}>
      <circle className="wheel__rim" r={96} />
      <circle className="wheel__rim wheel__rim--dotted" r={106} />
      {segments.map((s) => (
        <Segment key={s.id} segment={s} rotation={rotation} unknownLabel={t.unknownSlot} />
      ))}
      {quarters.map((q) => {
        const p = quarterLabelAnchor(q.id, rotation);
        return (
          <text key={q.id} className="wheel__quarter" data-quarter={q.id} x={p.x} y={p.y}>
            {q.name.toLocaleUpperCase(locale)}
          </text>
        );
      })}
      <g className="wheel__hub" aria-hidden="true">
        <circle r={HUB_RADIUS} />
        <circle r={13} />
        <circle r={7} />
        <circle r={2} />
      </g>
    </svg>
  );
}

function Segment({
  segment: s,
  rotation,
  unknownLabel,
}: {
  segment: WheelSegment;
  rotation: number;
  unknownLabel: string;
}) {
  const shape = segmentShape(s, rotation);
  const unknown = s.kind === 'unknown';
  const label = s.name ?? LOCKED_LABEL;
  const accessibleName = `${s.name ?? unknownLabel} — ${s.quarterName}, ${s.ringName}, ${s.polarityName}`;

  // Fit the label to the arc (design: Wheel.dc.html).
  const mid = (shape.innerRadius + shape.outerRadius) / 2;
  const arc = (((shape.endAngle - shape.startAngle - 2.2) * Math.PI) / 180) * mid;
  const maxSize = s.ring === 'internal' ? 6 : 7;
  const fontSize = Math.min(maxSize, (arc * 0.84) / (Math.max(label.length, 3) * 0.58));

  const scale = (shape.symbol.r * 1.344) / SYMBOL_GRID;
  const half = (SYMBOL_GRID / 2) * scale;

  return (
    <g
      className="segment"
      data-quarter={s.quarter}
      data-ring={s.ring}
      data-kind={s.kind}
      role="button"
      tabIndex={0}
      aria-label={accessibleName}
      aria-disabled={unknown || undefined}
    >
      <path className="segment__shape" d={shape.path} />
      <circle className="segment__roundel" cx={shape.symbol.x} cy={shape.symbol.y} r={shape.symbol.r} />
      <path
        className="segment__symbol"
        d={symbolFor(s.id)}
        transform={`translate(${shape.symbol.x - half} ${shape.symbol.y - half}) scale(${scale})`}
        strokeWidth={SYMBOL_STROKE / scale}
      />
      <text className="segment__label" x={shape.label.x} y={shape.label.y} fontSize={fontSize} aria-hidden="true">
        {label}
      </text>
    </g>
  );
}
