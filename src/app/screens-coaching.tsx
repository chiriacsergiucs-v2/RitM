// The coaching screens mounted by route id (FLOW 12). Each case wraps its screen in a RouteGuard with its features; kept
// apart so domain work does not collide in App.tsx. Returns null for a route id this domain does not own.
// Consent screens (WP-050, WP-058, WP-051, WP-052) are composed here: the shell gives them the account, the consent
// `data/`, ready hrefs built from the route constants (UI-D02) and, for SCR-040, the display name through identity
// (consent imports no other domain, domains.md › V1 TypeScript edges).
import { useCallback, useEffect, useState, type ReactElement } from 'react';
import {
  ConnectionsScreen,
  InvitationEntry,
  InviteScreen,
  PendingInvitationsScreen,
  SharingScreen,
} from '../domains/consent/index.ts';
import { t } from '../platform/i18n/index.ts';
import type { OperationId } from '../shared/ids.ts';
import { useToast } from '../ui-kit/index.ts';
import { RouteGuard } from './RouteGuard.tsx';
import { PATHS } from './routes.ts';
import { href, useRouter } from './router.tsx';
import { useServices } from './services.tsx';

/** `<origin><base>` of this app, for the invitation link (D-410). */
const appRoot = (): string => `${window.location.origin}${href('/').replace(/\/$/, '')}`;

function ConnectionsRoute(): ReactElement {
  const { data } = useServices();
  return (
    <ConnectionsScreen
      data={data.consent}
      hrefs={{
        haveCode: href(PATHS.invitation),
        invite: href('/conexiuni/invita'),
        pending: href('/conexiuni/invitatii'),
        sharing: (id) => href(`/conexiuni/antrenor/${encodeURIComponent(id)}`),
        client: null, // SCR-042 is F-090 (WP-059)
      }}
    />
  );
}

function InvitationRoute(): ReactElement | null {
  const { account, data } = useServices();
  const { navigate } = useRouter();
  const toast = useToast();
  const onSignInNeeded = useCallback(
    () => navigate(`${PATHS.signIn}?next=${encodeURIComponent(PATHS.invitation)}`, { replace: true }),
    [navigate],
  );
  const sharingHrefFor = useCallback(
    async (trainerEmail: string) => {
      const listed = await data.consent.listMyConnections();
      const found = listed.ok
        ? listed.value.find((c) => c.myPosition === 'client' && c.trainerEmail === trainerEmail)
        : undefined;
      return found ? href(`/conexiuni/antrenor/${encodeURIComponent(found.relationshipId)}`) : null;
    },
    [data.consent],
  );
  return (
    <InvitationEntry
      data={data.consent}
      accountId={account?.id ?? null}
      onSignInNeeded={onSignInNeeded}
      onAccepted={() => navigate(PATHS.journal, { replace: true })}
      onDeclined={() => {
        navigate(PATHS.journal, { replace: true });
        // After the route change, which dismisses earlier toasts (CMP-015).
        setTimeout(() => toast.show({ text: t('inv.declined'), tone: 'info' }), 0);
      }}
      sharingHrefFor={sharingHrefFor}
    />
  );
}

function InviteRoute(): ReactElement | null {
  const { account, data } = useServices();
  const [askName, setAskName] = useState<boolean | null>(null);
  useEffect(() => {
    let live = true;
    void data.identity.getMyProfile().then((profile) => {
      if (live) setAskName(profile.ok ? profile.value.displayName === null : false);
    });
    return () => {
      live = false;
    };
  }, [data.identity]);
  if (!account) return null;
  return (
    <InviteScreen
      data={data.consent}
      accountId={account.id}
      askName={askName}
      saveName={async (displayName) => {
        const saved = await data.identity.updateDisplayName(
          { displayName },
          { operationId: crypto.randomUUID() as OperationId, accountId: account.id },
        );
        return saved.ok;
      }}
      appRoot={appRoot()}
      invitationPath={PATHS.invitation}
    />
  );
}

function PendingRoute(): ReactElement | null {
  const { account, data } = useServices();
  if (!account) return null;
  return (
    <PendingInvitationsScreen
      data={data.consent}
      accountId={account.id}
      appRoot={appRoot()}
      invitationPath={PATHS.invitation}
    />
  );
}

function SharingRoute({ relationshipId }: { relationshipId: string }): ReactElement | null {
  const { account, data } = useServices();
  if (!account) return null;
  return <SharingScreen data={data.consent} accountId={account.id} relationshipId={relationshipId} />;
}

export function coachingScreen(routeId: string, params: Record<string, string>): ReactElement | null {
  // Every consent route sits under F-020; a build without it drops this module's screens and paths (T-201).
  if (!__FEATURE_F_020__) return null;
  switch (routeId) {
    case 'RT-17':
      return (
        <RouteGuard auth="signedIn" features={['F-020']}>
          <ConnectionsRoute />
        </RouteGuard>
      );
    case 'RT-18':
      return (
        <RouteGuard auth="signedIn" features={['F-020', 'F-021']}>
          <SharingRoute relationshipId={params.relatieId ?? ''} />
        </RouteGuard>
      );
    case 'RT-19':
      return (
        <RouteGuard auth="signedIn" features={['F-020']}>
          <InviteRoute />
        </RouteGuard>
      );
    case 'RT-20':
      return (
        <RouteGuard auth="signedIn" features={['F-020', 'F-067']}>
          <PendingRoute />
        </RouteGuard>
      );
    case 'RT-24':
      return (
        <RouteGuard auth="any" features={['F-020']}>
          <InvitationRoute />
        </RouteGuard>
      );
    default:
      return null;
  }
}
