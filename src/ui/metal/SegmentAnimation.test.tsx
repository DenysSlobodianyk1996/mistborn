import { screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderApp } from '../../test/render';
import { setViewportWidth } from '../../test/viewport';

const wheel = () => within(screen.getByRole('group', { name: /Коло Алломантії: 16/ }));
const backLink = () => within(screen.getByRole('main')).getByRole('link', { name: 'Коло' });
const wheelHeading = (timeout = 2000) =>
  screen.findByRole('heading', { level: 1, name: 'Коло Алломантії' }, { timeout });
/** The Wheel's turn, as drawn: the rotation of all its Segments. */
const turn = (container: HTMLElement) => container.querySelector('.wheel__turn')?.getAttribute('transform');
/** Watch the Wheel's turn for a while: every distinct angle it passes through. */
async function turnsSeen(container: HTMLElement, ms = 1200) {
  const seen = new Set<string | null | undefined>([turn(container)]);
  for (let t = 0; t < ms; t += 16) {
    await new Promise((r) => setTimeout(r, 16));
    seen.add(turn(container));
  }
  return [...seen];
}

/** Emulate the OS "reduce motion" setting (prefers-reduced-motion: reduce). */
function emulateReducedMotion() {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: query.includes('prefers-reduced-motion: reduce'),
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  }));
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('Segment → Metal detail animation', () => {
  it('moves focus to the detail heading after opening', async () => {
    const { user } = renderApp();
    await user.click(wheel().getByRole('button', { name: /^Сталь —/ }));
    expect(screen.getByRole('heading', { level: 1, name: 'Сталь' })).toHaveFocus();
  });

  it('turns the Wheel with a spring until the Segment faces the detail', async () => {
    const { user, container } = renderApp();
    await user.click(wheel().getByRole('button', { name: /^Сталь —/ }));
    // A spring turn: it passes through many angles before it settles.
    expect((await turnsSeen(container)).length).toBeGreaterThan(5);
  });

  it('plays the return before showing the Wheel, then focuses the Segment', async () => {
    const { user } = renderApp();
    await user.click(wheel().getByRole('button', { name: /^Сталь —/ }));
    await user.click(backLink());

    // The return is still playing: the detail stays for a moment.
    expect(screen.getByRole('heading', { level: 1, name: 'Сталь' })).toBeInTheDocument();
    await wheelHeading();
    expect(wheel().getByRole('button', { name: /^Сталь —/ })).toHaveFocus();
  });

  it('survives a fast second tap on the way in', async () => {
    const { user } = renderApp();
    await user.dblClick(wheel().getByRole('button', { name: /^Сталь —/ }));
    await user.click(screen.getByRole('button', { name: 'Наступний метал' }));
    await user.click(screen.getByRole('button', { name: 'Попередній метал' }));
    await user.click(screen.getByRole('button', { name: 'Попередній метал' }));

    expect(screen.getByRole('heading', { level: 1, name: 'Залізо' })).toBeInTheDocument();
    expect(wheel().getByRole('button', { name: /^Залізо —/ })).toHaveAttribute('aria-current', 'true');
  });

  it('survives closing in the middle of opening, and a double tap on close', async () => {
    const { user } = renderApp();
    await user.click(wheel().getByRole('button', { name: /^Бронза —/ }));
    await user.dblClick(backLink());

    await wheelHeading();
    expect(wheel().getByRole('button', { name: /^Бронза —/ })).toHaveFocus();
    expect(wheel().getByRole('button', { name: /^Бронза —/ })).not.toHaveAttribute('aria-current');
  });

  it('keeps the detail open when a neighbour is chosen during the return', async () => {
    const { user } = renderApp({ route: '/metal/steel' });
    await user.click(backLink());
    await user.click(screen.getByRole('button', { name: 'Наступний метал' }));

    await new Promise((r) => setTimeout(r, 800));
    expect(screen.getByRole('heading', { level: 1, name: 'Мідь' })).toBeInTheDocument();
  });

  it('puts the Wheel back in place when a neighbour cancels the return', async () => {
    // jsdom has no layout: give the Wheel screen's Wheel a different box than the detail's.
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
      const big = this.classList.contains('wheel-screen__wheel');
      return DOMRect.fromRect(big ? { x: 10, y: 120, width: 360, height: 360 } : { x: 60, y: 40, width: 200, height: 200 });
    });
    const { user, container } = renderApp();
    await user.click(wheel().getByRole('button', { name: /^Сталь —/ }));
    await new Promise((r) => setTimeout(r, 1200)); // opening done
    await user.click(backLink());
    await new Promise((r) => setTimeout(r, 150)); // mid-return
    await user.click(screen.getByRole('button', { name: 'Наступний метал' }));

    await new Promise((r) => setTimeout(r, 800));
    expect(screen.getByRole('heading', { level: 1, name: 'Мідь' })).toBeInTheDocument();
    const flip = container.querySelector<HTMLElement>('.metal-screen__wheel-flip');
    expect(flip?.style.transform ?? '').toMatch(/^(none)?$/);
  });

  it('plays the same way on a wide screen, the detail on the right', async () => {
    setViewportWidth(1280);
    const { user, container } = renderApp();
    await user.click(wheel().getByRole('button', { name: /^Сталь —/ }));
    expect(screen.getByRole('heading', { level: 1, name: 'Сталь' })).toHaveFocus();
    // A spring turn: it passes through many angles before it settles.
    expect((await turnsSeen(container)).length).toBeGreaterThan(5);

    await user.click(backLink());
    await wheelHeading();
    expect(wheel().getByRole('button', { name: /^Сталь —/ })).toHaveFocus();
  });

  describe('with reduce motion', () => {
    it('does not turn the Wheel: it is already facing the detail', async () => {
      emulateReducedMotion();
      const { user, container } = renderApp();
      await user.click(wheel().getByRole('button', { name: /^Сталь —/ }));
      // Already facing the detail, and it stays put: no turn plays.
      expect(turn(container)).not.toBe('rotate(0)');
      expect(await turnsSeen(container, 400)).toHaveLength(1);
      expect(screen.getByRole('heading', { level: 1, name: 'Сталь' })).toHaveFocus();
    });

    it('cross-fades back to the Wheel quickly and focuses the Segment', async () => {
      emulateReducedMotion();
      const { user } = renderApp();
      await user.click(wheel().getByRole('button', { name: /^Сталь —/ }));
      await user.click(backLink());

      await wheelHeading(450); // well under the ~600 ms full Return
      expect(wheel().getByRole('button', { name: /^Сталь —/ })).toHaveFocus();
    });
  });
});
