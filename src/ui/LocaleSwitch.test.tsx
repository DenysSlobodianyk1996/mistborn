import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderApp } from '../test/render';

const languageGroup = () => within(screen.getByRole('group', { name: /^(Мова|Language)$/ }));

describe('Locale switch', () => {
  it('shows UA on a first visit', () => {
    renderApp();
    expect(document.documentElement.lang).toBe('uk');
    expect(languageGroup().getByRole('button', { name: 'УКР' })).toHaveAttribute('aria-pressed', 'true');
    expect(languageGroup().getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('switches every visible string, the Wheel included, to EN without a reload', async () => {
    const { user } = renderApp();
    await user.click(languageGroup().getByRole('button', { name: 'EN' }));

    expect(document.documentElement.lang).toBe('en');
    expect(screen.getByRole('heading', { level: 1, name: 'Allomancy Wheel' })).toBeInTheDocument();
    expect(screen.getByText('Tap a metal to learn more')).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Legend' })).toHaveTextContent('Internal: act on yourself');
    const nav = within(screen.getByRole('navigation', { name: 'Sections' }));
    for (const link of ['Wheel', 'Glossary', 'Settings']) {
      expect(nav.getByRole('link', { name: link })).toBeInTheDocument();
    }

    const wheel = within(screen.getByRole('group', { name: /^Allomancy Wheel: 16/ }));
    expect(wheel.getByRole('button', { name: /^Iron — Physical, External, Pull/i })).toBeInTheDocument();
    expect(wheel.getAllByRole('button', { name: /^Unknown metal/ })).toHaveLength(2);
    expect(wheel.getByText('PHYSICAL')).toBeInTheDocument();
    expect(wheel.queryByText('ФІЗИЧНІ')).not.toBeInTheDocument();

    expect(languageGroup().getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'true');
    expect(languageGroup().getByRole('button', { name: 'УКР' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('switches back to UA', async () => {
    const { user } = renderApp();
    await user.click(languageGroup().getByRole('button', { name: 'EN' }));
    await user.click(languageGroup().getByRole('button', { name: 'УКР' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Коло Алломантії' })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('uk');
  });

  it('remembers the choice across a reload', async () => {
    const first = renderApp();
    await first.user.click(languageGroup().getByRole('button', { name: 'EN' }));
    first.unmount();

    renderApp();
    expect(screen.getByRole('heading', { level: 1, name: 'Allomancy Wheel' })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('en');
  });
});
