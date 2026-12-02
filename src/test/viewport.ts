import { act } from '@testing-library/react';

/**
 * jsdom has no layout and no `matchMedia`. This installs a fake `matchMedia`
 * that answers `(min-width: Npx)` / `(max-width: Npx)` queries for a pretend
 * viewport width, and fires `change` on live queries when the width changes.
 * Call before `renderApp()`; call again later to "resize the window".
 * `src/test/setup.ts` removes it after each test (no width = phone layout).
 */
export function setViewportWidth(width: number) {
  const state = viewport ?? install();
  state.width = width;
  act(() => {
    for (const query of state.queries) query.update();
  });
}

interface FakeQuery {
  update: () => void;
}

let viewport: { width: number; queries: Set<FakeQuery> } | null = null;

function matches(query: string, width: number): boolean {
  const min = /min-width:\s*(\d+)px/.exec(query);
  const max = /max-width:\s*(\d+)px/.exec(query);
  // Only width queries are emulated; anything else (e.g. prefers-reduced-motion) does not match.
  if (!min && !max) return false;
  return (!min || width >= Number(min[1])) && (!max || width <= Number(max[1]));
}

function install() {
  const state = { width: 0, queries: new Set<FakeQuery>() };
  viewport = state;
  window.matchMedia = (query: string): MediaQueryList => {
    const listeners = new Set<(e: MediaQueryListEvent) => void>();
    let current = matches(query, state.width);
    const mql = {
      media: query,
      get matches() {
        return current;
      },
      onchange: null,
      addEventListener: (_: 'change', l: (e: MediaQueryListEvent) => void) => listeners.add(l),
      removeEventListener: (_: 'change', l: (e: MediaQueryListEvent) => void) => listeners.delete(l),
      addListener: (l: (e: MediaQueryListEvent) => void) => listeners.add(l),
      removeListener: (l: (e: MediaQueryListEvent) => void) => listeners.delete(l),
      dispatchEvent: () => true,
    } as unknown as MediaQueryList;
    state.queries.add({
      update: () => {
        const next = matches(query, state.width);
        if (next === current) return;
        current = next;
        const event = { matches: next, media: query } as MediaQueryListEvent;
        for (const l of listeners) l(event);
      },
    });
    return mql;
  };
  return state;
}

/** Undo `setViewportWidth` (called from test setup). */
export function resetViewport() {
  if (!viewport) return;
  viewport = null;
  // @ts-expect-error jsdom has no matchMedia; restore that.
  delete window.matchMedia;
}
