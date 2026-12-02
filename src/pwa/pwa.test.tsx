import { act, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderApp } from '../test/render';
import { dismissUpdate, offerUpdate } from './updates';

afterEach(() => {
  act(() => dismissUpdate());
  document.head.querySelectorAll('link[rel="manifest"]').forEach((link) => link.remove());
  vi.unstubAllEnvs();
});

describe('update prompt', () => {
  it('stays hidden while no new version is waiting', () => {
    renderApp();
    expect(screen.queryByRole('button', { name: 'Оновити' })).not.toBeInTheDocument();
  });

  it('offers the new version and applies it on request', async () => {
    const apply = vi.fn();
    const { user } = renderApp();

    act(() => offerUpdate(apply));
    expect(screen.getByRole('status')).toHaveTextContent('Доступна нова версія');

    await user.click(screen.getByRole('button', { name: 'Оновити' }));
    expect(apply).toHaveBeenCalledOnce();
  });

  it('can be put off until later', async () => {
    const apply = vi.fn();
    const { user } = renderApp();
    act(() => offerUpdate(apply));

    await user.click(screen.getByRole('button', { name: 'Пізніше' }));

    expect(screen.queryByRole('button', { name: 'Оновити' })).not.toBeInTheDocument();
    expect(apply).not.toHaveBeenCalled();
  });
});

describe('install manifest link', () => {
  it('links the default Locale’s manifest', () => {
    renderApp();
    expect(document.head.querySelector('link[rel="manifest"]')).toHaveAttribute(
      'href',
      'manifest.uk.webmanifest',
    );
  });

  it('follows the Locale switch, reusing the link the build put in the page', async () => {
    const built = document.createElement('link');
    built.rel = 'manifest';
    built.href = 'manifest.uk.webmanifest';
    document.head.append(built);
    const { user } = renderApp();

    await user.click(screen.getByRole('button', { name: 'EN' }));

    const links = document.head.querySelectorAll('link[rel="manifest"]');
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute('href', 'manifest.en.webmanifest');
  });

  it('adds no manifest link in the Android (Capacitor) build, which has no install manifest', () => {
    vi.stubEnv('MODE', 'capacitor');
    renderApp();
    expect(document.head.querySelector('link[rel="manifest"]')).not.toBeInTheDocument();
  });
});
