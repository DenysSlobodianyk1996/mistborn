import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderApp } from '../../test/render';
import { setViewportWidth } from '../../test/viewport';

const nav = () => screen.getByRole('navigation', { name: 'Розділи' });

describe('Layout (wide / phone)', () => {
  it('puts the navigation and the Locale switch in the top header at 1024 px and wider', () => {
    setViewportWidth(1280);
    renderApp();
    const banner = screen.getByRole('banner', { name: 'Коло Алломантії' });
    expect(within(banner).getByRole('navigation', { name: 'Розділи' })).toBeInTheDocument();
    expect(within(banner).getByRole('group', { name: 'Мова' })).toBeInTheDocument();
    expect(screen.getAllByRole('group', { name: 'Мова' })).toHaveLength(1);
    expect(within(nav()).getByRole('link', { name: 'Коло' })).toHaveAttribute('aria-current', 'page');
  });

  it('shows the Metal detail beside the Wheel at 1024 px, with the three Arts as cards', () => {
    setViewportWidth(1024);
    renderApp({ route: '/metal/steel' });
    const steel = within(screen.getByRole('region', { name: 'Сталь' }));

    expect(steel.queryByRole('tablist')).not.toBeInTheDocument();
    const cards = steel.getAllByRole('article');
    expect(cards.map((c) => within(c).getByRole('heading', { level: 2 }).textContent)).toEqual([
      'Алломантія',
      'Ферухімія',
      'Гемалургія',
    ]);
    expect(cards[0]).toHaveTextContent(/Відштовхує найближчий метал/);
    expect(cards[1]).toHaveTextContent(/швидкість/);
    expect(screen.getByRole('group', { name: /Коло Алломантії: 16/ }).closest('[data-face]')).toHaveAttribute(
      'data-face',
      'right',
    );
  });

  it('keeps the selected Metal and Art when the window is resized across the breakpoint', async () => {
    setViewportWidth(390);
    const { user } = renderApp({ route: '/metal/steel' });
    await user.click(screen.getByRole('tab', { name: 'Ферухімія' }));

    setViewportWidth(1280);
    expect(screen.getByRole('heading', { level: 1, name: 'Сталь' })).toBeInTheDocument();
    expect(screen.getByRole('banner', { name: 'Коло Алломантії' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Сталь —/ })).toHaveAttribute('aria-current', 'true');

    setViewportWidth(1023);
    expect(screen.getByRole('heading', { level: 1, name: 'Сталь' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Ферухімія' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('button', { name: /^Сталь —/ })).toHaveAttribute('aria-current', 'true');
  });

  it('keeps the phone layout below 1024 px: bottom navigation, Art tabs, Segment facing down', () => {
    setViewportWidth(320);
    renderApp({ route: '/metal/steel' });

    expect(screen.queryByRole('banner', { name: 'Коло Алломантії' })).not.toBeInTheDocument();
    expect(nav()).toBeInTheDocument();
    expect(within(screen.getByRole('region', { name: 'Сталь' })).getByRole('tablist')).toBeInTheDocument();
    expect(screen.getByRole('group', { name: /Коло Алломантії: 16/ }).closest('[data-face]')).toHaveAttribute(
      'data-face',
      'down',
    );
  });
});
