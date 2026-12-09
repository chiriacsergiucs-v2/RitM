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
| WP-003 | Team security parameters | Done | CI run 48245148287 (PR #3, 730f87a); D-439..D-441; OPEN-401/402/403 stay open with provisional bounds per the WP boundary |
| WP-004 | Reconciliation list for FLOW 09 | Done | CI run 48245148287 (PR #3, 730f87a); reconciliation.md §5, open remainder G-007, G-008 |
| WP-005 | Gate E: scope approval and freeze | Done | PR #2 merged c3bb664 (FLOW 10 scope approval, Gate E) |
| WP-010 | Agent instructions and skills | Done | CI run 48245148287 (PR #3, 730f87a); CLAUDE.md, AGENTS.md, 7 skills, check-agent-files |
| WP-011 | Toolchain | Done | CI run 48245148287 (PR #3, 730f87a) |
| WP-012 | CI with the single `verify` check | Done | CI run 48245148287 (PR #3, 730f87a); S0-S5 and verify |
| WP-013 | Documentation and id integrity checks | Done | CI run 48245148287 (PR #3, 730f87a) |
| WP-014 | Ledgers and ADR process | Done | CI run 48245148287 (PR #3, 730f87a) |
| WP-020 | Shared kernel, i18n, configuration | Done | CI run 48245148287 (PR #3, 730f87a); T-216, T-217 |
| WP-021 | Design system and shared components | Partially done | CI run 48245148287 (PR #3, 730f87a); T-197, T-198 pass; open: G-014 |
| WP-022 | App shell, feature registry, test harnesses | Partially done | CI run 48245148287 (PR #3, 730f87a); T-177, T-178, T-195, SCR-003 pass; open: G-015 |
| WP-023 | Architecture enforcement EN-1..EN-7 | Done | CI run 48245148287 (PR #3, 730f87a); T-174..T-176, each rule proven by a throwaway violation |
| WP-024 | Backend foundation on the local stack | Done | CI run 48245148287 (PR #3, 730f87a); S3 98+ pgTAP, T-017, T-018, T-020, T-186, T-203, T-226, T-181 |
| WP-025 | Platform commands and device store | Partially done | CI run 48245148287 (PR #3, 730f87a); T-082, T-202, T-244 (S2) pass; open: G-010, G-013 |
| WP-026 | Accounts and sign-in | Partially done | CI run 48245148287 (PR #3, 730f87a); T-001, T-002, T-005, T-184 pass; open: G-009, G-011, G-012 |
| WP-027 | Consent core and access predicate | Done | CI run 48245148287 (PR #3, 730f87a); T-007, T-009, T-019 |
| WP-028 | Pilot measurement foundation | Done | CI run 48245148287 (PR #3, 730f87a); T-039, T-042 |
| WP-029 | PWA manifest, service worker and update policy | Partially done | CI run 48245148287 (PR #3, 730f87a); new-version half of T-245 passes; open: G-009 |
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
