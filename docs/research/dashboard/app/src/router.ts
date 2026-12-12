// Hash routing: the site is static (GitHub Pages serves the app's 404.html for unknown paths, which is the Ritm app),
// so every dashboard location lives after '#'. Routes: #/ (home), #/competitori, #/propuneri, #/drum, #/decizii,
// #/incredere, and #/<id> for any entity (PF-001, PT-001, CAT-001, PM-01, PA-001, PO-001, PRK-001, ED-01, RAW-SRL-001),
// #/linie/<n> for a research line, #/capitol/<n> for a chapter, #/decizii/<order> for one decision. Filters travel in
// the query part of the hash (#/propuneri?scope=selected).
import { useEffect, useState } from 'react';

export type Route = { path: string; params: URLSearchParams };

export function parseHash(hash: string): Route {
  const raw = hash.replace(/^#/, '') || '/';
  const [path, query = ''] = raw.split('?') as [string, string?];
  return { path: path.startsWith('/') ? path : `/${path}`, params: new URLSearchParams(query) };
}

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parseHash(window.location.hash));
  useEffect(() => {
    const onHash = () => setRoute(parseHash(window.location.hash));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return route;
}

export const to = (path: string, params?: Record<string, string>): string => {
  const q = params
    ? Object.entries(params)
        .filter(([, v]) => v !== '')
        .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
        .join('&')
    : '';
  return `#${path}${q ? `?${q}` : ''}`;
};

/** Replace the query of the current hash without adding a history entry (filters, sort). */
export function replaceParams(params: Record<string, string>): void {
  const { path } = parseHash(window.location.hash);
  window.history.replaceState(null, '', to(path, params));
  window.dispatchEvent(new HashChangeEvent('hashchange'));
}
