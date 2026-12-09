# FLOW 08 — Stage report

## Inputs inspected

`docs/flow-02/features.json`, `docs/flow-07/work-packages.json`, `docs/flow-07/stage-report.md` (its finding on foundation dependencies), `docs/flow-04/architecture.md`.

## Source versions

Baseline sha256 `296dccef…bc0c7`. The dashboard embeds the hash of `features.json` plus `work-packages.json`, and CI
(`build-dashboard.mjs --check`) fails when the dashboard is stale.

## Outputs

| File | Content |
| --- | --- |
| `docs/flow-08/dashboard.html` | Generated, self-contained dashboard: 89 features; filters by search, classification and domain; selectable features; eligibility, score, coverage, setup steps, implementation complexity, dependencies, work packages with their blockers, open decisions; a live scope-resolution panel (closure, added dependencies and why, ineligible items, cycles, build order). |
| `src/scope/resolver.mjs` | The resolver, used by both the dashboard and the tests |
| `tests/resolver.test.mjs` | 8 tests |
| `scripts/build-dashboard.mjs` | The generator, with a `--check` mode |
| `scope-resolver.md` | The contract and validation examples |

## Decisions and defaults

- D-801: the dashboard is a generated view. It derives everything from the register and holds no data of its own
  (APF line 124). Confidence 95%.
- D-802: selections are not persisted, so the dashboard cannot be mistaken for the owner's approval. Confidence 90%.
- D-803: F-004 and F-020 depend on F-003. See `scope-resolver.md`. Confidence 90%, reversible.

## Unresolved blockers

None in this stage. The scope itself stays the owner's decision (GAP-004, FLOW 10).

## Skipped or substituted

The dashboard is a static file in the repository, not a hosted or interactive artifact. It works opened directly in a
browser. No hosting decision exists yet (OD-3).

## Validation evidence

- `node --test tests/*.test.mjs`: 8 pass, 0 fail.
- Chromium (Playwright) at 390 and 1280 px:
  - Selecting F-022 shows a 10-feature closure, labelled resolvable.
  - "Select all eligible" shows 26 features, resolvable.
  - Adding blocked F-015 shows "Not releasable" and lists the ineligible features.
  - No console errors.
  - Document scroll width equals the viewport width, so there is no horizontal page scroll.
- `node scripts/build-dashboard.mjs --check` passes, and `check-features`, `check-refs` and `check-docs` pass.

## Readiness

FLOW 09 may run.

## Prerequisites for later stages

FLOW 10 needs the owner's selection, made from this dashboard.
