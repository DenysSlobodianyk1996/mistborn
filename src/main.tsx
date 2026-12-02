import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/cormorant-garamond/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import './design/tokens.css';
import { registerServiceWorker } from './pwa/register';
import { App } from './ui/App';

registerServiceWorker();

const root = document.getElementById('root');
if (!root) throw new Error('#root missing from index.html');

// Hash routing works on GitHub Pages sub-paths and inside Capacitor alike.
createRoot(root).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
);
