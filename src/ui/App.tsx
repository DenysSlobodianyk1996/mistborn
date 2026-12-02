import { Navigate, Route, Routes } from 'react-router';
import { LocaleProvider } from '../i18n/LocaleProvider';
import { AndroidBackButton } from '../native/AndroidBackButton';
import { useReadingProgress } from '../settings';
import { SpoilerProvider } from '../settings/SpoilerProvider';
import { AppShell } from './shell/AppShell';
import { MetalScreen } from './metal/MetalScreen';
import { PlaceholderScreen } from './shell/PlaceholderScreen';
import { AboutScreen } from './settings/AboutScreen';
import { SettingsScreen } from './settings/SettingsScreen';
import { WelcomeScreen } from './settings/WelcomeScreen';
import { WheelScreen } from './wheel/WheelScreen';

/**
 * Routes (spec #1): `/` Wheel, `/metal/:id` Metal detail, `/glossary`, `/settings`, `/about`. The router itself is
 * chosen by the entry point (HashRouter in main.tsx, MemoryRouter in tests).
 */
export function App() {
  return (
    <LocaleProvider>
      <AndroidBackButton />
      <SpoilerProvider>
        <FirstLaunchGate />
      </SpoilerProvider>
    </LocaleProvider>
  );
}

/** On first launch the Welcome screen asks the Reading progress before anything else shows. */
function FirstLaunchGate() {
  if (useReadingProgress() === null) return <WelcomeScreen />;
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<WheelScreen />} />
        <Route path="metal/:id" element={<MetalScreen />} />
        <Route path="glossary" element={<PlaceholderScreen title="navGlossary" />} />
        <Route path="settings" element={<SettingsScreen />} />
        <Route path="about" element={<AboutScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
