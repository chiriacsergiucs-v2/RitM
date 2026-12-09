# Gaps ledger

Every unbuilt, skipped or deferred item, with what blocks it (WP-014, D-702). Open items live here; an item that is
done or dropped moves to `docs/gaps-archive.md` with its evidence, in the same change that pays it. Ids are `G-###`,
never reused, and unique across both files; every `G-###` cited in `docs/` must exist in one of them. Cost is relative:
S, M or L. Status here is Open; an item blocked on someone else still says Open and names the blocker. Checked by
`node scripts/check-ledgers.mjs`.

Seeded 2026-12-09 (FLOW 11, WP-014) with the FLOW 09 deferrals (`docs/flow-09/stage-report.md` › Corrections,
`goals/reports/ritm-v1-flow-2026-12-08.md` › Still open) and the gaps found by WP-003 and WP-004.

| ID | Item | Blocker | Unblocked by | Cost | Status | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| G-001 | RV3-014: the client gets no in-app signal that a trainer note exists (session rows and the journal hub show nothing) | No FLOW 04 read contract for unread notes per session (`flow-09/corrections-B.md` RV3-014) | A contract revision in `contracts.md` adding that read, then the FLOW 05 indicator | S | Open | — |
| G-002 | RV5-007 rest: the FLOW 05 validators (`validate05.mjs`, `copy.mjs`, `contrast-check.mjs`) exist only embedded in `flow-05/stage-report.md`, not under `scripts/`. The FLOW 07 validator is now `scripts/check-work-packages.mjs` (WP-013) | Scope: WP-013 lists the work-package, coverage and id checks only | A package or change that ports the three validators with negative self-tests | M | Open | — |
| G-003 | RV5-016: documentation bloat and premature detail (`flow-09/review-pass-5-hostile.md`) | Was Gate E, passed in c3bb664 (PR #2); now a decision on what to prune | A team or owner decision listing what to prune | S | Open | — |
| G-004 | RV1-013: automated check that feature defaults in `features.json` follow the FLOW 03 decisions (D-301, D-306, D-327) | Free-text comparison: `features.json` has no structured link from a default to its D id (`flow-09/corrections-C.md` RV1-013) | A structured defaults field in `features.json` (a frozen source: `change-management.md` §7), then a check | M | Open | — |
| G-005 | Goal check C2 exhaustive: every Furniture Builder claim carries a file:line, PR or run citation; passed on a sample only | No automated extractor for Furniture Builder claims (`goals/reports/ritm-v1-flow-2026-12-08.md`) | A full independent re-read, or a claim extractor script | M | Open | — |
| G-006 | D-410 stores the typed invitation code as an unsalted SHA-256 hash; NIST SP 800-63B-4 §3.1.2.2 requires salted password hashing for a look-up secret below 112 bits (the code has 50 bits, D-441) | A team decision revising D-410 (the code is not an authenticator, so the clause applies by analogy) | A new D row in `flow-04/data-model.md` §7: salted slow hash, or a reasoned keep with the residual risk in TH-030 | S | Open | — |
| G-007 | D-610 is not integrated into OPEN-301 (close as "keep D-302, no kJ↔kcal conversion") | `flow-03/decisions.md` is a frozen source of the scope manifest; the edit goes through `change-management.md` §7 | A C2/C3 change closing OPEN-301 with D-610's evidence, then `node scripts/build-scope.mjs` | S | Open | — |
| G-008 | P-01 remainder: BR-037's domain owner in `flow-03/business-rules.md` is `strength`, while its contract C-TR-07 and F-060 are in transfer | WP-004 supplies the list only; the authoritative edit belongs to a FLOW 09-style revision | A one-cell edit of BR-037's Domain owner to `transfer`, with a revision note | S | Open | — |
