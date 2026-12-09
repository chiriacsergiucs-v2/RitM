// Find-it harness (docs/flow-05/ui-tests.md §2; ADR-017): renders the bare app (real router and shell) at a phone or
// desktop width, in a light or dark system theme, with a fixed clock and an optional signed-in account. Domain `data/`
// fakes join the services as each domain lands (no domain data interface exists yet). Queries are by role, label and
// visible text only (ESLint refuses selectors in tests/find-it).
import { render, screen, type RenderResult } from '@testing-library/react';
import userEvent, { type UserEvent } from '@testing-library/user-event';
import { expect } from 'vitest';
import { App } from '../../src/app/App.tsx';
import { href } from '../../src/app/router.tsx';
import type { Account } from '../../src/app/services.tsx';
import type { AccountId } from '../../src/shared/ids.ts';
import type { Instant } from '../../src/shared/time.ts';

export const WIDTHS = [390, 1280] as const;
export type Width = (typeof WIDTHS)[number];

export const CLIENT: Account = { id: '0b6a1e1c-6d1f-4b8e-9a51-3f3c1a2b4c5d' as AccountId, email: 'ana@example.test' };

export interface RenderAppOptions {
  route?: string;
  width?: Width;
  account?: Account | null;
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

export function renderApp(options: RenderAppOptions = {}): RenderResult & { user: UserEvent } {
  const { route = '/', width = 390, account = null, now = '2026-12-08T10:00:00.000Z', theme = 'light' } = options;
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
  window.history.replaceState(null, '', href(route));
  const user = userEvent.setup();
  const result = render(<App services={{ account, now: () => now as Instant }} />);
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
