import { NavLink, Outlet } from 'react-router';
import { useStrings } from '../../i18n';
import { Pwa } from '../../pwa/Pwa';
import { useLayout } from '../layout/useLayout';
import { LocaleSwitch } from './LocaleSwitch';
import './shell.css';

/**
 * Mist background, the current screen, and the navigation: a bottom bar on
 * phones, the top header (with the Locale switch) on wide screens
 * (design: Desktop.dc.html). `data-layout` carries the Layout for CSS.
 */
export function AppShell() {
  const t = useStrings();
  const layout = useLayout();
  return (
    <div className="shell" data-layout={layout}>
      <div className="mist" aria-hidden="true">
        <span className="mist__layer mist__layer--1" />
        <span className="mist__layer mist__layer--2" />
        <span className="mist__layer mist__layer--3" />
      </div>
      {layout === 'wide' && (
        <header className="topbar" aria-label={t.appTitle}>
          <p className="topbar__title">{t.appTitle}</p>
          <div className="topbar__actions">
            <Nav variant="top" />
            <span className="topbar__divider" aria-hidden="true" />
            <LocaleSwitch />
          </div>
        </header>
      )}
      <main className="shell__main">
        <Outlet />
      </main>
      {layout === 'phone' && <Nav variant="bottom" />}
      <Pwa />
    </div>
  );
}

function Nav({ variant }: { variant: 'top' | 'bottom' }) {
  const t = useStrings();
  return (
    <nav className={`nav nav--${variant}`} aria-label={t.navLabel}>
      <NavLink to="/" end className="nav__link">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="nav__icon nav__icon--wheel">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="4" />
          <path d="M12 3v5M12 16v5M3 12h5M16 12h5" />
        </svg>
        {t.navWheel}
      </NavLink>
      <NavLink to="/glossary" className="nav__link">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="nav__icon">
          <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" />
          <path d="M5 17a3 3 0 0 1 3-3h11" />
        </svg>
        {t.navGlossary}
      </NavLink>
      <NavLink to="/settings" className="nav__link">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="nav__icon">
          <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
          <circle cx="16" cy="7" r="2" />
          <circle cx="10" cy="17" r="2" />
        </svg>
        {t.navSettings}
      </NavLink>
    </nav>
  );
}
