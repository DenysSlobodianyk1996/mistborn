import { beforeEach, describe, expect, it, vi } from 'vitest';

const registerSW = vi.fn<(options: unknown) => () => void>(() => vi.fn());
vi.mock('virtual:pwa-register', () => ({ registerSW }));

const { registerServiceWorker } = await import('./register');

beforeEach(() => registerSW.mockClear());

describe('service worker registration', () => {
  it('registers the worker in the web build', () => {
    registerServiceWorker('production');
    expect(registerSW).toHaveBeenCalledOnce();
  });

  it('skips the worker in the Android (Capacitor) build, which ships its files inside the app', () => {
    registerServiceWorker('capacitor');
    expect(registerSW).not.toHaveBeenCalled();
  });
});
