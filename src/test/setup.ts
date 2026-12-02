import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';
import { resetViewport } from './viewport';

// jsdom has no scrolling: a no-op instead of its "not implemented" noise.
window.scrollTo = () => {};

afterEach(() => {
  cleanup();
  // Each test is a first visit: no remembered Settings, no leftover <html lang>.
  window.localStorage.clear();
  document.documentElement.removeAttribute('lang');
  resetViewport();
});
