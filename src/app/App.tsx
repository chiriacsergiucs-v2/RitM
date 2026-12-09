// The composition root: services, router, shell and the mounted routes (ADR-015). An unmatched path renders SCR-003.
import type { ReactElement } from 'react';
import { AppShell } from './AppShell.tsx';
import { NotFound } from './NotFound.tsx';
import { RouteErrorBoundary } from './RouteErrorBoundary.tsx';
import { matchRoute } from './routes.ts';
import { RouterProvider, useRouter } from './router.tsx';
import { defaultServices, ServicesProvider, type AppServices } from './services.tsx';

function Outlet(): ReactElement {
  const { path } = useRouter();
  const match = matchRoute(path);
  return <RouteErrorBoundary resetKey={path}>{match ? null : <NotFound />}</RouteErrorBoundary>;
}

export function App({ services = defaultServices }: { services?: AppServices }): ReactElement {
  return (
    <ServicesProvider value={services}>
      <RouterProvider>
        <AppShell>
          <Outlet />
        </AppShell>
      </RouterProvider>
    </ServicesProvider>
  );
}
