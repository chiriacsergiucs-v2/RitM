// The strength screens mounted by route id (FLOW 12). Each case wraps its screen in a RouteGuard with its features; kept
// apart so domain work does not collide in App.tsx. Returns null for a route id this domain does not own.
import type { ReactElement } from 'react';

export function strengthScreen(routeId: string, params: Record<string, string>): ReactElement | null {
  void params;
  switch (routeId) {
    default:
      return null;
  }
}
