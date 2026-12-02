import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import type { Book } from '../domain/wheel';
import { writeSetting } from '../settings/storage';
import { App } from '../ui/App';

interface RenderAppOptions {
  route?: string;
  /** Store this Reading progress first (as if chosen on an earlier visit). */
  readingProgress?: Book;
  /** Fresh install: the Welcome screen asks for the Reading progress. */
  firstLaunch?: boolean;
}

/**
 * Render the whole app at a route, the way a user meets it.
 * Returns Testing Library queries plus a `user` for interactions.
 *
 * Unless `firstLaunch`, the Welcome is already answered: a remembered Reading
 * progress is kept (so a second call acts as a reload), otherwise all three
 * Books are stored.
 */
export function renderApp({ route = '/', readingProgress, firstLaunch = false }: RenderAppOptions = {}) {
  if (readingProgress) writeSetting('readingProgress', readingProgress);
  else if (!firstLaunch && window.localStorage.getItem('allomancy.readingProgress') === null) {
    writeSetting('readingProgress', 3);
  }
  const user = userEvent.setup();
  const result = render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  );
  return { user, ...result };
}
