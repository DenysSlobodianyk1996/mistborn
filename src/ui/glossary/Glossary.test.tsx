import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderApp } from '../../test/render';

const groupings = () => within(screen.getByRole('group', { name: 'Групування' }));
const groupButton = (name: RegExp | string) => screen.getByRole('button', { name, expanded: true });
const search = () => screen.getByRole('searchbox', { name: 'Пошук у словнику' });
const entryTitles = () => screen.queryAllByRole('article').map((a) => a.getAttribute('aria-label'));

describe('Glossary screen', () => {
  it('groups entries by Glossary category by default, with counts', () => {
    renderApp({ route: '/glossary' });
    expect(screen.getByRole('heading', { level: 1, name: 'Словник' })).toBeVisible();
    expect(groupings().getByRole('button', { name: 'Категорії' })).toHaveAttribute('aria-pressed', 'true');
    const people = groupButton(/Люди/);
    expect(people).toHaveTextContent(/Люди\s*40/);
    expect(screen.getByRole('article', { name: 'Кельсі' })).toBeVisible();
  });

  it('collapses and expands a group with aria-expanded', async () => {
    const { user } = renderApp({ route: '/glossary' });
    const people = groupButton(/Люди/);
    await user.click(people);
    expect(people).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('article', { name: 'Кельсі' })).not.toBeInTheDocument();
    await user.click(people);
    expect(people).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('article', { name: 'Кельсі' })).toBeVisible();
  });

  it('groups by First book and A–Я', async () => {
    const { user } = renderApp({ route: '/glossary' });
    await user.click(groupings().getByRole('button', { name: 'Книга' }));
    expect(groupings().getByRole('button', { name: 'Книга' })).toHaveAttribute('aria-pressed', 'true');
    expect(groupButton(/Книга 3/)).toBeVisible();
    expect(screen.queryByRole('button', { name: /^Люди/ })).not.toBeInTheDocument();

    await user.click(groupings().getByRole('button', { name: 'А–Я' }));
    expect(within(screen.getByRole('region', { name: 'К' })).getByRole('article', { name: 'Кельсі' })).toBeVisible();
  });

  it('shows entries beyond the Reading progress as "hidden · book N" without a title', () => {
    renderApp({ route: '/glossary', readingProgress: 1 });
    expect(screen.getAllByRole('button', { name: /^Сховано в імлі · книга 3/ }).length).toBeGreaterThan(0);
    expect(screen.queryByText('Збереження')).not.toBeInTheDocument();
    expect(screen.queryByText('Гемалургія')).not.toBeInTheDocument();
  });

  it('veils a spoiler alias, and reveals it on request', async () => {
    const { user } = renderApp({ route: '/glossary', readingProgress: 1 });
    const sazed = within(screen.getByRole('article', { name: 'Сейзед' }));
    expect(sazed.getByText('Сейз')).toBeVisible();
    expect(screen.queryByText('Герой Віків')).not.toBeInTheDocument();
    await user.click(sazed.getByRole('button', { name: /Показати спойлер/ }));
    expect(sazed.getByText('Герой Віків')).toBeVisible();
  });

  it('reveals a veiled entry on tap', async () => {
    const { user } = renderApp({ route: '/glossary', readingProgress: 1 });
    const [first] = screen.getAllByRole('button', { name: /^Сховано в імлі · книга 3/ });
    await user.click(first!);
    expect(entryTitles().some((t) => t === 'Гемалургія' || t === 'Збереження')).toBe(true);
  });

  it('can be used in English', async () => {
    const { user } = renderApp({ route: '/' });
    await user.click(within(screen.getByRole('group', { name: 'Мова' })).getByRole('button', { name: 'EN' }));
    await user.click(within(screen.getByRole('navigation')).getByRole('link', { name: 'Glossary' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Glossary' })).toBeVisible();
    expect(screen.getByRole('button', { name: /Kandra & Terris/, expanded: true })).toBeVisible();
    expect(screen.getByRole('group', { name: 'Grouping' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'A–Z' })).toBeVisible();
  });
});

describe('Glossary search', () => {
  it('"Kell" finds Kelsier by alias', async () => {
    const { user } = renderApp({ route: '/' });
    await user.click(within(screen.getByRole('group', { name: 'Мова' })).getByRole('button', { name: 'EN' }));
    await user.click(within(screen.getByRole('navigation')).getByRole('link', { name: 'Glossary' }));
    await user.type(screen.getByRole('searchbox', { name: 'Search the glossary' }), 'Kell');
    expect(entryTitles()).toEqual(['Kelsier']);
  });

  it('opens a collapsed group when a search starts', async () => {
    const { user } = renderApp({ route: '/glossary' });
    await user.click(groupButton(/Люди/));
    await user.type(search(), 'Кел');
    expect(entryTitles()).toContain('Кельсі');
  });

  it('never reveals veiled titles', async () => {
    const { user } = renderApp({ route: '/glossary', readingProgress: 1 });
    await user.type(search(), 'Збереження');
    expect(screen.getByText('Нічого не знайдено в імлі.')).toBeVisible();
    expect(screen.queryByText('Збереження', { selector: ':not(input)' })).not.toBeInTheDocument();
    await user.clear(search());
    await user.type(search(), 'Герой');
    expect(screen.getByText('Нічого не знайдено в імлі.')).toBeVisible();
  });
});

describe('Glossary links', () => {
  it('the Steel entry\'s Wheel link opens the Metal detail for Steel', async () => {
    const { user } = renderApp({ route: '/glossary' });
    const steel = within(screen.getByRole('article', { name: 'Сталь' }));
    await user.click(steel.getByRole('link', { name: 'Показати на Колі' }));
    expect(screen.getByRole('region', { name: 'Сталь' })).toBeVisible();
    expect(screen.getByRole('button', { name: /^Сталь —/ })).toHaveAttribute('aria-current', 'true');
  });

  it('seeAlso links go to the target entry', async () => {
    const { user } = renderApp({ route: '/glossary' });
    const coinshot = within(screen.getByRole('article', { name: 'Монетостріл' }));
    await user.click(coinshot.getByRole('link', { name: 'Сталь' }));
    expect(screen.getByRole('article', { name: 'Сталь' })).toHaveAttribute('aria-current', 'true');
  });

  it('a seeAlso link to a veiled entry does not show its title', () => {
    renderApp({ route: '/glossary', readingProgress: 2 });
    const feruchemy = within(screen.getByRole('article', { name: 'Ферухімія' }));
    expect(feruchemy.getByRole('link', { name: /Сховано в імлі · книга 3/ })).toBeVisible();
    expect(feruchemy.queryByText('Гемалургія')).not.toBeInTheDocument();
  });

  it('deep link /glossary/:id marks the entry and opens its group', () => {
    renderApp({ route: '/glossary/kelsier' });
    expect(screen.getByRole('article', { name: 'Кельсі' })).toHaveAttribute('aria-current', 'true');
  });

  it('a deep link to an unknown entry falls back to the Glossary', () => {
    renderApp({ route: '/glossary/nobody' });
    expect(screen.getByRole('heading', { level: 1, name: 'Словник' })).toBeVisible();
    expect(screen.queryByRole('article', { current: true })).not.toBeInTheDocument();
  });
});
