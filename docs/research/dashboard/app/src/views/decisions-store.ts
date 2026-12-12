// Decisions recorded in this browser only (localStorage), keyed `order:<n>` for the decision queue and by entry id for
// the approval sheet. They never reach the repository: the export file is what the team carries over.
import { useCallback, useEffect, useState } from 'react';
import { readStored, writeStored } from '../ctx.tsx';

export type Decision = { d?: 'approve' | 'defer' | 'reject' | 'discuss' | undefined; n?: string | undefined };
export type Decisions = Record<string, Decision>;
const KEY = 'ritm-plan-decisions';
const EVENT = 'ritm-plan-decisions';

function load(): Decisions {
  try {
    return JSON.parse(readStored(KEY) ?? '{}') as Decisions;
  } catch {
    return {};
  }
}

export function useDecisions(): [Decisions, (key: string, patch: Decision) => void, () => void] {
  const [state, setState] = useState<Decisions>(load);
  useEffect(() => {
    const sync = () => setState(load());
    window.addEventListener(EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);
  const set = useCallback((key: string, patch: Decision) => {
    const all = load();
    const next = { ...(all[key] ?? {}), ...patch };
    if (!next.d && !next.n) delete all[key];
    else all[key] = next;
    writeStored(KEY, JSON.stringify(all));
    window.dispatchEvent(new Event(EVENT));
  }, []);
  const clear = useCallback(() => {
    writeStored(KEY, '{}');
    window.dispatchEvent(new Event(EVENT));
  }, []);
  return [state, set, clear];
}
