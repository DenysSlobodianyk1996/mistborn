import { useSyncExternalStore } from 'react';

/**
 * The waiting new version, if any. The service worker registration
 * (registerServiceWorker in main.tsx) offers it; the UpdatePrompt shows it.
 * A plain store keeps the prompt testable without a service worker.
 */
type Apply = () => void;

let offered: Apply | null = null;
const listeners = new Set<() => void>();

function set(next: Apply | null) {
  offered = next;
  listeners.forEach((listener) => listener());
}

/** A new version is installed and waiting; `apply` activates it and reloads. */
export function offerUpdate(apply: Apply): void {
  set(apply);
}

export function dismissUpdate(): void {
  set(null);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** The pending update's `apply`, or null when the app is up to date. */
export function useOfferedUpdate(): Apply | null {
  return useSyncExternalStore(subscribe, () => offered);
}
