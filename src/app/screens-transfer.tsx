// The transfer screens mounted by route id (FLOW 12 wave B): the import wizard RT-26..RT-30 (F-023). Each case wraps
// its screen in a RouteGuard with its feature; kept apart so domain work does not collide in App.tsx. Returns null for
// a route id this domain does not own. Each case is inside its feature constant's branch (T-201).
import { useMemo, type ReactElement } from 'react';
import {
  ColumnsScreen,
  ExercisesScreen,
  FileScreen,
  PreviewScreen,
  ResultScreen,
  transferData,
  type TransferContext,
  type TransferData,
} from '../domains/transfer/index.ts';
import { isIanaZone, type IanaZone } from '../shared/time.ts';
import { RouteGuard } from './RouteGuard.tsx';
import { href, useRouter } from './router.tsx';
import { useOnlineStatus, useServices } from './services.tsx';

/**
 * The transfer `data/` implementation the screens use. `AppData` (services.tsx, a shared file) has no transfer entry;
 * tests replace this slot with an in-memory fake, as strength does (G-031, G-071).
 */
export const transferSlot: { data: TransferData; zone: IanaZone | null } = { data: transferData, zone: null };

function deviceZone(): IanaZone {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return isIanaZone(zone) ? zone : ('UTC' as IanaZone);
}

const BASE = __FEATURE_F_023__ ? '/cont/import' : '';

function useTransferContext(): TransferContext | null {
  const { account } = useServices();
  const { navigate } = useRouter();
  const online = useOnlineStatus();
  return useMemo(() => {
    if (!account) return null;
    return {
      data: transferSlot.data,
      accountId: account.id,
      online,
      zone: transferSlot.zone ?? deviceZone(),
      nav: {
        file: BASE,
        columns: `${BASE}/coloane`,
        exercises: `${BASE}/exercitii`,
        preview: `${BASE}/previzualizare`,
        result: `${BASE}/rezultat`,
        account: '/cont',
        workouts: __FEATURE_F_018__ ? '/antrenamente' : '/cont',
        href,
        go: navigate,
      },
    };
  }, [account, online, navigate]);
}

function Screen({ render }: { render: (ctx: TransferContext) => ReactElement | null }): ReactElement | null {
  const ctx = useTransferContext();
  return ctx ? render(ctx) : null;
}

export function transferScreen(routeId: string): ReactElement | null {
  if (__FEATURE_F_023__) {
    const screens: Record<string, (ctx: TransferContext) => ReactElement | null> = {
      'RT-26': (ctx) => <FileScreen ctx={ctx} />,
      'RT-27': (ctx) => <ColumnsScreen ctx={ctx} />,
      'RT-28': (ctx) => <ExercisesScreen ctx={ctx} />,
      'RT-29': (ctx) => <PreviewScreen ctx={ctx} />,
      'RT-30': (ctx) => <ResultScreen ctx={ctx} />,
    };
    const render = screens[routeId];
    if (render) {
      return (
        <RouteGuard auth="signedIn" features={['F-023']}>
          <Screen render={render} />
        </RouteGuard>
      );
    }
  }
  return null;
}
