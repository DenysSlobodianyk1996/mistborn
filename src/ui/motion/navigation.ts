/**
 * What the Wheel screen and the Metal detail tell each other through router
 * navigation state, so the transition can play across the route change.
 */
export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Wheel → detail: play the opening, starting from where the Wheel was. */
export interface OpenState {
  open: 'from-wheel';
  wheelRect: Rect | null;
}

/** Detail → Wheel: give focus back to this Segment. */
export interface ReturnState {
  focusId: string;
}

export function openState(wheel: Element | null): OpenState {
  const r = wheel?.getBoundingClientRect();
  return { open: 'from-wheel', wheelRect: r ? { x: r.x, y: r.y, width: r.width, height: r.height } : null };
}

export function readOpenState(state: unknown): OpenState | null {
  if (!isObject(state) || state.open !== 'from-wheel') return null;
  const r = state.wheelRect;
  return { open: 'from-wheel', wheelRect: isObject(r) ? (r as unknown as Rect) : null };
}

export function readReturnState(state: unknown): ReturnState | null {
  return isObject(state) && typeof state.focusId === 'string' ? { focusId: state.focusId } : null;
}

function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null;
}
