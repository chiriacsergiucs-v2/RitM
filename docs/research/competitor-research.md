# Competitor research: unified file

Proposals and research input only: this file does not change Ritm's approved scope, the feature register, the scope
manifest or any ADR. Created by step S04 of `goals/ritm-feature-plan.md` as the outline and overview; the chapters are
filled by later steps. Language: English.

## Chapter 1. Overview

### 1.1 Purpose

This file is the single home of the competitor research. It is built from two source files:
`docs/research/competitor-features.md` (1018 lines at the start of step S03) and
`docs/research/top-apps-feature-trees.md` (424 lines), counted in `docs/research/work/baseline.md`. Steps S05 to S10
move each app's content into its own chapter without loss; steps S11 and S12 add cross-app tables and indexes; steps
S15 and S16 add the feature catalogue (`goals/ritm-feature-plan.md`, steps table).

Note on the sources: after step S13 this file replaces both source files. The coverage check
(`docs/research/work/coverage.md`) compares them with this file, and only then are the two source files removed; git
history keeps them (`goals/ritm-feature-plan.md`, Defaults).

Rules that hold for every chapter (`goals/ritm-feature-plan.md`, Rules for every step): no information is lost (every
fact, table row, user story, quote, source, conflict note and `[VERIFY]` tag of the sources appears here); every
statement traces to a source with file and line, or carries `[VERIFY]`; the file proposes and records, it decides
nothing.

### 1.2 The apps

One line per app, copied from the identity lines of the sources (the source's bracketed source numbers are left out
here; the chapters keep them).

| App | Line from the source | Source line | Chapter |
| --- | --- | --- | --- |
| Eat & Track | Developer: EAT & TRACK S.R.L, Cluj-Napoca, Romania; company reg. J12/1798/2021 | `docs/research/competitor-features.md:29` | 2 |
| Eat and Track | Name: Eat and Track (abbreviated in-app and in listings as E.A.T; subtitle: AI Meal Plans & Macro Tracker); Developer: Campbell Ventures LLC | `docs/research/competitor-features.md:412,414` | 4 |
| Mero: Macro Meal Planner | Name: Mero: Macro Meal Planner (launched on iOS as Mero Performance Meal Planner); Developer: Matt's Macros Limited, Las Vegas, NV, United States | `docs/research/competitor-features.md:582,584` | 5 |
| Mero Aahar | Name: Mero Aahar [VERIFY]; Developer: softech Foundation / Shrijana Rijal; developer based in Nepal [VERIFY] | `docs/research/competitor-features.md:977-978` | 6 |
| MyFitnessPal | Name: MyFitnessPal (store title: "MyFitnessPal: Calorie Counter"); Developer: MyFitnessPal, Inc. | `docs/research/top-apps-feature-trees.md:36-37` | 7 |
| YAZIO | Name: YAZIO (App Store title "AI Calorie Tracker by Yazio" (US), "AI Calorie Counter by Yazio" (RO)); Developer: YAZIO (App Store seller shown as YAZIO GmbH) | `docs/research/top-apps-feature-trees.md:172-173` | 8 |
| Lose It! | Name: Lose It! (App Store title "Lose It! – Calorie Counter"; Google Play title "Calorie Counter by Lose It!"); Developer: FitNow, Inc. (App Store) | `docs/research/top-apps-feature-trees.md:302-303` | 9 |

The store disambiguation chapter (3) records how the four "Eat and Track" and "Mero" candidates were told apart
(`docs/research/competitor-features.md:363-372`). The ranking rationale for the three top apps is in chapter 10
(`docs/research/top-apps-feature-trees.md:6-24`).

### 1.3 Source introduction (copied)

The lines below are lines 1 to 17 of `docs/research/competitor-features.md`, copied verbatim; the original line numbers
are given under the block. They are the introduction of the first source file and
explain its scope decisions and the report merge. They are placed here by step S04 and are not repeated in the chapters
(`docs/research/work/analysis.md`, section 5, unknown on lines 1 to 17).

```text
# Competitor features: Eat & Track

Research input only; it does not change Ritm's scope or feature register. Produced by `goals/competitor-features.md`.

Scope decisions (owner, 2026-12-11): "Eat and Track" is the Romanian nutrition journal "Eat & Track" by EAT & TRACK S.R.L.
The other candidate, JOJO APPS "Food Diary", was not researched. Mero was dropped: the only food-related "Mero" found
is a meal planner with no food or exercise logging, and the owner chose not to keep it.

Report merge (2026-12-11): a third-party report on "Eat and Track" and "Mero" (store discovery dated 2026-12-11), supplied by the
owner as a .docx, was merged into this file in full. Nothing from the report is independently verified by us. In the
"Eat & Track" section below, facts taken from the report are marked "(per report, <section>)"; the report has no page
numbers, so the marker names its section (for example "App 1B, B"). Where the report and our research disagree, both
values are kept in section F with their sources. The report's other apps are appended as separate sections "(from
report)" after this one. The report's "Eat and Track" by Campbell Ventures LLC (Apple App Store only) is the other "Eat and
Track" candidate; the owner chose EAT & TRACK S.R.L., so that section is reference only. The owner dropped Mero earlier;
its information (report and our own earlier research) is kept as reference.

```

Original line numbers of the block: line 1 title; line 2 blank; line 3 research-input note; line 4 blank; lines 5 to 7
scope decisions; line 8 blank; lines 9 to 16 report merge; line 17 blank
(`docs/research/competitor-features.md:1-17`).

### 1.4 How the slots are used

Every chapter from 2 to 13 has a stable heading, a one-line status under the heading and one or more slots. A slot is a
pair of HTML comment markers with nothing between them until its step fills it:

```text
<!-- SLOT: name BEGIN -->
<!-- SLOT: name END -->
```

Rules for the steps that fill slots (steps S05 to S10 run in parallel, so these rules keep them from colliding):

- A step writes only between the markers of its own slots and replaces only its own status line. It touches no other
  chapter, no heading and no marker of another slot.
- The markers stay in place after the slot is filled; the content sits between them. The empty-slot placeholder line
  ("Empty slot") between the markers is removed when the content is pasted in.
- A step may use `###` and deeper headings inside its slot; it does not add a `##` heading. Headings inside a slot are
  unique across the file, for example by repeating the app name.
- The status line is changed from "pending" to "done" with the step id when the slot is filled.
- A later merge puts the parallel results in the order of the chapter list below; slot names and the chapter order are
  the contract for that merge.
- The slot names are listed in the map in section 1.5.

### 1.5 Chapter map and baseline coverage

The map ties each chapter and slot to the baseline sections it must hold, so that step S13 can check coverage against
`docs/research/work/baseline.md`. Row numbers are the baseline's section numbers (first column of its tables); line
ranges are inclusive and come from the same file.

| Chapter | Slot | Step | Source file | Baseline rows | Source lines |
| --- | --- | --- | --- | --- | --- |
| 1. Overview | none (written by S04) | S04 | `docs/research/competitor-features.md` | 1 | 1-17 |
| 2. Eat & Track (EAT & TRACK S.R.L.) | `eat-track-srl` | S05 | `docs/research/competitor-features.md` | 2 to 11 | 18-362 |
| 3. Store disambiguation | `store-disambiguation` | S07 | `docs/research/competitor-features.md` | 12 to 15 | 363-405 |
| 4. Eat and Track (Campbell Ventures LLC) | `eat-and-track-campbell` | S06 | `docs/research/competitor-features.md` | 16 to 23 | 406-575 |
| 5. Mero: Macro Meal Planner | `mero-macro-meal-planner` | S07 | `docs/research/competitor-features.md` | 24 to 40 | 576-970 |
| 6. Mero Aahar | `mero-aahar` | S07 | `docs/research/competitor-features.md` | 41 to 48 | 971-1018 |
| 7. MyFitnessPal | `myfitnesspal` | S08 | `docs/research/top-apps-feature-trees.md` | 4 to 9 | 32-167 |
| 8. YAZIO | `yazio` | S09 | `docs/research/top-apps-feature-trees.md` | 10 to 15 | 168-297 |
| 9. Lose It! | `lose-it` | S10 | `docs/research/top-apps-feature-trees.md` | 16 to 21 | 298-424 |
| 10. Ranking rationale and review notes | `ranking-and-review` | S10 | `docs/research/top-apps-feature-trees.md` | 1 to 3 | 1-31 |
| 11. Cross-app tables | `cross-app-tables` | S11 | new content, from chapters 2 to 9 | none | none |
| 12. Sources index, conflicts and [VERIFY] index | `sources-index`, `conflicts-verify-index` | S12 | new content, from chapters 2 to 10 | none | none |
| 13. Catalogue | `catalogue-features`, `catalogue-implementation` | S15, S16 | new content, from chapters 2 to 10 | none | none |

Notes on the map:

- Baseline rows 1 to 48 of the first file and 1 to 21 of the second file (69 sections in all) are each assigned to one
  chapter; the first file's row 1 (lines 1 to 17) is in section 1.3 above, and the second file's rows 1 to 3 (lines 1 to
  31) go to chapter 10 (`docs/research/work/baseline.md`, tables for both files).
- The baseline counts for each row range are the "before" numbers for step S13; the counting script is at the end of
  `docs/research/work/baseline.md`.
- Chapter 1 contains no app data other than the lines copied in sections 1.2 and 1.3.
- The ranking rationale (rows 2 and 3 of the second file) says ranks 2 and 3 are the owner's choice from low-confidence
  evidence (`docs/research/top-apps-feature-trees.md:23`).

## Chapter 2. Eat & Track (EAT & TRACK S.R.L.)

Status: pending, step S05

<!-- SLOT: eat-track-srl BEGIN -->
Empty slot: baseline rows 2 to 11 of `competitor-features.md`, lines 18 to 362.
<!-- SLOT: eat-track-srl END -->

## Chapter 3. Store disambiguation

Status: pending, step S07

<!-- SLOT: store-disambiguation BEGIN -->
Empty slot: baseline rows 12 to 15 of `competitor-features.md`, lines 363 to 405.
<!-- SLOT: store-disambiguation END -->

## Chapter 4. Eat and Track (Campbell Ventures LLC)

Status: pending, step S06

<!-- SLOT: eat-and-track-campbell BEGIN -->
Empty slot: baseline rows 16 to 23 of `competitor-features.md`, lines 406 to 575.
<!-- SLOT: eat-and-track-campbell END -->

## Chapter 5. Mero: Macro Meal Planner

Status: pending, step S07

<!-- SLOT: mero-macro-meal-planner BEGIN -->
Empty slot: baseline rows 24 to 40 of `competitor-features.md`, lines 576 to 970.
<!-- SLOT: mero-macro-meal-planner END -->

## Chapter 6. Mero Aahar

Status: pending, step S07

<!-- SLOT: mero-aahar BEGIN -->
Empty slot: baseline rows 41 to 48 of `competitor-features.md`, lines 971 to 1018.
<!-- SLOT: mero-aahar END -->

## Chapter 7. MyFitnessPal

Status: pending, step S08

<!-- SLOT: myfitnesspal BEGIN -->
Empty slot: baseline rows 4 to 9 of `top-apps-feature-trees.md`, lines 32 to 167.
<!-- SLOT: myfitnesspal END -->

## Chapter 8. YAZIO

Status: pending, step S09

<!-- SLOT: yazio BEGIN -->
Empty slot: baseline rows 10 to 15 of `top-apps-feature-trees.md`, lines 168 to 297.
<!-- SLOT: yazio END -->

## Chapter 9. Lose It!

Status: pending, step S10

<!-- SLOT: lose-it BEGIN -->
Empty slot: baseline rows 16 to 21 of `top-apps-feature-trees.md`, lines 298 to 424.
<!-- SLOT: lose-it END -->

## Chapter 10. Ranking rationale and review notes

Status: pending, step S10

<!-- SLOT: ranking-and-review BEGIN -->
Empty slot: baseline rows 1 to 3 of `top-apps-feature-trees.md`, lines 1 to 31.
<!-- SLOT: ranking-and-review END -->

## Chapter 11. Cross-app tables

Status: reserved, pending, step S11 (identity, pricing and tiers)

<!-- SLOT: cross-app-tables BEGIN -->
Empty slot: app identity table and pricing and tiers table, built from chapters 2 to 9.
<!-- SLOT: cross-app-tables END -->

## Chapter 12. Sources index, conflicts and [VERIFY] index

Status: reserved, pending, step S12

<!-- SLOT: sources-index BEGIN -->
Empty slot: sources index, built from the sources of chapters 2 to 10.
<!-- SLOT: sources-index END -->

<!-- SLOT: conflicts-verify-index BEGIN -->
Empty slot: conflicts and [VERIFY] index, built from chapters 2 to 10.
<!-- SLOT: conflicts-verify-index END -->

## Chapter 13. Catalogue

Status: reserved, pending, steps S15 and S16

<!-- SLOT: catalogue-features BEGIN -->
Empty slot: normalised catalogue features (step S15), built from `docs/research/work/raw-features.md`.
<!-- SLOT: catalogue-features END -->

<!-- SLOT: catalogue-implementation BEGIN -->
Empty slot: per-app implementation and user notes for each catalogue feature (step S16).
<!-- SLOT: catalogue-implementation END -->
