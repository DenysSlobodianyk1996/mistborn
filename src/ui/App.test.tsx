import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderApp } from '../test/render';

const wheel = () => within(screen.getByRole('group', { name: /Коло Алломантії: 16/ }));

describe('Wheel screen', () => {
  it('opens on the Wheel in Ukrainian', () => {
    renderApp();
    expect(screen.getByRole('heading', { level: 1, name: 'Коло Алломантії' })).toBeInTheDocument();
    expect(wheel().getAllByRole('button')).toHaveLength(16);
  });

  it('names every Segment by Metal, Quarter, Ring and Polarity', () => {
    renderApp();
    expect(wheel().getByRole('button', { name: 'Залізо — Фізичні, Зовнішні, притягальний' })).toBeVisible();
    expect(wheel().getByRole('button', { name: 'Бронза — Ментальні, Внутрішні, штовхальний' })).toBeVisible();
  });

  it('shows the Quarter labels', () => {
    renderApp();
    for (const label of ['ФІЗИЧНІ', 'МЕНТАЛЬНІ', 'ЧАСОВІ', 'ПІДСИЛЮВАЛЬНІ']) {
      expect(wheel().getByText(label)).toBeInTheDocument();
    }
  });

  it('shows the two Enhancement External Segments as locked Unknown slots', () => {
    renderApp();
    const locked = wheel().getAllByRole('button', { name: /^Невідомий метал/ });
    expect(locked).toHaveLength(2);
    for (const slot of locked) {
      expect(slot).toHaveAttribute('aria-disabled', 'true');
      expect(slot).toHaveAccessibleName(/Підсилювальні, Зовнішні/);
    }
  });

  it('reaches every Segment with the keyboard', async () => {
    const { user } = renderApp();
    const segments = wheel().getAllByRole('button');
    const reached = new Set<Element>();
    for (let i = 0; i < 40 && reached.size < segments.length; i++) {
      await user.tab();
      if (document.activeElement && segments.includes(document.activeElement as HTMLElement)) {
        reached.add(document.activeElement);
      }
    }
    expect(reached.size).toBe(16);
  });
});

describe('App shell', () => {
  it('has bottom navigation to the Wheel, Glossary and Settings', async () => {
    const { user } = renderApp();
    const nav = within(screen.getByRole('navigation', { name: 'Розділи' }));
    expect(nav.getByRole('link', { name: 'Коло' })).toHaveAttribute('aria-current', 'page');

    await user.click(nav.getByRole('link', { name: 'Словник' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Словник' })).toBeInTheDocument();

    await user.click(nav.getByRole('link', { name: 'Налаштування' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Налаштування' })).toBeInTheDocument();

    await user.click(nav.getByRole('link', { name: 'Коло' }));
    expect(wheel().getAllByRole('button')).toHaveLength(16);
  });
});
