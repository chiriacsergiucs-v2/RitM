// Find-it harness (docs/flow-05/ui-tests.md §2; ADR-017): renders the bare app (real router and shell) at a phone or
// desktop width, in a light or dark system theme, with a fixed clock and an optional signed-in account. Domain `data/`
// fakes join the services as each domain lands (no domain data interface exists yet). Queries are by role, label and
// visible text only (ESLint refuses selectors in tests/find-it).
import { render, screen, type RenderResult } from '@testing-library/react';
import userEvent, { type UserEvent } from '@testing-library/user-event';
import { expect } from 'vitest';
import { App } from '../../src/app/App.tsx';
import { href } from '../../src/app/router.tsx';
import type { Account, AppData } from '../../src/app/services.tsx';
import type { AccountId } from '../../src/shared/ids.ts';
import type { Instant } from '../../src/shared/time.ts';
import { fakeCoaching, fakeTrainerReads } from './fakes/coaching.ts';
import { fakeConsent } from './fakes/consent.ts';
import { fakeFood } from './fakes/food.ts';
import { fakeIdentity } from './fakes/identity.ts';
import { fakeStrength } from './fakes/strength.ts';
import { fakeTransfer } from './fakes/transfer.ts';

export const WIDTHS = [390, 1280] as const;
export type Width = (typeof WIDTHS)[number];

export const CLIENT: Account = { id: '0b6a1e1c-6d1f-4b8e-9a51-3f3c1a2b4c5d' as AccountId, email: 'ana@example.test' };

export interface RenderAppOptions {
  route?: string;
  width?: Width;
  /** The signed-in account; `'restore'` lets the app restore the session from `data.identity` as production does. */
  account?: Account | null | 'restore';
  /** In-memory `data/` fakes (ui-tests.md §2 rule 1); missing ones get a default fake. */
  data?: Partial<AppData>;
  /** ISO instant; ADR-013 tests use 2026-12-07 and 2026-12-08 (TV vectors). */
  now?: string;
  theme?: 'light' | 'dark';
}

function mediaMatches(query: string, width: number, theme: 'light' | 'dark'): boolean {
  return query.split(',').some((part) => {
    const conditions = [...part.matchAll(/\(([^)]+)\)/g)].map((m) => (m[1] ?? '').trim());
    return conditions.every((condition) => {
      const [feature = '', rawValue = ''] = condition.split(':').map((s) => s.trim());
      const px = Number.parseFloat(rawValue);
      if (feature === 'min-width') return width >= px;
      if (feature === 'max-width') return width <= px;
      if (feature === 'prefers-color-scheme') return rawValue === theme;
      if (feature === 'pointer') return rawValue === (width < 1024 ? 'coarse' : 'fine');
      return false;
    });
  });
}

/** The trainer reads default to an empty in-memory fake (nothing readable), unless a test passes its own. */
function defaultTrainerReads(data: Partial<AppData> | undefined): Pick<AppData, 'strengthTrainer' | 'foodTrainer'> {
  const reads = fakeTrainerReads({ readable: () => false, nutritionReadable: () => false });
  return { strengthTrainer: data?.strengthTrainer ?? reads.strength, foodTrainer: data?.foodTrainer ?? reads.food };
}

export function renderApp(options: RenderAppOptions = {}): RenderResult & { user: UserEvent } {
  const { route = '/', width = 390, account = null, now = '2026-12-08T10:00:00.000Z', theme = 'light' } = options;
  const data: AppData = {
    identity: options.data?.identity ?? fakeIdentity(),
    food: options.data?.food ?? fakeFood(),
    consent: options.data?.consent ?? fakeConsent(),
    strength: options.data?.strength ?? fakeStrength(),
    transfer: options.data?.transfer ?? fakeTransfer(),
    coaching: options.data?.coaching ?? fakeCoaching({ me: CLIENT.id, role: 'client' }),
    ...defaultTrainerReads(options.data),
    ...(options.data?.zone ? { zone: options.data.zone } : {}),
    ...(options.data?.saveFile ? { saveFile: options.data.saveFile } : {}),
    resendPending: options.data?.resendPending ?? (async () => undefined),
  };
  Object.defineProperty(window, 'innerWidth', { configurable: true, value: width });
  window.matchMedia = (query: string) =>
    ({
      matches: mediaMatches(query, width, theme),
      media: query,
      onchange: null,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      addListener: () => undefined,
      removeListener: () => undefined,
      dispatchEvent: () => false,
    }) as MediaQueryList;
  // A fresh tab on a fresh device: nothing kept from an earlier test (SCR-001 keeps the typed address per tab).
  window.sessionStorage.clear();
  window.localStorage.clear();
  window.history.replaceState(null, '', href(route));
  const user = userEvent.setup();
  const services = {
    now: () => now as Instant,
    data,
    ...(account === 'restore' ? {} : { account }),
  };
  const result = render(<App services={services} />);
  return { ...result, user };
}

/** A-02: exactly one h1 and no skipped heading levels. */
export function expectHeadingOutline(): void {
  const levels = screen.getAllByRole('heading').map((h) => Number(h.tagName.slice(1)));
  expect(levels.filter((level) => level === 1)).toHaveLength(1);
  levels.reduce((previous, level) => {
    expect(level - previous).toBeLessThanOrEqual(1);
    return level;
  }, 0);
}
