// App entry (ADR-003): tokens and styles, the composition root, and the service worker in production (WP-029).
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './ui-kit/tokens.css';
import './ui-kit/ui-kit.css';
import './app/styles.css';
import { App } from './app/App.tsx';
import { registerServiceWorker } from './app/pwa/update.ts';

const container = document.getElementById('root');
if (container) {
  createRoot(container).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
  registerServiceWorker();
}
