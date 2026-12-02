import { Navigate, Route, Routes } from 'react-router';
import { LocaleProvider } from '../i18n/LocaleProvider';
import { AndroidBackButton } from '../native/AndroidBackButton';
import { AppShell } from './shell/AppShell';
import { MetalScreen } from './metal/MetalScreen';
import { PlaceholderScreen } from './shell/PlaceholderScreen';
import { WheelScreen } from './wheel/WheelScreen';

/**
 * Routes (spec #1): `/` Wheel, `/metal/:id` Metal detail, `/glossary`, `/settings`. The router itself is
 * chosen by the entry point (HashRouter in main.tsx, MemoryRouter in tests).
 */
export function App() {
  return (
    <LocaleProvider>
      <AndroidBackButton />
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<WheelScreen />} />
          <Route path="metal/:id" element={<MetalScreen />} />
          <Route path="glossary" element={<PlaceholderScreen title="navGlossary" />} />
          <Route path="settings" element={<PlaceholderScreen title="navSettings" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </LocaleProvider>
  );
}
