// CMP-015 ToastRegion and useToast (design-system.md §9): one toast at a time in a polite live region; no timer
// (UI-D19, D-342): a toast is dismissed by the next show, by its action, or when `routeKey` changes.
import { createContext, useContext, useMemo, useState, type ReactElement, type ReactNode } from 'react';

export interface Toast {
  id: string;
  text: string;
  tone: 'ok' | 'info';
  action?: { label: string; onPress: () => void };
}

type ToastApi = { show(toast: Omit<Toast, 'id'>): void; dismiss(id: string): void };
const ToastContext = createContext<{ api: ToastApi; current: Toast | null } | null>(null);

let counter = 0;

export function ToastProvider({ routeKey, children }: { routeKey: string; children: ReactNode }): ReactElement {
  const [state, setState] = useState<{ toast: Toast | null; routeKey: string }>({ toast: null, routeKey });
  // A route change dismisses the toast (derived during render, no effect needed).
  const current = state.routeKey === routeKey ? state.toast : null;
  if (state.routeKey !== routeKey) setState({ toast: null, routeKey });
  const api = useMemo<ToastApi>(
    () => ({
      show: (toast) => {
        counter += 1;
        setState((s) => ({ ...s, toast: { ...toast, id: `toast-${counter}` } }));
      },
      dismiss: (id) => setState((s) => (s.toast?.id === id ? { ...s, toast: null } : s)),
    }),
    [],
  );
  const value = useMemo(() => ({ api, current }), [api, current]);
  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}

export function useToast(): ToastApi {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast needs a ToastProvider (programming fault)');
  return ctx.api;
}

export function ToastRegion(): ReactElement {
  const ctx = useContext(ToastContext);
  const toast = ctx?.current ?? null;
  return (
    <div className="toast-region" aria-live="polite" role="status">
      {toast ? (
        <div className={['toast', `toast--${toast.tone}`].join(' ')}>
          <span>{toast.text}</span>
          {toast.action ? (
            <button
              type="button"
              className="btn btn--text"
              onClick={() => {
                toast.action?.onPress();
                ctx?.api.dismiss(toast.id);
              }}
            >
              <span className="btn__label">{toast.action.label}</span>
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
