/**
 * Segment → Metal detail storyboard (design: docs/design/ash-and-mist/Motion.dc.html).
 * Times in ms from the tap. Steps 1–5 open, 6 returns; reduce motion swaps 2–4 for a fade.
 */
export const STORYBOARD = {
  /** 1 · Flare: the Segment edge glows. */
  flareEnd: 120,
  /** 2 · Turn: the Wheel springs until the Segment faces the detail. */
  turnEnd: 420,
  /** 3 · Lift: perspective Z + scale ~1.08 + soft shadow. */
  liftEnd: 560,
  /** 4 · Travel: along Y (phone) or X (wide) into the detail header. */
  travelEnd: 820,
  /** 5 · Mist reveal: the body through a drifting mist mask, staggered. */
  mistEnd: 1100,
  /** 6 · Return on close, with a small settle. */
  return: 600,
  /** Reduce motion: steps 2–4 become one cross-fade. */
  fade: 200,
} as const;

/** Where the Metal detail is in the storyboard; `open` = at rest. */
export type Phase = 'flare' | 'turn' | 'lift' | 'travel' | 'mist' | 'fade' | 'open' | 'closing';

/** The opening phases in order, each with the time it starts. */
export const OPENING: readonly (readonly [Phase, number])[] = [
  ['flare', 0],
  ['turn', STORYBOARD.flareEnd],
  ['lift', STORYBOARD.turnEnd],
  ['travel', STORYBOARD.liftEnd],
  ['mist', STORYBOARD.travelEnd],
  ['open', STORYBOARD.mistEnd],
];

/** Spring for the Turn and for prev/next: settles in ~300 ms with a hint of overshoot. */
export const TURN_SPRING = { type: 'spring', stiffness: 170, damping: 19, mass: 0.8 } as const;
/** Spring for the Return: a slightly bouncier settle back into the Wheel. */
export const RETURN_SPRING = { type: 'spring', stiffness: 150, damping: 13, mass: 0.8 } as const;
