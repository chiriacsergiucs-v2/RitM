# Goal: Ritm feature plan from competitor research

## How to run

In any session on this repository, say: `Run goals/ritm-feature-plan.md, RUN FLOW NN` (01 to 05). This file is the
whole instruction set; no chat history is needed. Run only the stage named, then stop and wait for the owner. If a
stage's prerequisite output does not exist, stop and name the stage to run first.

## Context

The owner wants Ritm to offer most of what the competition offers, plus new features that win market share. "What the
competition offers" means the features recorded in the research file, and nothing else.

The work turns the competitor research into one unified research file, then a complete feature list for Ritm, then an
architecture and implementation plan, then an execution method with full traceability. Every stage produces proposals
with provisional ids. The owner later chooses which to approve and implement and sets the scope; that choice is what
makes the work comply with CLAUDE.md (Hard rules › Scope). Nothing in these stages changes Ritm's approved scope.

Inputs:

- Research: `docs/research/competitor-features.md` (Eat & Track by EAT & TRACK S.R.L.; a merged third-party report; Eat
  and Track by Campbell Ventures LLC; Mero: Macro Meal Planner; Mero Aahar) and
  `docs/research/top-apps-feature-trees.md` (MyFitnessPal, YAZIO, Lose It!). After RUN FLOW 01 the unified file
  replaces both.
- Repo guide: `CLAUDE.md`, then the files it lists under "Read first".
- Current state: `docs/flow-02/feature-register.md`, `docs/flow-10/scope-manifest.md`, `docs/flow-04/domains.md`,
  `docs/flow-04/adr/ADR-000-index.md`, `docs/flow-07/work-packages.json`, `docs/flow-07/operating-model.md`,
  `docs/backlog.md`, `docs/gaps.md`, and the code under `src/` and `supabase/` as far as it exists.

### Rules for every stage

- No information may be lost. Every fact, table row, user story, quote, source, conflict note and `[VERIFY]` tag in the
  research appears in the unified file.
- No assumptions. Every statement traces to a research source, a repo file (path and line) or a web source opened in
  the session. Anything else is tagged `[VERIFY]` or recorded as an OPEN item (CLAUDE.md › Facts).
- No deliberate inclusion or exclusion. Every feature found in the research gets a row in every later list. If a feature
  conflicts with a hard rule or an accepted ADR, keep the row and name the conflict and the rule id; the owner decides.
- New features that go beyond the competition come from evidence: a user complaint, a gap or a conflict recorded in the
  research, or a capability Ritm already has in its register. Cite the evidence for each.
- Follow the precedence in CLAUDE.md. Do not edit the scope manifest, the feature register, `work-packages.json` or any
  ADR. Write proposals and candidates with provisional ids instead; the owner approves and scopes them afterwards.
- Use the repo's own id schemes, domains and document conventions wherever they exist. Read them from the repo; do not
  guess them. Where the repo has none, use the Defaults below.
- A suggested service, library or architecture choice must fit the stack and hard rules in CLAUDE.md. Name the exact
  package or service. With web access, check its licence, current version and maintenance status, and cite the page;
  otherwise tag it `[VERIFY]`. A suggestion that needs a new network origin, a secret, telemetry or offline behaviour
  beyond the ADRs is marked "needs ADR".
- Without file access to the repository, stop and say so.

### Stages

**RUN FLOW 01: Unify the research**

- Inputs: the two research files.
- Dependencies: none.
- Output: one unified research file. It holds all content of both files, reorganised for reading: an overview, a
  per-app chapter with the original sections, and new cross-app tables or chapters where they help (see Defaults). Then
  a coverage check: a table listing every section of the two source files and where it now lives, and a count of user
  stories, table rows and sources before and after. The counts must match, or each difference is explained.

**RUN FLOW 02: Cross-app feature catalogue**

- Inputs: the unified file.
- Dependencies: RUN FLOW 01.
- Output: a new chapter in the unified file: one normalised list of every distinct feature across all apps. Per
  feature: which apps have it, how each app implements it today (behaviour, tier, platform, limits, version first
  seen), what users say about it, and source references. Features that are the same capability under different names
  are merged into one row that lists every name.

**RUN FLOW 03: Ritm feature list by domain**

- Inputs: the catalogue, the current state.
- Dependencies: RUN FLOW 02.
- Output: an exhaustive list of features for Ritm, grouped by the domains in `docs/flow-04/domains.md` (a feature that
  fits no domain goes under "No domain yet" with a note). One entry per catalogue feature, plus evidence-based new
  features. Each entry has a provisional id and:
  1. what it does, in plain non-technical words;
  2. status in Ritm today: already in the feature register (its id, and whether the scope manifest selects it), partly
     covered, or new;
  3. technical summary;
  4. possible implementation: exact services, libraries, data model, and where it sits in the repository tree;
  5. effort estimate on the 1–100 scale, with its basis;
  6. dependencies on other entries;
  7. conflicts with hard rules or ADRs, and "needs ADR" where it applies;
  8. evidence: catalogue row and sources.

**RUN FLOW 04: Architecture design and implementation plan**

- Inputs: the feature list, the current state.
- Dependencies: RUN FLOW 03.
- Output: a plan from the current state of the repository to delivery, in milestones. Each milestone delivers a batch
  of features. Batches start with features that have few or no dependencies and grow outward to the complex ones. The
  plan includes:
  1. the current state, from the repo: what exists, what is selected, what is open;
  2. the target architecture and the decisions to take early so the code can grow to the full list without rework
     (data model, domain boundaries, shared services, extension points), each tied to the features that need it;
  3. the dependency graph of features;
  4. the milestones in order, each with its features, prerequisites, exit criteria, and the tests and quality gates it
     must pass;
  5. exhaustive steps inside each milestone, each written as a task with a provisional id. A task carries its full
     scoped detail: what is in and out of the task, the files or areas it touches, acceptance criteria, tests to write,
     dependencies, the feature and user story it serves, and its effort on the 1–100 scale. The detail must be complete
     enough for the owner to approve or reject the task as written;
  6. a list of ADR candidates: the question, the options, the evidence, which milestone needs the decision;
  7. risks and OPEN items.

**RUN FLOW 05: Execution method and traceability**

- Inputs: the plan, `docs/flow-07/operating-model.md`, `docs/flow-07/work-packages.json`.
- Dependencies: RUN FLOW 04.
- Output: the recommended way to run the plan step by step inside the repo's existing workflow (work packages, skills,
  goals, change management, owner decisions). It includes:
  1. a traceability matrix: milestone → feature → user story → task → ADR candidate → test and quality gate → research
     source, all by provisional id. Every row is complete or says what is missing;
  2. an approval sheet for the owner: every provisional feature and task with a blank decision column (approve, reject,
     defer) and what each approval unblocks, plus how an approved item becomes a real work package and scope entry
     under the repo's change-management rules;
  3. the order of owner decisions needed;
  4. the first three concrete next steps, each with its inputs and the evidence behind it;
  5. how progress and evidence are recorded as work proceeds.

### Defaults (change if needed)

- Unified file: `docs/research/competitor-research.md`. The two source files are removed in the same change, after the
  coverage check passes; git history keeps them.
- New cross-app chapters in RUN FLOW 01: app identity table, pricing and tiers table, sources index, conflicts and
  `[VERIFY]` index.
- Outputs of RUN FLOW 03 to 05: `docs/research/ritm-feature-proposals.md`, `docs/research/ritm-implementation-plan.md`,
  `docs/research/ritm-execution-traceability.md`.
- Effort scale 1–100, relative: 1 is the smallest item in the list, 100 the largest. Each score has a one-line basis
  (parts touched, new data, new services, tests, unknowns). A feature's score is the sum of its tasks' scores, capped
  at 100 with the true sum shown.
- Provisional ids: PF-001 for a proposed feature, PT-001 for a proposed task, PA-001 for an ADR candidate, PM-01 for a
  milestone. They must not collide with existing ids. Final ids are given when the owner approves an item.
- User story format: "As a <role>, I want <capability>, so that <benefit>", with roles the repo already defines.
- Language: English for these documents. Visible app text stays Romanian (CLAUDE.md › Text).
- Web research: only to verify a named library, service or platform fact, not to add competitors.
- Git: commit on the session's working branch, one commit per stage. Do not merge.

## Agents

| Step                           | Agent                   | Why                                                    |
| ------------------------------ | ----------------------- | ------------------------------------------------------ |
| Stage work (01–05)             | general-purpose         | long document work; one agent per stage or per app     |
| Repo state for stages 03–05    | Explore                 | read-only sweep of the register, domains, ADRs, `src/` |
| Library and service facts      | web-fetch               | licence, version and maintenance pages                 |
| Review after each stage        | general-purpose (fresh) | independent of the writer                              |

## Checks

Each check applies to the stage that was run.

1. C1: Docs remain consistent and no id collides.
   - Command: `pnpm docs:check && pnpm check:refs && pnpm check:ids && pnpm check:coverage`
   - Fix agent: general-purpose
2. C2: The output is formatted.
   - Command: `pnpm format:check` (fix with `pnpm format`)
   - Fix agent: general-purpose
3. C3: Scope-governing files are untouched.
   - Command: `git diff --name-only origin/main...HEAD -- docs/flow-10/scope-manifest.md docs/flow-02/feature-register.md docs/flow-07/work-packages.json docs/flow-04/adr`
     prints nothing.
   - Fix agent: general-purpose
4. C4: The stage's output exists and is complete. For RUN FLOW 01: the coverage table lists every source section and
   the before and after counts match or are explained. For RUN FLOW 02 to 05: every catalogue feature has a row in the
   stage's output, and every entry has all its required fields.
   - Evidence: an independent reviewer's findings list is empty, or every finding is fixed and re-reviewed.
   - Fix agent: general-purpose
5. C5: Every statement traces to a research source, a repo file and line, or an opened web source, or carries
   `[VERIFY]`. No feature from the research was left out.
   - Evidence: an independent reviewer samples at least 20 entries per stage and reports each as supported or not.
   - Fix agent: general-purpose

Fix the cause of a failure; never weaken a check (operating-model §5).

## Limits

Max loops: 3 per stage

## Report

goals/reports/ritm-feature-plan-YYYY-MM-DD.md, one section per stage run: the stage, the commit, each check's result
with its evidence, and what is left open.
