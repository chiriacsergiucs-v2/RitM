# FLOW 12 — Vertical slices

Date: 2026-12-09. Branch `ccr-03b1a378-enb5b6`, pull request #3 (open, not merged).

## Inputs inspected

- The approved scope: `docs/flow-10/scope-manifest.md` (27 features, 66 packages) and `docs/flow-07/work-packages.json`.
- The FLOW 11 foundation (`docs/flow-11/stage-report.md`) and the architecture, UI, security and test design it built on.

## Built

Each package's row in `docs/backlog.md` carries its tests and open gaps; none is Done, because Done needs a merged sha.

| Wave | Packages | Domain |
| --- | --- | --- |
| A | WP-031..WP-035 | food journal: entries, labels, day view and totals, copy, direct energy |
| A | WP-040..WP-044, WP-046..WP-048, WP-061 | strength: exercises, sessions and finish, set logging, draft recovery, calendar, rest timer, plates, reminder, CSV export |
| A | WP-050, WP-051, WP-052, WP-058 | consent: invitations, acceptance, sharing and revocation, pending invitations |
| B | WP-045 | journal today (SCR-010) and the shared integration fixes (command names, `AppData`, launch redirect, sign-out) |
| B | WP-059, WP-036, WP-055..WP-057 | trainer reads of an authorized client journal and food day; coaching notes, preparation note, client comments |
| B | WP-060, WP-063, WP-064 | Sheets CSV import: file to links, preview and duplicates, idempotent commit |
| C | WP-070, WP-073, WP-075, WP-077 | authorization sweep, query plans and bundle baseline, event-write failure, auth parameters |
| C | WP-071, WP-072 | security hardening (frame refusal, user text as text) and accessibility, responsive and theme hardening |

Not built, blocked by an owner decision: WP-053 (OPEN-305), WP-062 (OPEN-312), WP-065 (OD-5).

## Validation evidence

- CI run 48259894570 on `6ad3188`: every stage and `verify` success (S0 static, S1 unit, S2 ui, S3 sql, S4 build,
  S5 e2e).
- Local run on the same tree after a clean `supabase db reset`: 777 Vitest tests, 640 pgTAP assertions in 22 files,
  4 integration tests, 87 Playwright specs (twice).

## Open items

- 55 open gaps in `docs/gaps.md`. Most need a contract or copy-register revision, an owner decision or a device. G-091
  (`private.can_read` executable with any actor, reachable only through a direct database connection) needs a decision
  on D-436.
- Some backlog rows still name gaps that have since been paid and archived; the archive holds the evidence.

## Next stage

FLOW 13 (release candidate, Gate F) and FLOW 14 (production, Gate G) are blocked by owner decisions OD-1..OD-5, owner
actions OA-01..OA-16 and production authorization (`docs/flow-10/owner-decisions.md`).
