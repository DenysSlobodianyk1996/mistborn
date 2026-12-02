import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderApp } from '../test/render';
import { setViewportWidth } from '../test/viewport';

const wheel = () => within(screen.getByRole('group', { name: /Коло Алломантії: 16/ }));
const veiledSegments = () => wheel().queryAllByRole('button', { name: /^Сховано в імлі/ });
const segmentNames = () => wheel().getAllByRole('button').map((b) => b.getAttribute('aria-label'));

describe('first launch', () => {
  it('asks how many Books were read, with all three preselected', () => {
    renderApp({ firstLaunch: true });
    const question = screen.getByRole('group', { name: 'Скільки книг ви вже прочитали?' });
    expect(within(question).getByRole('button', { name: /Усі три/ })).toHaveAttribute('aria-pressed', 'true');
    expect(within(question).getByRole('button', { name: /Лише першу/ })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.queryByRole('group', { name: /Коло Алломантії: 16/ })).not.toBeInTheDocument();
  });

  it('after "1": Aluminum, Duralumin and Electrum are veiled Segments without names', async () => {
    const { user } = renderApp({ firstLaunch: true });
    await user.click(screen.getByRole('button', { name: /Лише першу/ }));
    await user.click(screen.getByRole('button', { name: 'Увійти в імлу' }));

    expect(veiledSegments()).toHaveLength(3);
    expect(veiledSegments().map((s) => s.getAttribute('aria-label'))).toEqual([
      'Сховано в імлі · книга 2 — Часові, Внутрішні, штовхальний',
      'Сховано в імлі · книга 2 — Підсилювальні, Внутрішні, притягальний',
      'Сховано в імлі · книга 2 — Підсилювальні, Внутрішні, штовхальний',
    ]);
    const names = segmentNames().join(' ');
    for (const name of ['Алюміній', 'Дюралюміній', 'Електрум']) expect(names).not.toContain(name);
    expect(wheel().getByRole('button', { name: /^Сталь/ })).toBeVisible();
  });

  it('is shown once: the choice is remembered on the next visit', async () => {
    const first = renderApp({ firstLaunch: true });
    await first.user.click(screen.getByRole('button', { name: /Дві книги/ }));
    await first.user.click(screen.getByRole('button', { name: 'Увійти в імлу' }));
    first.unmount();

    renderApp();
    expect(screen.queryByRole('group', { name: 'Скільки книг ви вже прочитали?' })).not.toBeInTheDocument();
    expect(veiledSegments()).toHaveLength(0);
    expect(screen.getByRole('link', { name: /Прочитано: книги 1–2/ })).toBeVisible();
  });

  it('can be answered in English', async () => {
    const { user } = renderApp({ firstLaunch: true });
    await user.click(within(screen.getByRole('group', { name: 'Мова' })).getByRole('button', { name: 'EN' }));
    expect(screen.getByRole('group', { name: 'How many books have you read?' })).toBeVisible();
    expect(screen.getByRole('button', { name: /The Final Empire/ })).toBeVisible();
  });
});

describe('Hidden facts in the Metal detail', () => {
  it('veils Hemalurgy before Book 3, and reveals it on request', async () => {
    const { user } = renderApp({ route: '/metal/steel', readingProgress: 1 });
    await user.click(screen.getByRole('tab', { name: 'Сховано в імлі · книга 3' }));
    const panel = screen.getByRole('tabpanel');
    expect(within(panel).getByText('Сховано в імлі')).toBeVisible();
    expect(within(panel).getByText(/книзі 3/)).toBeVisible();
    expect(panel).not.toHaveTextContent(/Відбирає/);

    await user.click(within(panel).getByRole('button', { name: 'Показати спойлер' }));
    expect(screen.getByRole('tabpanel')).toHaveTextContent(/Відбирає алломантичні фізичні здібності/);
    expect(screen.getByRole('tab', { name: 'Гемалургія' })).toBeVisible();
  });

  it('does not name a hidden Art: its tab is veiled too', () => {
    renderApp({ route: '/metal/steel', readingProgress: 1 });
    expect(screen.getByRole('main')).not.toHaveTextContent(/Гемалургія|Hemalurgy/);
    expect(screen.getByRole('tab', { name: 'Сховано в імлі · книга 3' })).toBeVisible();
  });

  it('opens a veiled Segment as a veiled Metal, revealed on request', async () => {
    const { user } = renderApp({ readingProgress: 1 });
    await user.click(wheel().getByRole('button', { name: /Підсилювальні, Внутрішні, притягальний/ }));

    const sheet = screen.getByRole('region', { name: 'Сховано в імлі' });
    expect(sheet).not.toHaveTextContent('Алюміній');
    await user.click(within(sheet).getByRole('button', { name: 'Показати спойлер' }));

    expect(screen.getByRole('region', { name: 'Алюміній' })).toBeVisible();
    expect(wheel().getByRole('button', { name: /^Алюміній/ })).toBeVisible();
    expect(veiledSegments()).toHaveLength(2);
  });

  it('keeps a reveal for the session and forgets it after a reload', async () => {
    const first = renderApp({ route: '/metal/aluminum', readingProgress: 1 });
    await first.user.click(screen.getByRole('button', { name: 'Показати спойлер' }));
    await first.user.click(within(screen.getByRole('main')).getByRole('link', { name: 'Коло' }));
    expect(wheel().getByRole('button', { name: /^Алюміній/ })).toBeVisible();
    first.unmount();

    renderApp();
    expect(wheel().queryByRole('button', { name: /^Алюміній/ })).not.toBeInTheDocument();
    expect(veiledSegments()).toHaveLength(3);
  });

  it('veils the Hemalurgy card on wide screens too', async () => {
    setViewportWidth(1280);
    const { user } = renderApp({ route: '/metal/steel', readingProgress: 2 });
    expect(screen.getByRole('main')).not.toHaveTextContent(/Гемалургія|Hemalurgy/);
    const card = screen.getByRole('article', { name: 'Сховано в імлі · книга 3' });
    expect(card).not.toHaveTextContent(/Відбирає/);
    await user.click(within(card).getByRole('button', { name: 'Показати спойлер' }));
    expect(screen.getByRole('article', { name: 'Гемалургія' })).toHaveTextContent(/Відбирає/);
  });

  it('veils the name of a paired Metal from a later Book', () => {
    renderApp({ route: '/metal/gold', readingProgress: 1 });
    const pair = screen.getByRole('button', { name: /^Пара/ });
    expect(pair).not.toHaveTextContent('Електрум');
    expect(pair).toHaveTextContent('Сховано в імлі');
  });
});

describe('Settings', () => {
  it('changes Reading progress, and the Wheel follows at once', async () => {
    const { user } = renderApp({ route: '/settings' });
    expect(screen.getByRole('heading', { level: 1, name: 'Налаштування' })).toBeVisible();
    const progress = screen.getByRole('group', { name: 'Скільки книг ви вже прочитали?' });
    expect(within(progress).getByRole('button', { name: /Усі три/ })).toHaveAttribute('aria-pressed', 'true');

    await user.click(within(progress).getByRole('button', { name: /Лише першу/ }));
    expect(within(progress).getByRole('button', { name: /Лише першу/ })).toHaveAttribute('aria-pressed', 'true');
    await user.click(screen.getByRole('link', { name: 'Коло' }));
    expect(veiledSegments()).toHaveLength(3);

    await user.click(screen.getByRole('link', { name: 'Налаштування' }));
    await user.click(screen.getByRole('button', { name: /Усі три/ }));
    await user.click(screen.getByRole('link', { name: 'Коло' }));
    expect(veiledSegments()).toHaveLength(0);
  });

  it('switches the Locale', async () => {
    const { user } = renderApp({ route: '/settings' });
    await user.click(within(screen.getByRole('group', { name: 'Мова' })).getByRole('button', { name: 'EN' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Settings' })).toBeVisible();
  });

  it('opens Settings from the Reading progress chip on the Wheel', async () => {
    const { user } = renderApp({ readingProgress: 1 });
    await user.click(screen.getByRole('link', { name: /Прочитано: книга 1/ }));
    expect(screen.getByRole('heading', { level: 1, name: 'Налаштування' })).toBeVisible();
  });
});

describe('About', () => {
  it('credits the author, the Source editions and the translator, with the disclaimer, in Ukrainian', async () => {
    const { user } = renderApp({ route: '/settings' });
    await user.click(screen.getByRole('link', { name: 'Про застосунок' }));
    const about = screen.getByRole('main');
    expect(within(about).getByRole('heading', { level: 1, name: 'Про застосунок' })).toBeVisible();
    expect(about).toHaveTextContent(/Неофіційний фанатський проєкт/);
    expect(about).toHaveTextContent(/Брендон Сандерсон/);
    expect(about).toHaveTextContent(/Dragonsteel/);
    expect(about).toHaveTextContent(/Gollancz/);
    expect(about).toHaveTextContent(/«Небо»/);
    expect(about).toHaveTextContent(/Олексій Чупа/);
    const books = within(about).getByRole('list', { name: 'Книги трилогії' });
    expect(within(books).getAllByRole('listitem').map((li) => li.textContent)).toEqual([
      expect.stringContaining('Остання Імперія'),
      expect.stringContaining('Джерело Вознесіння'),
      expect.stringContaining('Герой Віків'),
    ]);
  });

  it('shows the same in English', () => {
    window.localStorage.setItem('allomancy.locale', '"en"');
    renderApp({ route: '/about' });
    const about = screen.getByRole('main');
    expect(within(about).getByRole('heading', { level: 1, name: 'About' })).toBeVisible();
    expect(about).toHaveTextContent(/Unofficial fan project/);
    expect(about).toHaveTextContent(/Brandon Sanderson/);
    expect(about).toHaveTextContent(/Oleksii Chupa/);
    const books = within(about).getByRole('list', { name: 'Books of the trilogy' });
    expect(within(books).getAllByRole('listitem')).toHaveLength(3);
    expect(books).toHaveTextContent(/The Hero of Ages/);
  });
});
