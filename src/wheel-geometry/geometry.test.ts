import { describe, expect, it } from 'vitest';
import { POSITIONS, type Position } from '../domain/wheel';
import { quarterLabelAnchor, rotationToFace, segmentShape } from './index';

const shapes = POSITIONS.map((p) => ({ p, s: segmentShape(p) }));

const norm = (deg: number) => ((deg % 360) + 360) % 360;
const polar = (pt: { x: number; y: number }) => ({
  r: Math.hypot(pt.x, pt.y),
  a: norm((Math.atan2(pt.y, pt.x) * 180) / Math.PI),
});
const within = (a: number, start: number, end: number) => norm(a - start) <= end - start;

describe('Wheel geometry', () => {
  it('lays out 16 Segments', () => {
    expect(shapes).toHaveLength(16);
    expect(new Set(shapes.map(({ s }) => s.path)).size).toBe(16);
  });

  it('starts the Physical Quarter at the top and runs clockwise through Mental, Temporal, Enhancement', () => {
    const start = (quarter: Position['quarter']) =>
      norm(segmentShape({ quarter, ring: 'internal', polarity: 'pull' }).startAngle);
    // SVG angles: 0° = 3 o'clock, 270° = 12 o'clock, clockwise positive.
    expect(start('physical')).toBe(270);
    expect(start('mental')).toBe(0);
    expect(start('temporal')).toBe(90);
    expect(start('enhancement')).toBe(180);
  });

  it('puts the Internal Ring inside the External Ring without the Rings touching', () => {
    const inner = segmentShape({ quarter: 'mental', ring: 'internal', polarity: 'push' });
    const outer = segmentShape({ quarter: 'mental', ring: 'external', polarity: 'push' });
    expect(inner.outerRadius).toBeLessThan(outer.innerRadius);
  });

  it('never overlaps two Segments of the same Ring', () => {
    for (const a of shapes) {
      for (const b of shapes) {
        if (a === b || a.p.ring !== b.p.ring) continue;
        // b starts after a ends, and a starts again after b ends (going clockwise).
        const gap = norm(b.s.startAngle - a.s.startAngle);
        expect(gap).toBeGreaterThanOrEqual(a.s.endAngle - a.s.startAngle);
        expect(360 - gap).toBeGreaterThanOrEqual(b.s.endAngle - b.s.startAngle);
      }
    }
  });

  it('covers the full 360° in each Ring', () => {
    for (const ring of ['internal', 'external'] as const) {
      const spans = shapes
        .filter(({ p }) => p.ring === ring)
        .map(({ s }) => [norm(s.startAngle), norm(s.startAngle) + (s.endAngle - s.startAngle)] as const)
        .sort((x, y) => x[0] - y[0]);
      expect(spans.reduce((sum, [a, b]) => sum + (b - a), 0)).toBe(360);
      spans.forEach(([, end], i) => {
        const next = spans[(i + 1) % spans.length]![0];
        expect(norm(end)).toBe(next);
      });
    }
  });

  it('places each Pull/Push pair side by side, Pull first', () => {
    const pull = segmentShape({ quarter: 'temporal', ring: 'external', polarity: 'pull' });
    const push = segmentShape({ quarter: 'temporal', ring: 'external', polarity: 'push' });
    expect(pull.endAngle).toBe(push.startAngle);
  });

  it('anchors the symbol and the label inside their own Segment', () => {
    for (const { s } of shapes) {
      for (const anchor of [s.symbol, s.label]) {
        const { r, a } = polar(anchor);
        expect(r).toBeGreaterThan(s.innerRadius);
        expect(r).toBeLessThan(s.outerRadius);
        expect(within(a, norm(s.startAngle), norm(s.startAngle) + 45)).toBe(true);
      }
    }
  });

  it('rotates the Wheel so a chosen Segment faces right or down', () => {
    const steel: Position = { quarter: 'physical', ring: 'external', polarity: 'push' };
    const mid = (rotation: number) => {
      const s = segmentShape(steel, rotation);
      return norm((s.startAngle + s.endAngle) / 2);
    };
    expect(mid(rotationToFace(steel, 'right'))).toBe(0);
    expect(mid(rotationToFace(steel, 'down'))).toBe(90);
  });

  it('puts each Quarter label on the outside of its Quarter', () => {
    const { r, a } = polar(quarterLabelAnchor('physical'));
    expect(r).toBeGreaterThan(segmentShape(POSITIONS[0]!).outerRadius);
    expect(Math.round(a)).toBe(315);
  });
});
