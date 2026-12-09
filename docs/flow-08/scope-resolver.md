# FLOW 08 — Scope resolver contract and validation examples

## Contract

`resolveScope(features, selected)` in `scripts/scope/resolver.mjs` (moved from `src/scope/` by WP-013, RV4-030) is pure: no I/O and no global state.

- **Input:** the feature register (`docs/flow-02/features.json`, the only source) and the IDs of the features the owner selected.
- **Output:**
  - `closure`: the selected features plus every transitive dependency, sorted.
  - `added`: the dependencies that were not selected.
  - `why[id]`: whether the feature was selected, and which features require it.
  - `order`: dependencies first; ties are broken by ID so the output is deterministic.
  - `cycles`: any dependency cycles. A cycle empties `order`.
  - `issues`: every feature in the closure that is not eligible (conditional, deferred or blocked), with its reason. Such
    features are reported, never hidden or silently dropped.
  - `unknown`: IDs that are not in the register.
  - `releasable`: true only when there are no unknown IDs, no cycles and no issues.
- **`explain(result, id)`:** the dependency chain from a selected feature to `id`.
- **Eligibility is separate from approval.** The resolver records nothing. The owner's selection is made in FLOW 10
  and frozen there (Gate E).

## Validation examples (run 2026-12-09 against the register as committed)

| Selection | Result |
| --- | --- |
| F-022 Trainer session notes | 11 features: F-001, F-002, F-003, F-004, F-007, F-008, F-013, F-018, F-020, F-021, F-022. Releasable (re-run after the FLOW 09 correction). |
| F-015 Barcode scan | Not releasable. F-005 (blocked: catalog provider, open decision [B:805]) and F-015 (blocked) are reported. |
| All 26 eligible | 26 in the closure, releasable. The order starts F-001, F-002, F-003, F-004, F-006, F-007. |

Tests: `node --test tests/*.test.mjs` covers closure and reasons, shared dependencies, cycles, ineligible features,
unknown IDs, determinism, and the real register (every eligible closure is eligible and acyclic, and every V1 closure
includes F-001, F-003 and F-013).

## Finding fixed in this stage

FLOW 07 reported that foundation features were missing from closures. Running the resolver confirmed it: 15 eligible
features' closures left out F-003 (server-side authorization), which every protected request needs [B:36]. The first fix added `F-004 → F-003` and `F-020 → F-003`. FLOW 09 (RV2-001) showed that `F-004 → F-003` creates an
identity → consent domain cycle. The final form is: F-006 and F-008 (the food and strength models) depend on F-003 and
F-013, and F-020 depends on F-003 and F-013. Two regression tests cover this: one checks the closures, the other
checks that every dependency follows an allowed domain edge. Correction (FLOW 09, RV5-002): F-013 *is* a prerequisite. Every command writes a measurement event in the same
transaction (`docs/flow-04/architecture.md` §6), so F-004 now depends on F-013 and every journal closure includes it.
The earlier statement that F-013 is not a functional prerequisite was wrong.
