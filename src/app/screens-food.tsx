// The food screens mounted by route id (FLOW 12). Each case wraps its screen in a RouteGuard with its features; kept
// apart so domain work does not collide in App.tsx. Returns null for a route id this domain does not own. The screens
// are composed from the food public index (EN-3); their links are built here from the route constants (UI-D02), and
// the entry points of disabled features (copy F-032, energy only F-033) are not passed (ADR-015, RV3-025).
import { useEffect, useMemo, type ReactElement } from 'react';
import {
  EnergyOnlyScreen,
  FoodDayScreen,
  FoodEntryScreen,
  LabelEntryScreen,
  type FoodContext,
  type FoodNav,
  type LabelEntryMode,
} from '../domains/food/index.ts';
import { parseUuid, type Uuid } from '../shared/ids.ts';
import { civilDateAt, isIanaZone, parseCivilDate, type CivilDate, type IanaZone } from '../shared/time.ts';
import { NotFound } from './NotFound.tsx';
import { RouteGuard } from './RouteGuard.tsx';
import { FOOD_PATHS } from './routes-food.ts';
import { href, useRouter } from './router.tsx';
import { useOnlineStatus, useServices } from './services.tsx';

/** The device's zone (D-306, D-307: only the default date depends on it; a stored date never does). */
function deviceZone(): IanaZone {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return (isIanaZone(zone) ? zone : 'UTC') as IanaZone;
}

/** The services and links every food screen needs; null until the account is known (the guard waits for it). */
export function useFoodContext(): FoodContext | null {
  const { account, data, now } = useServices();
  const { navigate } = useRouter();
  const online = useOnlineStatus();
  const zone = useMemo(() => deviceZone(), []);
  // The date when the screen opened (D-306), fixed for the screen's life.
  const today = useMemo(() => civilDateAt(now(), zone), [now, zone]);
  const nav = useMemo<FoodNav>(
    () => ({
      day: (date) => `${FOOD_PATHS.food}/${date}`,
      entry: (id) => `${FOOD_PATHS.entry}/${id}`,
      edit: (id) => `${FOOD_PATHS.entry}/${id}/editeaza`,
      add: (params = {}) => {
        const query = new URLSearchParams();
        if (params.date) query.set('data', params.date);
        if (params.copy) query.set('copiaza', params.copy);
        if (params.replace) query.set('inlocuieste', params.replace);
        const text = query.toString();
        return text ? `${FOOD_PATHS.add}?${text}` : FOOD_PATHS.add;
      },
      energy: (date) => (date ? `${FOOD_PATHS.energy}?data=${date}` : FOOD_PATHS.energy),
      href,
      go: (path, options) => navigate(path, options),
      // UI-D22: back when the previous entry is the parent, otherwise replace with the parent; never push.
      back: (parent) => {
        const state = window.history.state as { ritmPrev?: string } | null;
        if (state?.ritmPrev === parent) window.history.back();
        else navigate(parent, { replace: true });
      },
    }),
    [navigate],
  );
  if (!account) return null;
  return { data: data.food, accountId: account.id, nav, today, zone, online };
}

const dateParam = (raw: string | null): CivilDate | null => {
  const parsed = parseCivilDate(raw ?? '');
  return parsed.ok ? parsed.value : null;
};
const uuidParam = (raw: string | null | undefined): Uuid | null => {
  const parsed = parseUuid(raw ?? '');
  return parsed.ok ? parsed.value : null;
};

/** RT-06: `/mancare` opens today's day. */
function TodayRedirect(): null {
  const ctx = useFoodContext();
  useEffect(() => {
    if (ctx) ctx.nav.go(ctx.nav.day(ctx.today), { replace: true });
  }, [ctx]);
  return null;
}

function DayRoute({ date }: { date: string }): ReactElement | null {
  const ctx = useFoodContext();
  const day = dateParam(date);
  if (!day) return <NotFound />;
  if (!ctx) return null;
  return (
    <FoodDayScreen
      {...ctx}
      date={day}
      addItems={__FEATURE_F_033__ ? ['label', 'energyOnly'] : ['label']}
      canCopy={__FEATURE_F_032__}
    />
  );
}

function LabelRoute({ editId }: { editId?: string }): ReactElement | null {
  const ctx = useFoodContext();
  const { search } = useRouter();
  if (!ctx) return null;
  const query = new URLSearchParams(search);
  let mode: LabelEntryMode | null;
  if (editId !== undefined) {
    const id = uuidParam(editId);
    mode = id ? { kind: 'edit', entryId: id } : null;
  } else if (__FEATURE_F_032__ && query.has('copiaza')) {
    const id = uuidParam(query.get('copiaza'));
    mode = id ? { kind: 'copy', sourceId: id } : null;
  } else if (__FEATURE_F_033__ && query.has('inlocuieste')) {
    const id = uuidParam(query.get('inlocuieste'));
    mode = id ? { kind: 'replace', sourceId: id, date: dateParam(query.get('data')) } : null;
  } else mode = { kind: 'new', date: dateParam(query.get('data')) };
  if (!mode) return <NotFound />;
  return <LabelEntryScreen {...ctx} mode={mode} />;
}

function EnergyRoute(): ReactElement | null {
  const ctx = useFoodContext();
  const { search } = useRouter();
  if (!ctx) return null;
  return <EnergyOnlyScreen {...ctx} date={dateParam(new URLSearchParams(search).get('data'))} />;
}

function EntryRoute({ id }: { id: string }): ReactElement | null {
  const ctx = useFoodContext();
  const entryId = uuidParam(id);
  if (!entryId) return <NotFound />;
  if (!ctx) return null;
  return <FoodEntryScreen {...ctx} entryId={entryId} canCopy={__FEATURE_F_032__} canReplace={__FEATURE_F_033__} />;
}

export function foodScreen(routeId: string, params: Record<string, string>): ReactElement | null {
  // With every food feature off the whole body, and with it FOOD_PATHS, folds away (T-201).
  if (!(__FEATURE_F_014__ || __FEATURE_F_017__ || __FEATURE_F_032__ || __FEATURE_F_033__)) return null;
  switch (routeId) {
    case 'RT-06':
      return (
        <RouteGuard auth="signedIn" features={['F-017']}>
          <TodayRedirect />
        </RouteGuard>
      );
    case 'RT-07':
      return (
        <RouteGuard auth="signedIn" features={['F-017']}>
          <DayRoute date={params.data ?? ''} />
        </RouteGuard>
      );
    case 'RT-08':
      return (
        <RouteGuard auth="signedIn" features={['F-014']}>
          <LabelRoute />
        </RouteGuard>
      );
    case 'RT-09':
      return (
        <RouteGuard auth="signedIn" features={['F-033']}>
          <EnergyRoute />
        </RouteGuard>
      );
    case 'RT-10':
      return (
        <RouteGuard auth="signedIn" features={['F-017']}>
          <EntryRoute id={params.id ?? ''} />
        </RouteGuard>
      );
    case 'RT-11':
      return (
        <RouteGuard auth="signedIn" features={['F-014']}>
          <LabelRoute editId={params.id ?? ''} />
        </RouteGuard>
      );
    default:
      return null;
  }
}
