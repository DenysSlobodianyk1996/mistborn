import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { App } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';

/**
 * The Android hardware back button inside the app (Capacitor). It closes what
 * is open before leaving: the Metal detail (or any other screen) goes back to
 * the Wheel, and only on the Wheel does it leave the app. In the browser it does
 * nothing; the browser's own back button walks the hash history.
 */
export function AndroidBackButton() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  // The listener is added once; it reads the current route through this ref.
  const onWheel = useRef(pathname === '/');
  useEffect(() => {
    onWheel.current = pathname === '/';
  }, [pathname]);

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    const listener = App.addListener('backButton', () => {
      if (onWheel.current) void App.exitApp();
      else void navigate('/', { replace: true });
    });
    return () => void listener.then((handle) => handle.remove());
  }, [navigate]);

  return null;
}
