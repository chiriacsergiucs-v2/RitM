// The automated accessibility rule set (T-191, ui-tests.md §4 A-01; QG-16): the axe-core rules tagged for WCAG 2.0,
// 2.1 and 2.2 at levels A and AA, plus `landmark-unique` (A-01 names landmark uniqueness). Shared by the per-find-it
// check in jsdom (tests/find-it/setup.tsx) and the browser scan (e2e/a11y.spec.ts). axe-core is a dev-only test tool
// (MPL-2.0, owner decision 2026-12-10, scripts/check-licences.mjs).
export const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] as const;
export const AXE_EXTRA_RULES = ['landmark-unique'] as const;

type Violation = { id: string; nodes: { target: unknown }[] };

/** One line per violation: the rule id and the selectors of the failing nodes. */
export function describeViolations(violations: Violation[]): string[] {
  return violations.map((v) => `${v.id}: ${v.nodes.map((n) => JSON.stringify(n.target)).join(', ')}`);
}
