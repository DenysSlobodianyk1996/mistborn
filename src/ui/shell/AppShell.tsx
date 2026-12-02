import { NavLink, Outlet } from 'react-router';
import { useStrings } from '../../i18n';
import { Pwa } from '../../pwa/Pwa';
import './shell.css';

/** Mist background, the current screen, and the bottom navigation. */
export function AppShell() {
  const t = useStrings();
  return (
    <div className="shell">
      <div className="mist" aria-hidden="true">
        <span className="mist__layer mist__layer--1" />
        <span className="mist__layer mist__layer--2" />
        <span className="mist__layer mist__layer--3" />
      </div>
      <main className="shell__main">
        <Outlet />
      </main>
      <nav className="nav" aria-label={t.navLabel}>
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
      <Pwa />
    </div>
  );
}
