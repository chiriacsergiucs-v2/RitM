// Mounted coaching routes (FLOW 12), each inside its feature constant's branch (T-201). Kept apart so domain work does
// not collide in routes.ts.
// Consent routes (navigation.md §3; WP-050, WP-058, WP-051, WP-052): RT-17 SCR-030, RT-18 SCR-033, RT-19 SCR-040,
// RT-20 SCR-041, and RT-24/RT-25 `/invitatie` (SCR-031 or SCR-032 by the held secret). `/invitatie` is mounted with
// auth `any`: the screen holds the fragment's secret before it sends a signed-out visitor to sign-in (UI-D25), which a
// guard redirect would lose. F-021 and F-067 live under `/conexiuni`, so they also need F-020.
import type { RouteDef } from './route-def.ts';

export const COACHING_ROUTES: ReadonlyArray<RouteDef> = [
  ...(__FEATURE_F_020__
    ? ([
        { id: 'RT-17', pattern: '/conexiuni', auth: 'signedIn' },
        { id: 'RT-19', pattern: '/conexiuni/invita', auth: 'signedIn' },
        { id: 'RT-24', pattern: '/invitatie', auth: 'any' },
      ] as const)
    : []),
  ...(__FEATURE_F_020__ && __FEATURE_F_021__
    ? ([{ id: 'RT-18', pattern: '/conexiuni/antrenor/:relatieId', auth: 'signedIn' }] as const)
    : []),
  ...(__FEATURE_F_020__ && __FEATURE_F_067__
    ? ([{ id: 'RT-20', pattern: '/conexiuni/invitatii', auth: 'signedIn' }] as const)
    : []),
];
