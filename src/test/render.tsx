import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { App } from '../ui/App';

/**
 * Render the whole app at a route, the way a user meets it.
 * Returns Testing Library queries plus a `user` for interactions.
 */
export function renderApp({ route = '/' }: { route?: string } = {}) {
  const user = userEvent.setup();
  const result = render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  );
  return { user, ...result };
}
