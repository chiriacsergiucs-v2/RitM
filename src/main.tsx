// Toolchain placeholder (WP-011): mounts an empty root so typecheck, tests and build have an entry.
// The app shell, routes and visible text arrive with WP-022.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

const container = document.getElementById('root');
if (container) {
  createRoot(container).render(
    <StrictMode>
      <main />
    </StrictMode>,
  );
}
