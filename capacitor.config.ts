import type { CapacitorConfig } from '@capacitor/cli';

// The Android app wraps the Capacitor-mode web build (`npm run build:android`),
// bundled into the APK/AAB, so it works offline from the first launch with no
// service worker. Debug builds add a `.debug` suffix (android/app/build.gradle).
const config: CapacitorConfig = {
  appId: 'app.allomancywheel',
  appName: 'Коло Алломантії',
  webDir: 'dist',
  backgroundColor: '#0E1013',
};

export default config;
