import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { animate, useMotionValue, type AnimationPlaybackControls, type MotionValue } from 'motion/react';
import { useLocation, useNavigate } from 'react-router';
import { readOpenState, type Rect, type ReturnState } from './navigation';
import { OPENING, RETURN_SPRING, STORYBOARD, TURN_SPRING, type Phase } from './storyboard';
import { useReducedMotion } from './useReducedMotion';
import './transition.css';

const PRE_MIST: readonly Phase[] = ['flare', 'turn', 'lift', 'travel'];
const EASE_OUT = [0.2, 0.8, 0.2, 1] as const;

/**
 * Plays the Segment → Metal detail storyboard on the Metal detail screen
 * (design: Motion.dc.html). The URL stays the truth: whatever is tapped, and
 * however fast, the screen ends at rest on the current Metal; animations only
 * travel toward that state, so a second tap just retargets them.
 *
 * - Opening (only when arriving from the Wheel screen): Flare → Turn → Lift →
 *   Travel → Mist. Reduce motion: one ~200 ms cross-fade, no turn.
 * - Prev/next/pair: the Wheel springs to the neighbour; the detail stays open.
 * - Return (`close`): the reverse, ~600 ms, then back to the Wheel screen with
 *   focus on the Segment. A neighbour chosen meanwhile cancels the return.
 */
export function useSegmentTransition({ id, rotation }: { id: string; rotation: number }) {
  const location = useLocation();
  const navigate = useNavigate();
  const reduced = useReducedMotion();
  const [opening] = useState(() => readOpenState(location.state));
  const [phase, setPhase] = useState<Phase>(opening ? (reduced ? 'fade' : 'flare') : 'open');
  const turn: MotionValue<number> = useMotionValue(opening && !reduced ? 0 : rotation);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const closing = useRef<ReturnType<typeof setTimeout> | null>(null);
  const returning = useRef<AnimationPlaybackControls | null>(null);
  const delayFirstTurn = useRef(opening !== null && !reduced);

  // Open at the top (the Wheel screen may have been scrolled down, which would
  // crop the Wheel), then focus the detail heading (also for deep links).
  // First effect, so the opening flip measures the Wheel where it rests.
  useEffect(() => {
    window.scrollTo(0, 0);
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  // The opening timeline, once on arrival.
  useEffect(() => {
    if (!opening) return;
    const steps: readonly (readonly [Phase, number])[] = reduced
      ? [['fade', 0], ['open', STORYBOARD.fade]]
      : OPENING;
    const timers = steps.map(([p, at]) => setTimeout(() => setPhase((cur) => (cur === 'closing' ? cur : p)), at));
    if (!reduced && opening.wheelRect) flip(wheelRef.current, opening.wheelRect, 'from');
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- arrival only
  }, []);

  // Turn: spring to the Segment facing the detail (prev/next, resize included).
  useEffect(() => {
    const to = nearestTurn(turn.get(), rotation);
    if (reduced) {
      turn.set(to);
      return;
    }
    const delay = delayFirstTurn.current ? STORYBOARD.flareEnd / 1000 : 0;
    delayFirstTurn.current = false;
    const controls = animate(turn, to, { ...TURN_SPRING, delay });
    return () => controls.stop();
  }, [rotation, reduced, turn]);

  // Travel: the header flies in from the lifted Segment (shared layout).
  useEffect(() => {
    if (phase !== 'travel') return;
    const head = headRef.current;
    const segment = wheelRef.current?.querySelector('[aria-current="true"]');
    if (!head || !segment) return;
    const from = segment.getBoundingClientRect();
    const to = head.getBoundingClientRect();
    if (!from.width || !to.width) return;
    const dx = from.x + from.width / 2 - (to.x + to.width / 2);
    const dy = from.y + from.height / 2 - (to.y + to.height / 2);
    const controls = animate(head, { x: [dx, 0], y: [dy, 0] }, { duration: 0.26, ease: EASE_OUT });
    return () => controls.stop();
  }, [phase]);

  // A neighbour chosen during the return cancels it; leaving cancels it too.
  useEffect(
    () => () => {
      if (!closing.current) return;
      clearTimeout(closing.current);
      closing.current = null;
      // Stop the Wheel's way back and put it where it rests on the detail.
      returning.current?.stop();
      returning.current = null;
      if (wheelRef.current) void animate(wheelRef.current, { x: 0, y: 0, scale: 1 }, { duration: 0 });
      setPhase('open');
    },
    [id],
  );

  /** Back to the Wheel: play the Return, then navigate. For the back link's onClick. */
  const close = (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (closing.current) return;
    setPhase('closing');
    if (!reduced) {
      animate(turn, nearestTurn(turn.get(), 0), RETURN_SPRING);
      if (opening?.wheelRect) returning.current = flip(wheelRef.current, opening.wheelRect, 'to');
    }
    const state: ReturnState = { focusId: id };
    closing.current = setTimeout(() => {
      closing.current = null;
      void navigate('/', { state });
    }, reduced ? STORYBOARD.fade : STORYBOARD.return);
  };

  return {
    turn,
    close,
    headingRef,
    headRef,
    wheelRef,
    /** Put on the screen root: CSS reads the phase, motion mode and reveal. */
    screenProps: {
      'data-phase': phase,
      'data-motion': reduced ? 'reduced' : 'full',
      'data-reveal': opening && !reduced ? (PRE_MIST.includes(phase) ? 'hidden' : 'mist') : undefined,
    },
  };
}

/** The equivalent of `target` (mod 360) closest to `current`: never spin the long way. */
function nearestTurn(current: number, target: number): number {
  return current + ((((target - current) % 360) + 540) % 360) - 180;
}

/**
 * Shared layout of the Wheel between the two screens: animate the Wheel from
 * (or back to) where it sat on the Wheel screen, during Flare → Lift.
 * Returns the controls, or null when there is nothing to animate.
 */
function flip(el: HTMLElement | null, rect: Rect, direction: 'from' | 'to'): AnimationPlaybackControls | null {
  if (!el) return null;
  const now = el.getBoundingClientRect();
  if (!now.width || !rect.width) return null;
  const at = { x: rect.x - now.x, y: rect.y - now.y, scale: rect.width / now.width };
  const rest = { x: 0, y: 0, scale: 1 };
  const [a, b] = direction === 'from' ? [at, rest] : [rest, at];
  return animate(
    el,
    { x: [a.x, b.x], y: [a.y, b.y], scale: [a.scale, b.scale] },
    direction === 'from'
      ? { duration: (STORYBOARD.liftEnd - STORYBOARD.flareEnd) / 1000, delay: STORYBOARD.flareEnd / 1000, ease: EASE_OUT }
      : { duration: STORYBOARD.return / 1000, ease: EASE_OUT },
  );
}
