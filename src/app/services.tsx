// What the shell needs from outside: the signed-in account and the clock. Production passes the real session once
// identity lands (WP-031); the find-it harness passes fakes (ui-tests.md §2). No global store (ADR-011).
import { createContext, useContext, useSyncExternalStore, type ReactElement, type ReactNode } from 'react';
import type { AccountId } from '../shared/ids.ts';
import type { Instant } from '../shared/time.ts';

export type Account = { id: AccountId; email: string };

export interface AppServices {
  /** The signed-in account, or null when signed out. */
  account: Account | null;
  /** The clock; tests fix it (ADR-013). */
  now: () => Instant;
}

export const defaultServices: AppServices = {
  account: null,
  now: () => new Date().toISOString() as Instant,
};

const ServicesContext = createContext<AppServices>(defaultServices);

export function ServicesProvider({ value, children }: { value: AppServices; children: ReactNode }): ReactElement {
  return <ServicesContext.Provider value={value}>{children}</ServicesContext.Provider>;
}

export function useServices(): AppServices {
  return useContext(ServicesContext);
}

const subscribeOnline = (notify: () => void) => {
  window.addEventListener('online', notify);
  window.addEventListener('offline', notify);
  return () => {
    window.removeEventListener('online', notify);
    window.removeEventListener('offline', notify);
  };
};

/** `navigator.onLine`, kept current by the browser's online and offline events (navigation.md §10). */
export function useOnlineStatus(): boolean {
  return useSyncExternalStore(
    subscribeOnline,
    () => navigator.onLine,
    () => true,
  );
}
