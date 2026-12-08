# ADR-022: Repository structure: domain folders with a public index, enforced by lint and an architecture test

- Status: Accepted (autonomous, confidence 87%)
- Date: 2026-12-08 · Stage: RUN FLOW 04, first pass

## Problem

Turn the domain boundaries (`domains.md`) into a repository layout whose dependency rules are checked mechanically
[APF:80], without empty layers [APF:82].

## Constraints

- Furniture Builder's layers (`core/store/persist/ui/viewer/online/shared`) are app-specific, but the pattern "lint rule
  plus a test on the source" transfers (ER §P; FB `eslint.config.js:6-8`; FB `tests/core-boundary.test.ts:7-9`, which
  re-checks the layer rules "so CI fails even if eslint.config.js … changes"; FB `tests/network-boundary.test.ts`
  restricts requests and the backend SDK to one folder).
- Pure model code imports nothing from React, the backend SDK or storage (FB `src/core` rule, `CLAUDE.md` layout).
- Avoid generic utility dumping grounds and god objects [APF:16].

## Alternatives

| Option | Benefits | Costs |
| --- | --- | --- |
| A. `src/domains/<domain>/{model,data,ui,index.ts}` with only the sub-folders a domain needs, `src/platform` (backend client, device storage, i18n, config), `src/shared` (small kernel), `src/app` (shell, routes, feature registry); `supabase/` SQL grouped by domain | Vertical, cohesive; boundaries visible in paths | Some cross-domain UI composition lives in `src/app` |
| B. Technical layers at the top (`src/core`, `src/ui`, `src/data`) like Furniture Builder | Familiar | A feature is spread across folders; domain ownership is implicit |
| C. One package per domain (pnpm workspace) | Hard boundaries | Overhead before a second consumer exists (ER §M) |

## Decision

Option A, as specified in `domains.md` (tree, allowed dependencies, forbidden imports, Enforcement). Cross-domain
imports go only through a domain's `index.ts`. Only `src/platform/backend` imports the backend SDK. `model/` folders
import only `src/shared` and other domains' `index.ts` type exports.

## Rationale

Matches the APF's preference for vertical modules and Furniture Builder's proven enforcement technique.

## Consequences

- Adding a domain means adding its row to the dependency matrix in `domains.md` and in the architecture test together.

## Risks

- The matrix in prose and in code drifting; a docs check compares them (`domains.md` › Enforcement).

## Reversibility

High: moving to packages (Option C) later follows the same boundaries.

## Verification

FLOW 11: the architecture test and ESLint fail on a deliberately forbidden import in a throwaway branch commit, and pass
on the real tree; the import graph is acyclic.

## Dependencies

ADR-001, ADR-003, ADR-004. Specified by `docs/flow-04/domains.md`.
