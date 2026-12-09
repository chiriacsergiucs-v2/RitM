// Mounted transfer routes (FLOW 12 wave B), each inside its feature constant's branch (T-201). Kept apart so domain
// work does not collide in routes.ts. navigation.md §4: RT-26..RT-30 (F-023, the import wizard SCR-050..SCR-054).
// RT-31 (F-060) is listed in routes-strength.ts while its screen lives in strength (G-038).
import type { RouteDef } from './route-def.ts';

export const TRANSFER_ROUTES: ReadonlyArray<RouteDef> = [
  ...(__FEATURE_F_023__
    ? ([
        { id: 'RT-26', pattern: '/cont/import', auth: 'signedIn' },
        { id: 'RT-27', pattern: '/cont/import/coloane', auth: 'signedIn' },
        { id: 'RT-28', pattern: '/cont/import/exercitii', auth: 'signedIn' },
        { id: 'RT-29', pattern: '/cont/import/previzualizare', auth: 'signedIn' },
        { id: 'RT-30', pattern: '/cont/import/rezultat', auth: 'signedIn' },
      ] as const)
    : []),
];
