# FLOW 11 — Repository and architectural foundation

Date: 2026-12-09. Branch `ccr-03b1a378-enb5b6`, pull request #3.

## Inputs inspected

- The approved scope and plan: `docs/flow-10/scope-manifest.md` (27 features, 66 packages) and
  `docs/flow-07/work-packages.json`.
- The architecture (`docs/flow-04`), UI (`docs/flow-05`), security and test design (`docs/flow-06`) and the
  operating model (`docs/flow-07`).

## Built

| Package | What | Status |
| --- | --- | --- |
| WP-011 | Toolchain: pnpm, React 19, TypeScript strict, Vite, Vitest, ESLint, Prettier, licence and telemetry checks | Done |
| WP-012 | CI `ci.yml`: S0 static, S1 unit, S2 ui, S3 sql (local backend in Docker), S4 build, S5 e2e, aggregate `verify` | Done |
| WP-013 | Id, coverage and work-package checks; resolver moved to `scripts/scope/` | Done |
| WP-014 | `docs/backlog.md`, `docs/gaps.md` and their check | Done |
| WP-010 | `CLAUDE.md`, `AGENTS.md`, seven skills, agent-file check | Done |
| WP-003 | D-439..D-441 with cited bases; OPEN-401..403 provisional | Done |
| WP-004 | Reconciliation status | Done |
| WP-020 | Shared kernel, Romanian `t()`, configuration | Done |
| WP-021 | Design tokens (light and dark) and shared components | Partially done (G-014) |
| WP-022 | App shell, router, feature registry, SCR-003, find-it harness, build security, e2e smoke | Partially done (G-015) |
| WP-023 | Architecture enforcement EN-1..EN-7 | Done |
| WP-024 | Backend foundation on the local stack, RLS everywhere | Done |
| WP-027 | Consent core, `private.can_read` deny by default | Done |
| WP-028 | Pilot measurement foundation | Done |
| WP-029 | Installable PWA, shell-only service worker, update prompt | Partially done (G-009) |
| WP-025 | Backend door, commands, device store | Partially done (G-010, G-013) |
| WP-026 | Email-code sign-in, account screen, session restore and sign-out | Partially done (G-009, G-011, G-012) |

The phase-0 owner packages WP-001 and WP-002 stay blocked by the owner decisions (`docs/flow-10/owner-decisions.md`).

## Validation evidence

- CI run 48245148287 on `730f87a`: `verify` success.
  - S3 ran 113 pgTAP assertions, the migration-order and immutability checks (T-203), the log-marker scan (T-181)
    and the sign-in integration test against the local stack, reading the code from the mail catcher.
  - S5 ran the Playwright smoke on the production build.
- Locally: 272 Vitest tests, lint, format, typecheck, build, `docs:check`, licences, ids and the secret scan.
- Architecture rules EN-1..EN-7 were each proven by a throwaway violating file that failed the check, then removed.
- The built app was rendered at 390 and 1280 px in light and dark with no console errors and no horizontal scroll,
  and signed in at 390 px against the local stack.

## Deviations

- Node 22 locally, Node 24 in CI (D-012 interim; `pnpm env:check` reports it).
- `src/ui-kit/` instead of `src/shared/ui` (ADR-022 revision RV2-022).
- The `supabase` CLI runs Postgres 17 locally; FLOW 04 verified the SQL on 16.
- The provider limits code verifications per IP, not per account; the per-account cap of D-439 is WP-077 (T-183).

## Open

G-009 (client-version contract: D-428 grants anon, §4.8 and EN-8 forbid it, which needs a decision), G-010 (request
timeout has no source value), G-011, G-012 (bundle size), G-013, G-014 (axe-core licence), G-015.

## Readiness

The foundation is in place. FLOW 12 can start on the packages whose dependencies are met.
