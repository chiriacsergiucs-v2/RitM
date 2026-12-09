// A small history router (no dependency): the path is the URL path under the base (ADR-018), links are plain anchors
// whose clicks are handled in-app, and "Înapoi" follows UI-D22 (back when the previous entry is the parent, otherwise
// replace with the parent; never push).
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react';
import { config } from '../platform/config.ts';

const base = config.basePath.endsWith('/') ? config.basePath : `${config.basePath}/`;

/** The href of an in-app path, e.g. '/jurnal' → '/RitM/jurnal'. */
export function href(path: string): string {
  return `${base}${path.replace(/^\/+/, '')}`;
}

function currentPath(): string {
  const { pathname } = window.location;
  const inside = pathname.startsWith(base) ? pathname.slice(base.length - 1) : pathname;
  return inside === '' ? '/' : inside;
}

type HistoryState = { ritmPrev?: string } | null;
type Navigate = (to: string, options?: { replace?: boolean }) => void;
/**
 * `launch` is true while the first path of this app start is shown: no in-app navigation and no history step has
 * happened yet. A launch at `/jurnal` with a draft opens SCR-021, an in-app visit does not (UI-D23, RV3-008).
 */
type RouterValue = { path: string; search: string; navigate: Navigate; launch: boolean };
const RouterContext = createContext<RouterValue | null>(null);

export function RouterProvider({ children }: { children: ReactNode }): ReactElement {
  const [location, setLocation] = useState(() => ({ path: currentPath(), search: window.location.search }));
  const [launch, setLaunch] = useState(true);

  const navigate = useCallback<Navigate>((to, options) => {
    const prev = currentPath();
    const url = href(to);
    if (options?.replace) {
      const state = (window.history.state as HistoryState) ?? {};
      window.history.replaceState(state, '', url);
    } else {
      window.history.pushState({ ritmPrev: prev }, '', url);
    }
    setLaunch(false);
    setLocation({ path: currentPath(), search: window.location.search });
  }, []);

  useEffect(() => {
    const onPop = () => {
      setLaunch(false);
      setLocation({ path: currentPath(), search: window.location.search });
    };
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const anchor = event.target instanceof Element ? event.target.closest('a') : null;
      const raw = anchor?.getAttribute('href');
      if (!anchor || !raw || raw.startsWith('#') || anchor.target || anchor.hasAttribute('download')) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || !url.pathname.startsWith(base)) return;
      event.preventDefault();
      navigate(`${url.pathname.slice(base.length - 1)}${url.search}`);
    };
    window.addEventListener('popstate', onPop);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('popstate', onPop);
      document.removeEventListener('click', onClick);
    };
  }, [navigate]);

  const value = useMemo(() => ({ ...location, navigate, launch }), [location, navigate, launch]);
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter(): RouterValue {
  const value = useContext(RouterContext);
  if (!value) throw new Error('useRouter needs a RouterProvider (programming fault)');
  return value;
}

/** UI-D22: go back when the previous history entry is the parent route, otherwise replace with the parent. */
export function useBack(parent: string): () => void {
  const { navigate } = useRouter();
  return useCallback(() => {
    const state = window.history.state as HistoryState;
    if (state?.ritmPrev === parent) window.history.back();
    else navigate(parent, { replace: true });
  }, [navigate, parent]);
}
