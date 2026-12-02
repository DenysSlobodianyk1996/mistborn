import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderApp } from '../../test/render';

const wheel = () => within(screen.getByRole('group', { name: /Коло Алломантії: 16/ }));
const detail = (name: string) => within(screen.getByRole('region', { name }));

describe('Metal detail', () => {
  it('opens Steel from its Segment with the Allomancy summary and Misting name', async () => {
    const { user } = renderApp();
    await user.click(wheel().getByRole('button', { name: /^Сталь —/ }));

    const steel = detail('Сталь');
    expect(steel.getByRole('heading', { level: 1, name: 'Сталь' })).toBeInTheDocument();
    expect(steel.getByText(/Монетостріл/)).toBeInTheDocument();
    expect(steel.getByRole('tab', { name: 'Алломантія' })).toHaveAttribute('aria-selected', 'true');
    expect(steel.getByRole('tabpanel')).toHaveTextContent(/Відштовхує найближчий метал/);
  });

  it('opens at the top, so a Wheel screen scrolled down does not crop the Wheel', async () => {
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    const { user } = renderApp();
    await user.click(wheel().getByRole('button', { name: /^Сталь —/ }));
    expect(scrollTo).toHaveBeenCalledWith(0, 0);
    scrollTo.mockRestore();
  });

  it('opens a Metal from the keyboard', async () => {
    const { user } = renderApp();
    wheel().getByRole('button', { name: /^Бронза —/ }).focus();
    await user.keyboard('{Enter}');
    expect(screen.getByRole('heading', { level: 1, name: 'Бронза' })).toBeInTheDocument();
  });

  it('does nothing when a locked Unknown slot is tapped', async () => {
    const { user } = renderApp();
    await user.click(wheel().getAllByRole('button', { name: /^Невідомий метал/ })[0]!);
    expect(screen.getByRole('heading', { level: 1, name: 'Коло Алломантії' })).toBeInTheDocument();
  });

  it('switches between the three Arts', async () => {
    const { user } = renderApp({ route: '/metal/steel' });
    const steel = detail('Сталь');

    await user.click(steel.getByRole('tab', { name: 'Ферухімія' }));
    expect(steel.getByRole('tab', { name: 'Ферухімія' })).toHaveAttribute('aria-selected', 'true');
    expect(steel.getByRole('tabpanel')).toHaveTextContent(/швидкість/);

    await user.click(steel.getByRole('tab', { name: 'Гемалургія' }));
    expect(steel.getByRole('tabpanel')).toHaveTextContent(/Відбирає алломантичні фізичні здібності/);
  });

  it('says an Art is not revealed in the trilogy when it is unknown', async () => {
    const { user } = renderApp({ route: '/metal/malatium' });
    const malatium = detail('Малатій');
    await user.click(malatium.getByRole('tab', { name: 'Ферухімія' }));
    expect(malatium.getByRole('tabpanel')).toHaveTextContent('У трилогії не розкрито');
  });

  it('shows a book example on the Allomancy tab', () => {
    renderApp({ route: '/metal/steel' });
    expect(detail('Сталь').getByRole('tabpanel')).toHaveTextContent(/У книзі 1/);
  });

  it('steps to the next and previous Metal, turning the Wheel to it', async () => {
    const { user } = renderApp({ route: '/metal/steel' });

    await user.click(screen.getByRole('button', { name: 'Наступний метал' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Мідь' })).toBeInTheDocument();
    expect(wheel().getByRole('button', { name: /^Мідь —/ })).toHaveAttribute('aria-current', 'true');
    expect(wheel().getByRole('button', { name: /^Сталь —/ })).not.toHaveAttribute('aria-current');

    await user.click(screen.getByRole('button', { name: 'Попередній метал' }));
    await user.click(screen.getByRole('button', { name: 'Попередній метал' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Залізо' })).toBeInTheDocument();
  });

  it('wraps around from the last Metal to the first', async () => {
    const { user } = renderApp({ route: '/metal/duralumin' });
    await user.click(screen.getByRole('button', { name: 'Наступний метал' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Олово' })).toBeInTheDocument();
  });

  it('follows the pair link to the opposite Metal', async () => {
    const { user } = renderApp({ route: '/metal/steel' });
    await user.click(screen.getByRole('button', { name: /Пара: Залізо — притягальний/ }));
    expect(screen.getByRole('heading', { level: 1, name: 'Залізо' })).toBeInTheDocument();
    expect(wheel().getByRole('button', { name: /^Залізо —/ })).toHaveAttribute('aria-current', 'true');
  });

  it('opens Atium directly from its deep link', () => {
    renderApp({ route: '/metal/atium' });
    expect(detail('Атій').getByRole('heading', { level: 1, name: 'Атій' })).toBeInTheDocument();
    expect(wheel().getByRole('button', { name: /^Атій —/ })).toHaveAttribute('aria-current', 'true');
  });

  it('goes back to the Wheel from a link to something that is not a Metal', () => {
    renderApp({ route: '/metal/unknown-pull' });
    expect(screen.getByRole('heading', { level: 1, name: 'Коло Алломантії' })).toBeInTheDocument();
  });

  it('shows the other Locale name, a missing Misting name, and the axis badges', () => {
    renderApp({ route: '/metal/gold' });
    const gold = detail('Золото');
    expect(gold.getByText('Gold')).toBeInTheDocument();
    expect(gold.getByText(/Імлистого в трилогії не названо/)).toBeInTheDocument();
    expect(gold.getByRole('list')).toHaveTextContent(/Часові.*Внутрішні.*притягальний/);
  });

  it('returns to the Wheel', async () => {
    const { user } = renderApp({ route: '/metal/steel' });
    await user.click(within(screen.getByRole('main')).getByRole('link', { name: 'Коло' }));
    // After the Return animation (~600 ms, see SegmentAnimation.test.tsx).
    expect(await screen.findByRole('heading', { level: 1, name: 'Коло Алломантії' }, { timeout: 2000 })).toBeInTheDocument();
  });

  it('reads in English after switching the Locale', async () => {
    const { user } = renderApp();
    await user.click(screen.getByRole('button', { name: 'EN' }));
    await user.click(screen.getByRole('button', { name: /^Steel —/ }));

    const steel = detail('Steel');
    expect(steel.getByText(/Coinshot/)).toBeInTheDocument();
    expect(steel.getByText('Сталь')).toBeInTheDocument();
    expect(steel.getByRole('tabpanel')).toHaveTextContent(/Pushes nearby metal/);

    await user.click(screen.getByRole('button', { name: 'Previous metal' }));
    await user.click(screen.getByRole('button', { name: 'Next metal' }));
    await user.click(screen.getByRole('button', { name: /Pair: Iron — Pull/ }));
    await user.click(detail('Iron').getByRole('tab', { name: 'Hemalurgy' }));
    expect(detail('Iron').getByRole('tabpanel')).toHaveTextContent('Steals human strength.');
  });

  it('says "Not revealed in the trilogy" in English', async () => {
    const { user } = renderApp();
    await user.click(screen.getByRole('button', { name: 'EN' }));
    await user.click(screen.getByRole('button', { name: /^Duralumin —/ }));
    await user.click(detail('Duralumin').getByRole('tab', { name: 'Feruchemy' }));
    expect(detail('Duralumin').getByRole('tabpanel')).toHaveTextContent('Not revealed in the trilogy');
  });
});
