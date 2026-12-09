# FLOW 07 — Stage report

- Stage: RUN FLOW 07 (development operating model and implementation roadmap), run 2026-12-09. Only FLOW 07 was
  executed. FLOW 08 ran in a separate session at the same time (D-001: every ready stage runs); this stage did not
  modify its files.
- Review: one in-context analytical pass by the same agent, not an independent reviewer (APF line 5). All counts below
  come from scripts run in this session.

## Inputs inspected

| Input | Used for |
| --- | --- |
| `docs/apf/Ritm-V1-APF.md` (FLOW 07 lines 108-118, dependency table line 39, decision policy) | Scope of the stage, Gate D, decision rules |
| `docs/apf/review.md` (D-001..D-008) | Parallel-stage deviations; D-005 (no application code before Gate E; automerge only for process artifacts) |
| `docs/flow-01/engineering-reference.md` (sections A-R, friction Q1-Q16) | Furniture Builder practices and their evidence classes; lessons applied in `operating-model.md` §8 and `skills.md` |
| `docs/flow-01/delivery-trace.md` | Demonstrated practices: squash merges, `verify` runs, deploys, review wait on #403, branch reuse, missing branch protection |
| `docs/flow-01/gap-register.md` | GAP-004 (owner feature selection) |
| All stage reports of FLOW 01-06 | Blockers and prerequisites carried forward |
| `docs/flow-02/features.json` | The 26 eligible features and their dependencies |
| `docs/flow-03/functional-specs.md`, `business-rules.md` | 122 ACs, BR and TV ids |
| `docs/flow-04/` ADR-000..ADR-022, `architecture.md`, `domains.md`, `contracts.md`, `data-model.md` (§6.3, §7) | Stack, layout, enforcement EN ids, contracts, migrations, OPEN-401..404 |
| `docs/flow-05/screens.md`, `components.md`, `ui-tests.md` | 35 screens, 106 UIACs, components |
| `docs/flow-06/test-matrix.md`, `quality-gates.md`, `environments-and-operations.md`, `risk-register.md` | 219 tests, CI stages S0-S9, QG-01..QG-27, deploy and rollback design, RISK ids |
| `scripts/check-docs.mjs`, `check-refs.mjs`, `check-features.mjs`, `.github/workflows/docs-check.yml`, `goals/ritm-v1-flow.md` | Existing checks the outputs must pass |

## Source versions

sha256 prefixes (16 hex characters) of the inputs at the time of this run.

| Source | sha256 prefix |
| --- | --- |
| `docs/apf/Ritm-V1-APF.md` | `757b8dd93a90e0e5` |
| `docs/apf/review.md` | `f4b114c9eb627297` |
| `docs/flow-01/engineering-reference.md` | `b3362180dee4533f` |
| `docs/flow-01/delivery-trace.md` | `a4e7e69c8a749424` |
| `docs/flow-02/features.json` | `37e079c538a1eecf` |
| `docs/flow-03/functional-specs.md` | `7da5685d60274dde` |
| `docs/flow-04/architecture.md` | `5cdbaf8405b1eddc` |
| `docs/flow-04/domains.md` | `03f2299f271cdc54` |
| `docs/flow-04/contracts.md` | `bd485a55761f925e` |
| `docs/flow-04/data-model.md` | `3aec4539fb9b6ec7` |
| `docs/flow-05/screens.md` | `56b5cc807d3bcb0d` |
| `docs/flow-05/components.md` | `8a4ab5c767cf8fbd` |
| `docs/flow-06/test-matrix.md` | `39cc27ddd846bfab` |
| `docs/flow-06/quality-gates.md` | `1a9035cf9035b694` |
| `docs/flow-06/environments-and-operations.md` | `606f0ff4e046b114` |
| `docs/flow-06/risk-register.md` | `30c4b7a69a9b68fc` |

## Outputs

| File | Content |
| --- | --- |
| `docs/flow-07/operating-model.md` | Precedence and one-source rule; roles; the 20-step lifecycle with Furniture Builder evidence per step; branching, pull requests and merge policy; CI and the gate-to-package map (all 27 gates); release and evidence ladder; modes and stop conditions; practice adoption register; D-701..D-708 |
| `docs/flow-07/skills.md` | Specification of `CLAUDE.md` and `AGENTS.md` (sections, 120-line and 8 KB cap) and of seven skills (build, architecture-validation, test, feature, review, documentation, release), each with trigger, context, preconditions, sequence, permitted decisions, prohibitions, verification, failure behaviour and outputs. All files described are to be created by WP-010 |
| `docs/flow-07/roadmap.md` | Phases 0-6 with entry and exit criteria; Mermaid diagrams for the lifecycle, CI/CD, deployment and the package dependency graph (generated from the JSON); critical path; parallel streams; estimation rationale |
| `docs/flow-07/work-packages.json` | The executable backlog: 59 packages with objective, justification, dependencies, decisions, boundaries, modules (to be created), contracts, tests, acceptance ids, evidence, risks, rollback, docs, parallelism, size and blockers |
| `docs/flow-07/work-packages.md` | Rendering of the JSON with totals, register, blockers, coverage and per-package detail |
| `docs/flow-07/change-management.md` | Revision tracking, id versioning, classes C0-C5, impact analysis, ADR and traceability updates, regression, research versus scope, baseline changes after the freeze |
| `docs/flow-07/stage-report.md` | This file |

## Decisions and defaults

All decisions are defined in `operating-model.md` §9; each is above 80% confidence and reversible.

| ID | Summary | Confidence |
| --- | --- | --- |
| D-701 | Phase 1 packages are process artifacts under D-005 and may start before Gate E (recorded deviation from the APF dependency table) | 82% |
| D-702 | The stage's validator becomes the work-package and coverage checks (QG-24) | 88% |
| D-703 | ADR register stays in `docs/flow-04/adr/`; next number ADR-023; revisions until implemented, then supersede | 85% |
| D-704 | Root instruction file capped at 120 lines and 8 KB (adopted convention, not a measurement) | 82% |
| D-705 | Seven skills; small curated agent set; no wholesale import | 85% |
| D-706 | Two modes, normal and `auto` | 85% |
| D-707 | Squash only; `verify` required; auto-merge only where §4.3 allows | 85% |
| D-708 | One short-lived branch and pull request per package | 85% |

Defaults used, not decisions: sizes S/M/L as relative weights 1/2/3 only for computing the critical path; package
numbering in blocks of ten per phase with gaps left for later packages.

## Unresolved blockers

| Blocker | Owner | Packages directly blocked |
| --- | --- | --- |
| GAP-004 scope selection (Gate E) | Owner, after FLOW 08 and FLOW 09 | WP-005, and through it every Phase 2-6 package |
| OD-1 backend provider (ADR-005 Proposed) | Owner | WP-001, WP-080, WP-084, WP-090 |
| OD-2 email sender | Owner | WP-001, WP-081, WP-084, WP-090 |
| OD-3 hosting | Owner | WP-001, WP-080, WP-084, WP-090 |
| OD-4 backups | Owner | WP-001, WP-084, WP-086, WP-090 |
| OD-5 legal and privacy | Owner | WP-001, WP-083, WP-084, WP-092 |
| OPEN-304, OPEN-321 (pilot facts) | Owner or pilot | WP-002, WP-092 |
| OPEN-305 invitation expiry | Owner | WP-002, WP-053 |
| OPEN-312 export format | Owner | WP-002, WP-062, WP-092 |
| OPEN-314 privacy item | Owner | WP-002, WP-083 |
| OPEN-404 auth parameters | Team (WP-003) | WP-077 |

13 packages carry a direct blocker; 50 of 59 are not blocked by any owner decision, directly or through a dependency.
Items for FLOW 09 (in WP-004): 17 name drifts between stages, D-318 against ADR-007, RISK-015 and D-611 (event-write
failure, needed by WP-075), CMP-132, P-01..P-06, D-610, and a new finding of this stage: `features.json` dependencies
omit the foundations F-002, F-003 and F-013 that `architecture.md` §6 says every journal feature needs, so a scope
closure computed from `features.json` alone would miss them. The packages already depend on those foundations
(WP-020..WP-028), so the plan is not affected; the resolver input is.

Also observed: the existing `.github/workflows/docs-check.yml` uses tag-pinned actions and Node 22, unlike QG-08 and
QG-14 (SHA pins, Node 24). WP-012 replaces it; this stage did not edit it.

## Skipped or substituted

| Item | Reason | Unblocked by | Cost |
| --- | --- | --- | --- |
| Independent reviewer for this stage | No separate reviewer agent was run; one in-context pass and scripted checks instead (APF line 5) | A reviewer agent in a later run | S |
| Creating `CLAUDE.md`, `AGENTS.md`, `.claude/` files | Out of stage scope: FLOW 11 creates them (WP-010) | FLOW 11 | M |
| Rendering the Mermaid diagrams | No Mermaid renderer was run; syntax written to the standard flowchart grammar, not render-checked (unverified) | A render check in CI or by viewing on GitHub | S |
| Hours or calendar estimates | Not allowed by the brief; relative sizes only | — | — |
| Merging FLOW 08 output | FLOW 08 ran concurrently; its outputs were not inputs to this plan beyond noting `src/scope/resolver.mjs` | Gate E (WP-005) uses FLOW 08 and FLOW 09 output | S |

## Validation evidence

Commands run in this session from `/home/user/RitM`:

| Check | Command | Result |
| --- | --- | --- |
| Work-package validator (scratch script, 29 checks) | `node <scratchpad>/validate.mjs` | 29 PASS, 0 FAIL |
| JSON parses | same | 59 packages |
| Ids unique; schema keys exact; sizes S/M/L; phases 0-6 | same | PASS |
| `dependsOn` ids exist, acyclic, never on a later phase | same | 117 edges, PASS |
| Feature coverage | same | 26 of 26 eligible features; no ineligible feature |
| Acceptance coverage | same | 122 of 122 ACs; 106 of 106 UIACs; all acceptance ids defined |
| Test coverage | same | 219 of 219 T ids assigned; each in exactly one package; none undefined |
| Contracts, risks, OPEN, ADR and D ids | same | All defined; contract names match `contracts.md` |
| Blockers | same | Only OD-n, OPEN-xxx or GAP-004; none in Phase 1-2; no Phase 1-2 dependency on WP-001/WP-002 |
| Modules | same | Every expected path marked "(to be created)" |
| `work-packages.md` totals equal JSON | same | Packages 59; phases 5/5/9/25/6/7/2; sizes S 23, M 27, L 9; tests 219 |
| Quality gates mapped | node one-liner over the JSON and `operating-model.md` §5.1 | 21 gates cited by packages; the other 6 (QG-09, QG-15, QG-21, QG-22, QG-23, QG-25) are applied by skills at named lifecycle steps; 27 of 27 mapped |
| Critical path | `roadmap.mjs` and validator | Weight 38 over 17 packages; longest unweighted chain 18 |
| Repository reference check | `node scripts/check-refs.mjs` | `refs: all resolve (AC=122 BR=47 TV=33 OPEN=25 SCR=35 UIAC=106 CMP=81 T=219 TH=47 QG=27 RISK=21 WP=59 F=89)` |
| Repository docs check | `node scripts/check-docs.mjs` | `docs check: all pass` |
| Feature check | `node scripts/check-features.mjs` | `features: 89 valid, scores and graph consistent` |
| Resolver tests (FLOW 08, run by `docs-check.yml`) | `node --test tests/*.test.mjs` | 7 pass, 0 fail |
| Dashboard freshness (FLOW 08, run by `docs-check.yml`) | `node scripts/build-dashboard.mjs --check` | **FAIL: dashboard is stale.** The dashboard reads `docs/flow-07/work-packages.json`, which this stage wrote. Regenerating writes `docs/dashboard.html`, outside this stage's write scope, so it was not run; it must be regenerated before the docs-check workflow can pass |

## Gate D

Gate D (APF line 118): work packages actionable, quality gates specified, ordering validated.

| Criterion | Evidence | Verdict |
| --- | --- | --- |
| Work packages actionable | Every package has objective, dependencies, modules, contracts, tests, acceptance ids, evidence, rollback and size; 46 packages have no direct blocker and every direct blocker is a named owner or open item; the 13 blocked packages say exactly what unblocks them | Met |
| Quality gates specified | All 27 gates of `quality-gates.md` are mapped to the package that builds them or the skill that applies them, with the lifecycle step (`operating-model.md` §5.1); the required check `verify` and the merge rules are fixed (§4.3) | Met |
| Ordering validated | 117 dependency edges, acyclic, no dependency on a later phase; critical path computed; Phase 1-2 free of owner-decision blockers | Met |

**Gate D: passes** for the plan, as checked by this session's scripts and reviewed by one in-context pass, not an
independent reviewer. Passing Gate D does not start implementation: Phase 2 and later remain behind Gate E (GAP-004,
WP-005) and review D-005. The APF says the stage stops here and waits.

## Readiness

- Ready now, without owner input: Phase 0 packages WP-003 and WP-004 (FLOW 09 input) and, under D-701, Phase 1
  (WP-011, WP-013, then WP-012, WP-014, WP-010) as process artifacts in FLOW 11.
- Waiting on the owner: Gate E (WP-005), then OD-1 and OD-3 before staging (WP-080), and OD-1..OD-5 before production
  and the pilot.
- D-701 is a deviation from the APF dependency table and is reversible; if the owner rejects it, Phase 1 waits for Gate
  E and the critical path gains that wait.

## Prerequisites for later stages

| Stage | Needs from FLOW 07 | Needs from elsewhere |
| --- | --- | --- |
| FLOW 08 | Nothing new; the `features.json` dependency finding above affects its resolver input | — |
| FLOW 09 | The reconciliation list in WP-004 | FLOW 03-06 artifacts |
| FLOW 10 | Package ids per feature for the scope manifest; change classes for post-freeze changes | Owner selection (GAP-004) |
| FLOW 11 | `skills.md` (instruction file and skills), WP-010..WP-014, D-701..D-708 | Gate E for anything beyond Phase 1 |
| FLOW 12 | Phase 2-4 packages in dependency order; lifecycle and merge rules | Gate E; FLOW 09 reconciliation |
| FLOW 13-14 | Phase 5-6 packages; release skill; Gate F checklist (WP-084) | OD-1..OD-5; the `production` environment protected (RISK-017) |
