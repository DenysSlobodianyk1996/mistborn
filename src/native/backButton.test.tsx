import { act, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderApp } from '../test/render';

// The Android system boundary: Capacitor says we're native and hands us the
// hardware back button.
const native = vi.hoisted(() => ({
  isNative: true,
  back: undefined as (() => void) | undefined,
  exitApp: vi.fn(),
}));
vi.mock('@capacitor/core', () => ({
  Capacitor: { isNativePlatform: () => native.isNative },
}));
vi.mock('@capacitor/app', () => ({
  App: {
    addListener: vi.fn((event: string, listener: () => void) => {
      if (event === 'backButton') native.back = listener;
      return Promise.resolve({
        remove: () => {
          native.back = undefined;
          return Promise.resolve();
        },
      });
    }),
    exitApp: native.exitApp,
  },
}));

const pressBack = () => act(() => native.back?.());

beforeEach(() => {
  native.isNative = true;
  native.back = undefined;
  native.exitApp.mockClear();
});

describe('Android back button', () => {
  it('closes the Metal detail and returns to the Wheel', async () => {
    renderApp({ route: '/metal/steel' });
    expect(screen.getByRole('region', { name: 'Сталь' })).toBeInTheDocument();

    await pressBack();

    expect(screen.queryByRole('region', { name: 'Сталь' })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: 'Коло Алломантії' })).toBeInTheDocument();
    expect(native.exitApp).not.toHaveBeenCalled();
  });

  it('leaves the app from the Wheel', async () => {
    renderApp();
    await pressBack();
    expect(native.exitApp).toHaveBeenCalledOnce();
  });

  it('returns to the Wheel from another tab before leaving', async () => {
    renderApp({ route: '/glossary' });
    await pressBack();
    expect(screen.getByRole('heading', { level: 1, name: 'Коло Алломантії' })).toBeInTheDocument();
    expect(native.exitApp).not.toHaveBeenCalled();
  });

  it('is left alone in the browser', () => {
    native.isNative = false;
    renderApp();
    expect(native.back).toBeUndefined();
  });
});
