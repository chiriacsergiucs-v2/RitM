# Backlog

The single work ledger (WP-014, D-702). One row per work package of `docs/flow-07/work-packages.json` and one row per
later change (id `BL-###`). A status changes only with evidence (QG-19): **Done** needs a merged commit sha, a pull
request number or a CI run id; **Blocked** names its blocker (OD-n, OPEN-###, OA-n, GAP-### or G-###); **Partially
done** names the gap ids of what is missing. Statuses: Not started, In progress, Partially done, Blocked, Done. Unbuilt
or skipped items go to `docs/gaps.md`. Checked by `node scripts/check-ledgers.mjs`.

| ID | Item | Status | Evidence |
| --- | --- | --- | --- |
| WP-001 | Owner decisions OD-1..OD-5 | Blocked | Blocked by OD-1, OD-2, OD-3, OD-4, OD-5 (owner answers) |
| WP-002 | Owner and pilot product open items | Blocked | Blocked by OPEN-304, OPEN-305, OPEN-312, OPEN-314, OPEN-321 (owner answers) |
| WP-003 | Team security parameters | Not started | — |
| WP-004 | Reconciliation list for FLOW 09 | Not started | — |
| WP-005 | Gate E: scope approval and freeze | Done | PR #2 merged c3bb664 (FLOW 10 scope approval, Gate E) |
| WP-010 | Agent instructions and skills | Not started | — |
| WP-011 | Toolchain | Not started | — |
| WP-012 | CI with the single `verify` check | Not started | — |
| WP-013 | Documentation and id integrity checks | Not started | — |
| WP-014 | Ledgers and ADR process | Not started | — |
| WP-020 | Shared kernel, i18n, configuration | Not started | — |
| WP-021 | Design system and shared components | Not started | — |
| WP-022 | App shell, feature registry, test harnesses | Not started | — |
| WP-023 | Architecture enforcement EN-1..EN-7 | Not started | — |
| WP-024 | Backend foundation on the local stack | Not started | — |
| WP-025 | Platform commands and device store | In progress | Built on the session branch, not merged: `src/platform/{backend,commands,device-store}`; T-082, T-202 (vacuous, D-715), T-244 (S2 part) pass locally; open: G-013 |
| WP-026 | Accounts and sign-in | In progress | Built on the session branch, not merged: identity domain, SCR-001, SCR-002, migration `20261209000500`; T-001, T-005 (S3), T-002, T-184 (S2, S3, S5) pass locally against the local stack; open: G-009, G-010, G-011, G-012 |
| WP-027 | Consent core and access predicate | Not started | — |
| WP-028 | Pilot measurement foundation | Not started | — |
| WP-029 | PWA manifest, service worker and update policy | Not started | — |
| WP-031 | Food journal entry model | Not started | — |
| WP-032 | Manual label entry | Not started | — |
| WP-033 | Food day view and totals | Not started | — |
| WP-034 | Copy a previous entry | Not started | — |
| WP-035 | Direct energy entry | Not started | — |
| WP-036 | Trainer read of a client food day | Not started | — |
| WP-040 | Exercise library | Not started | — |
| WP-041 | Workout session, sets and idempotent finish | Not started | — |
| WP-042 | Set logging, resume last set, history | Not started | — |
| WP-043 | Workout draft recovery | Not started | — |
| WP-044 | Completed workout calendar | Not started | — |
| WP-045 | Journal today composition | Not started | — |
| WP-046 | Rest timer | Not started | — |
| WP-047 | Plate breakdown | Not started | — |
| WP-048 | Personal exercise reminder | Not started | — |
| WP-050 | Invitation create and preview | Not started | — |
| WP-058 | Invitation acceptance and connection | Not started | — |
| WP-059 | Trainer reads an authorized client journal | Not started | — |
| WP-051 | Sharing and revocation | Not started | — |
| WP-052 | Pending invitations | Not started | — |
| WP-053 | Invitation expiry (blocked) | Not started | — |
| WP-055 | Trainer session notes | Not started | — |
| WP-056 | Preparation note | Not started | — |
| WP-057 | Client comments | Not started | — |
| WP-060 | CSV import: file, format, columns, links | Not started | — |
| WP-061 | Workout CSV export | Not started | — |
| WP-062 | Export format finalization (blocked) | Not started | — |
| WP-063 | CSV import: preview and duplicates | Not started | — |
| WP-064 | CSV import: commit and result | Not started | — |
| WP-065 | Explicit consent capture (conditional, OD-5) | Not started | — |
| WP-070 | Authorization completeness sweep | Not started | — |
| WP-071 | Security hardening | Not started | — |
| WP-072 | Accessibility, responsive and theme hardening | Not started | — |
| WP-073 | Performance checks | Not started | — |
| WP-075 | Event-write failure behaviour | Not started | — |
| WP-077 | Auth security parameters applied | Not started | — |
| WP-080 | Staging walking skeleton and deploy pipeline | Not started | — |
| WP-081 | Real email delivery | Not started | — |
| WP-082 | Rollback rehearsals | Not started | — |
| WP-083 | Privacy and legal implementation | Not started | — |
| WP-084 | Release candidate and Gate F | Not started | — |
| WP-085 | Device checks | Not started | — |
| WP-086 | Backup restore rehearsal | Not started | — |
| WP-087 | Pre-migration dump | Not started | — |
| WP-090 | Production deployment and smoke | Not started | — |
| WP-092 | Pilot readiness and measurement evidence | Not started | — |
