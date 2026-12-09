# FLOW 05 — UI engineering: stage report

Stage: RUN FLOW 05 (senior UI engineering) for Ritm. Date: 2026-12-09. Scope: the 26 eligible features from
`docs/flow-03/functional-specs.md`. Deferred features get no screens.

## Inputs inspected

- `docs/flow-01` baseline (the screen descriptions and copy cited as `[B:n]`), the APF prompt and the review notes.
- `docs/flow-03/features.json`, `functional-specs.md`, `business-rules.md`, `decisions.md`, `journeys.md` and
  `state-models.md`.
- `docs/flow-04/domains.md`, plus ADR-002, ADR-011, ADR-012, ADR-014 and ADR-022, in full.
- `docs/flow-04/data-model.md` and `contracts.md`. These were written in parallel by another agent and were read only
  at the end, to reconcile names.
- Furniture Builder `docs/ui-design.md`, `tests/find-it/setup.tsx` and the `tools/*/find-it.mjs` pattern, as a
  read-only engineering reference. Nothing in that repo was modified.

## Source versions

The first 16 hex characters of each file's sha256:

| Source                         | sha256 (16)        |
| ------------------------------ | ------------------ |
| baseline                       | `296dccef2d216d64` |
| APF prompt                     | `757b8dd93a90e0e5` |
| review                         | `f4b114c9eb627297` |
| features.json                  | `37e079c538a1eecf` |
| functional-specs.md            | `7da5685d60274dde` |
| business-rules.md              | `9ebb9a95348e76fa` |
| decisions.md                   | `b67c802f8dbc3907` |
| journeys.md                    | `2e5de11bd70d1bcb` |
| state-models.md                | `0f97e999e1a3256a` |
| domains.md                     | `03f2299f271cdc54` |
| data-model.md (FLOW 04)        | `3aec4539fb9b6ec7` |
| contracts.md (FLOW 04)         | `bd485a55761f925e` |
| ADR-002                        | `6ad4bdc35b7b1549` |
| ADR-011                        | `9b35af14cabb44a7` |
| ADR-012                        | `7d6267b58cbde697` |
| ADR-014                        | `4b0f0afe80e16e26` |
| ADR-022                        | `b9a6621e29b383e0` |
| engineering-reference          | `b3362180dee4533f` |
| Furniture Builder HEAD (git)   | `007b68ac83b67b4821af0436349e2b2cf787c973` |

## Outputs

All outputs are under `/home/user/RitM/docs/flow-05/`.

| File               | Lines | Content                                                                                                     |
| ------------------ | ----- | ----------------------------------------------------------------------------------------------------------- |
| `navigation.md`    | 323   | App shell; 4 navigation destinations plus the account entry; 31 routes (RT-01..31); 8 dialogs; role handling; deep links; Mermaid route map; UI-D01..D06 |
| `screens.md`       | 2445  | 35 screens (27 pages, 8 dialogs), each with all states; 106 UIAC; AC coverage table; copy register of 426 keys; UI-D07..D14 |
| `design-system.md` | 278   | Light and dark tokens; 52 contrast pairs; type, spacing, motion, icons, components and focus rules; UI-D15..D20 |
| `components.md`    | 609   | 80 component contracts (CMP), 25 of them shared, with TypeScript props, layer rules, data hooks and test policy |
| `ui-tests.md`      | 152   | Test layers, per-screen find-it map, journeys UIJ-01..10, accessibility A-01..14, theme T-01..04, browser smoke B1..B8 |
| `stage-report.md`  | —     | This report                                                                                                 |

## Decisions and defaults

- UI-D01..D20 are recorded in their files with reasons. The ones that matter most:
  - UI-D01 follows D-318. `canInvite` is true for every account, and the "Clienții mei" section appears only once the
    account has a client or a pending invitation.
  - UI-D02: cross-domain composition happens in `src/app` through slots, so strength never imports coaching.
  - UI-D08: save buttons use `aria-disabled` and stay focusable. Each save carries an operation id (BR-019).
  - No toasts disappear on a timer. There are no charts in V1. Inputs are 16 px. Motion drops to 0 under reduced motion.
- Onboarding is minimal: there is no questionnaire. Sign-in leads straight to Jurnal, and questions appear only on the
  action that needs them, for example the rest timer.
- No physical fact or default value was invented. Plate sets, bar weight, rest durations and serving sizes are user
  input or come from FLOW 03 rules. Where a rule is missing, the screen shows an empty or "set it" state instead of a
  number.
- Romanian copy:
  - The table has 426 keys: 10 baseline-observed (`[B:n]`) and 416 marked `[P]` (proposed copy), each with its English
    meaning.
  - Sample data in wireframes is marked as illustrative and is not copy.
- Name reconciliation with FLOW 04 `contracts.md`:
  - Already applied: `elapsedMs`, `recordNoteDisplayed(noteId)` (C-CH-04) and D-318 for invitations.
  - The remaining drift is listed under _Prerequisites for later stages_ for FLOW 09.

## Unresolved blockers

These are carried from FLOW 03 and FLOW 04. None blocks Gate C for the FLOW 05 scope, but each limits what a screen
can promise.

| Id                        | Effect on UI                                                                                                        |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| OPEN-304                  | The invitation scope text `k:inv.scope` must match the scope the server grants. The copy is proposed and unconfirmed. |
| OPEN-305                  | Labels for expired and valid invitations. AC-F020-06 and AC-F067-02 are proved only once the wording and rule are fixed. |
| OPEN-312                  | The export file format. AC-F060-04 is unmapped.                                                                       |
| OPEN-313                  | Resolved by ADR-007. The UI does not enforce a code length.                                                           |
| OPEN-314                  | Account deletion has no screen in V1.                                                                                 |
| OPEN-318                  | There is no "disconnect" action. Only "Retrage accesul" (revoke) exists.                                              |
| D-318 vs ADR-007          | The decisions disagree on who may invite. The UI follows D-318, as FLOW 04 does (data-model.md:89, C-CO-01). FLOW 09 must settle it. |
| CMP-132                   | Showing trainers a per-session set count may go beyond AC-F003-04. FLOW 06 must review it.                            |
| Licences                  | The icon package and the accessibility checker are unnamed. FLOW 11 must check their licences.                        |
| UI-D20                    | Romanian diacritics (ș, ț) in the system font stack must be checked on real devices.                                  |
| OD-1..OD-5                | Owner decisions open in ADR-000.                                                                                      |

## Skipped or substituted

- **Independent reviewer:** none was run. A self-review pass in context replaced it. Blocker: scope of a single-agent
  stage. Cost: S.
- **FLOW 04 contracts:** read at the end instead of before design, because the agent wrote them in parallel. Some
  name drift remains (listed below). Cost: S.
- **Code and tests:** no code was written or run. `ui-tests.md` is a plan. The test runs belong to the build stages.
- **Romanian copy review:** a native-speaker review under ADR-014 is still pending for the 416 proposed strings.
- **Measured visual checks:** there are no screenshots, because no UI exists yet. Contrast was computed, not measured
  on a rendered page.
- **Unmapped ACs:** 18 ACs have no screen proof. Each has a reason in `screens.md`: server-only, no UI, or blocked by
  an OPEN item. The 18 are F001-03, F002-04, F003-01/02/03/05, F004-02/03, F006-02, F013-01..04, F018-07, F060-03/04
  and F068-02/04.

## Validation evidence

The numbers below come from node scripts run in this session. The scripts live in
`/tmp/claude-0/s/622340385658/scratchpad/`.

- `validate.mjs`: 22 checks, 22 PASS, 0 FAIL.
  - Screens: 35 unique SCR ids.
  - UIAC: 106 unique, and each appears in `ui-tests.md`.
  - Components: 80 CMP contracts, and every CMP reference is defined.
  - Routes: 31, all mapped. Every page has a route. There are 8 dialogs. Every screen appears in the Mermaid map.
  - ACs: 122 in total. 104 are mapped and 18 are unmapped, with no overlap. The coverage table matches every Proves line.
  - Features: 25 of 26 eligible features have a screen. F-013 has no UI by design. No screen exists for a
    non-eligible feature.
- `copy.mjs`: 426 keys, 0 conflicts and 0 undefined keys. 416 are proposed and 10 are baseline-observed.
- `contrast.mjs`: 52 of 52 pairs pass WCAG 2.2 AA.
  - The lowest body-text pair is light error on errorSoft, at 5.38:1.
  - The lowest secondary-text pair is 6.70:1.

## Gate C

**Gate C: PASS for the FLOW 05 scope, with the blockers above isolated.**

- Functional rules and journeys are complete, as the FLOW 03 stage report shows. FLOW 05 changed no rule.
- Screen states are complete. Every one of the 35 screens defines the empty, loading, error, offline or not-allowed,
  and success states, in a states table.
- Acceptance criteria are complete for the UI. Every AC that can be seen in the UI is mapped to a UIAC and a find-it
  test. The 18 unmapped ACs each carry a stated reason.
- What Gate C does not cover: the copy and behaviour that depend on OPEN-304, OPEN-305 and OPEN-312. Those screens show
  provisional text and are flagged in `screens.md`.

## Readiness

Ready for FLOW 06 (test design) and for implementation of every screen except these, whose final wording or behaviour
waits on a decision:

- the invitation scope text (OPEN-304)
- the expired-invitation labels (OPEN-305)
- the export format (OPEN-312)

## Prerequisites for later stages

- **FLOW 06:**
  - Review CMP-132 against AC-F003-04.
  - Turn UIAC and UIJ-01..10 into test cases.
  - Confirm the find-it harness at 390 and 1280 px.
- **FLOW 09:** settle D-318 vs ADR-007, then reconcile these names (FLOW 05 name → `contracts.md` name):

| FLOW 05                                        | contracts.md                                                     |
| ---------------------------------------------- | ---------------------------------------------------------------- |
| `deleteFoodEntry` / `restoreFoodEntry`         | `undoDeleteFoodEntry`                                            |
| `editSessionSet`                               | `reviseWorkoutSession`                                           |
| `getPrefillSource` / `selectPrefill`           | `getResumePrefill` / `selectResumeSet`                           |
| `listExercises`                                | `searchExercises`                                                |
| `getInvitationForAcceptance`                   | `previewInvitation`                                              |
| `listMyTrainers` / `listMyClients`             | `listMyConnections`                                              |
| `saveSessionComment`                           | `addSessionComment`                                              |
| `getRestTimerSetting` / `saveRestTimerSetting` | `getRestTimers` / `setRestTimer`                                 |
| `getReminder` / `saveReminder`                 | `getExerciseReminders` / `saveExerciseReminder`                  |
| `getEquipmentInventory`                        | `getEquipment` / `saveEquipment`                                 |
| `previewImport` / `confirmImport`              | `getImportCandidates` / `buildImportPreview` / `importWorkouts`  |
| `exportWorkoutsCsv`                            | `exportWorkouts`                                                 |
| `discardWorkout`                               | `discardDraft`                                                   |
| `plateBreakdown`                               | `computePlateBreakdown`                                          |
| `setDisplayName`                               | `updateDisplayName`                                              |
| `createInvitation` retry (`secretsWithheld`)   | not found in contracts.md                                        |
| `resolveInvitationCode`                        | not found in contracts.md                                        |

- **FLOW 11:** check the licences of the icon package and the accessibility checker.
- **Copy owner:** a native-speaker review of the 416 proposed strings (ADR-014).
- **Device check:** test the diacritic glyphs on real devices (UI-D20).
