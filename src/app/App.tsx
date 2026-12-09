// The composition root: services, router, shell and the mounted routes (ADR-015). An unmatched path renders SCR-003.
// Screens are composed here from each domain's public index (EN-3); links between domains are built from the route
// constants (UI-D02).
import { Fragment, useEffect, type ReactElement } from 'react';
import { AccountScreen, SignInScreen, type Session } from '../domains/identity/index.ts';
import type { MessageKey } from '../platform/i18n/index.ts';
import { AppShell } from './AppShell.tsx';
import { NotFound } from './NotFound.tsx';
import { RouteErrorBoundary } from './RouteErrorBoundary.tsx';
import { RouteGuard } from './RouteGuard.tsx';
import { matchRoute, PATHS, safeNext } from './routes.ts';
import { coachingScreen } from './screens-coaching.tsx';
import { foodScreen } from './screens-food.tsx';
import { strengthScreen } from './screens-strength.tsx';
import { transferScreen } from './screens-transfer.tsx';
import { href, RouterProvider, useRouter } from './router.tsx';
import { defaultServices, ServicesProvider, useServices, type AppServices } from './services.tsx';

/** RT-01: `/` opens the journal when signed in, sign-in otherwise. */
function RootRedirect(): null {
  const { account } = useServices();
  const { navigate } = useRouter();
  useEffect(() => {
    navigate(account ? PATHS.journal : PATHS.signIn, { replace: true });
  }, [account, navigate]);
  return null;
}

/** RT-02 SCR-001: after sign-in, open `next` when it is a same-origin path (navigation.md §8), else the journal. */
function SignInRoute(): ReactElement {
  const { data, signedIn } = useServices();
  const { search, navigate } = useRouter();
  const next = safeNext(new URLSearchParams(search).get('next'));
  const haveCodeHref = __FEATURE_F_020__ ? href(`${PATHS.signIn}?next=${encodeURIComponent(PATHS.invitation)}`) : null;
  const onSignedIn = (session: Session) => {
    // One update: the route changes and the account is set together, so no guard sees one without the other.
    navigate(next ?? PATHS.journal, { replace: true });
    signedIn(session);
  };
  return (
    <SignInScreen
      identity={data.identity}
      invitationContext={next === PATHS.invitation}
      haveCodeHref={haveCodeHref}
      onSignedIn={onSignedIn}
    />
  );
}

/** SCR-002 rows of the enabled features (ADR-015): the import (F-023) and export (F-060) entries. */
const ACCOUNT_LINKS: ReadonlyArray<{ to: string; labelKey: MessageKey }> = [
  ...(__FEATURE_F_023__ ? [{ to: href('/cont/import'), labelKey: 'account.import' } as const] : []),
  ...(__FEATURE_F_060__ ? [{ to: href('/cont/export'), labelKey: 'account.export' } as const] : []),
];

/** RT-03 SCR-002. */
function AccountRoute(): ReactElement {
  const { account, data, signOut } = useServices();
  const { navigate } = useRouter();
  return (
    <AccountScreen
      identity={data.identity}
      sessionEmail={account?.email ?? ''}
      links={ACCOUNT_LINKS}
      onSignOut={() => signOut(() => navigate(PATHS.signIn, { replace: true }))}
    />
  );
}

function Outlet(): ReactElement | null {
  const { path } = useRouter();
  const { restoring } = useServices();
  if (restoring) return null;
  const match = matchRoute(path);
  let screen: ReactElement;
  switch (match?.route.id) {
    case 'RT-01':
      screen = <RootRedirect />;
      break;
    case 'RT-02':
      screen = (
        <RouteGuard auth="signedOut" features={['F-001']}>
          <SignInRoute />
        </RouteGuard>
      );
      break;
    case 'RT-03':
      screen = (
        <RouteGuard auth="signedIn" features={['F-001']}>
          <AccountRoute />
        </RouteGuard>
      );
      break;
    default:
      screen = (match &&
        (foodScreen(match.route.id, match.params) ??
          strengthScreen(match.route.id, match.params) ??
          coachingScreen(match.route.id, match.params) ??
          transferScreen(match.route.id))) ?? <NotFound />;
  }
  return (
    <RouteErrorBoundary resetKey={path}>
      {/* Keyed by path: each route's guard and local state start fresh. */}
      <Fragment key={path}>{screen}</Fragment>
    </RouteErrorBoundary>
  );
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
