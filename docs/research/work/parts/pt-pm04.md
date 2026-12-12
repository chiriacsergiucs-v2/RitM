# PM-04 Open items and narrow ADRs: tasks (part file for step S28)

Proposals only. Each task is deliverable in one pull request. Nothing here approves a feature, selects scope or
  changes an accepted ADR. PT ids run PT-400 to PT-499. Dependencies on earlier milestones (PM-01) are written as
  PF ids because those PT ids are in other part files; effort uses the S23 relative scale of 1 to 100. A decision
  named by a PA id stays a proposal until the owner or an accepted ADR decides it.

#### PF-012 Meal category reassignment and entry timestamps

Status: Not built; register rows F-036 and F-038 are conditional and not selected. All three tasks are new.

##### PT-400 Add meal slot and entry time columns and extend the revise command
- In: A forward-only migration adds nullable `meal_slot` (text, check against a fixed list) and `eaten_at`
  (timestamptz) to `food_entries`, and `food_revise_entry` accepts both fields with the base revision. The journal
  date and zone columns stay the source of the day; a time change that crosses midnight is a date correction that
  moves the contribution once.
- Out: No slot list is invented (it comes from the owner). No screen, no change to the day-total views, no trainer
  read of the new fields.
- Areas touched: New migration under `supabase/migrations`; `food_revise_entry` replaced in that migration
  (applied migrations stay untouched); new SQL test file under `supabase/tests` next to `food_entries.sql`.
- Acceptance criteria: (1) Existing rows stay valid with both columns null and the previous client still works
  (QG-10). (2) A slot outside the owner's list is refused with a typed invalid value, not clamped
  (QG-15, ADR-012). (3) A stale base revision returns the typed stale value and stores nothing. (4) A slot-only
  change leaves every day total unchanged (BR-010). (5) A time change across midnight moves the contribution once
  and keeps portion and save time (BR-011), as the owner answers OPEN-302.
- Tests: SQL: T-058, T-059, T-057 (extended); SQL T-010, T-013, T-017, T-018, T-020 (QG-13),
  migration T-203, T-204. New tests needed: SQL for the slot check and the stale revision.
- Dependencies: PA-004 (slot owner), PA-005, PA-016 (FoodEntry contract); owner items: OPEN-302 and the slot list
  (KA-069); stop conditions 7.2 item 1 (contract type), item 4 (slot list unknown), item 7 (not selected).
- Serves: `PF-012`; As a client, I want to see the time of each entry and move a logged meal between breakfast,
  lunch, dinner and snacks, so that my day matches how I ate.
- Effort: 12 (1 migration, 1 function change, 1 SQL test kind, 3 unknowns)

##### PT-401 Add the meal slot model and carry it through the food data adapter
- In: Adds `model/meal-slot.ts` with the typed slot values and the FoodEntry type fields, and carries `meal_slot`
  and `eaten_at` through the food data adapter read and revise calls. Invalid values come back as typed results.
- Out: No screen and no text keys; no slot list beyond the owner's answer; no change to day-total arithmetic.
- Areas touched: New file `src/domains/food/model/meal-slot.ts`; `src/domains/food/model/types.ts`,
  `model/index.ts`, `src/domains/food/data/index.ts`; tests under `tests/domains/food`.
- Acceptance criteria: (1) The model exposes the slot list as a typed value used by validation. (2) The adapter
  sends the base revision with every revise call and maps the typed stale value. (3) An unknown slot returns a
  typed invalid value with its field. (4) `pnpm typecheck` and the food unit tests pass with no change to the
  existing energy tests.
- Tests: Unit: T-028, T-055 stay green (unchanged); new tests needed: unit for slot validation and adapter
  mapping.
- Dependencies: PT-400; PA-016.
- Serves: `PF-012`; As a client, I want a logged meal to carry its meal and time, so that I can correct it without
  re-entering it.
- Effort: 8 (1 domain-model file, 1 adapter change, 1 test kind, 1 unknown)

##### PT-402 Add the slot selector, time field and long-press move with Romanian keys
- In: Adds a slot selector and a time field to the food entry and label-entry screens, a long-press action on a
  day-list entry that moves it to another slot, and the typed keys `food.entry.slot.*` and `food.entry.time`. The
  day view shows the time of each entry.
- Out: No per-slot totals or targets (see PF-032); no trainer view of slot or time; no automatic late-entry
  prompt.
- Areas touched: `src/domains/food/ui/FoodEntryScreen.tsx`, `LabelEntryScreen.tsx`, `FoodDayScreen.tsx`;
  `src/platform/i18n/ro-food.ts`; new find-it tests under `tests/find-it/food`.
- Acceptance criteria: (1) The time of each entry is visible in the day list. (2) Long-pressing an entry offers
  the slots and the move saves once with its operation id. (3) The day total is unchanged after a move. (4) All
  visible text goes through `t()` with typed keys and `ro-RO` formatting (QG-07). (5) The long-press action also
  has a visible button alternative so it can be found by role (QG-16, QG-17). (6) Backlog and matrix rows are
  updated only with evidence.
- Tests: Find-it: T-060, T-064; accessibility and responsive T-191, T-194, T-195, T-196; theme T-197, T-198;
  unit T-216. New tests needed: find-it for the move and the time field.
- Dependencies: PT-400, PT-401; owner selection of F-036 and F-038 first (not selected, 7.2 item 7).
- Serves: `PF-012`; As a client, I want to long-press a logged meal and move it to another meal, so that my
  journal shows what I really ate when.
- Effort: 11 (1 screen change, 1 text key group, 1 gesture, 2 test kinds, 1 unknown)

Task effort sum: 31 (entry effort in S23: 34; sum capped at 100 for the feature score, true sum shown)

#### PF-026 Personalised calorie and macro goals

Status: Not built; no register row. All three tasks are new. The first version takes numbers typed by the client;
  no formula is coded.

##### PT-403 Add the goals table, set-goal command and owner read
- In: A migration adds `food_goals` (client_id, energy_kcal, protein_g, fat_g, carbohydrate_g, effective_from
  date, revision), append-only by effective date, with row-level security, the command `food_set_goal(goal,
  effective_from, operation id)` and an owner read. History stays correct because a later effective date never
  rewrites an earlier row.
- Out: No calculator from body data (PF-027); no trainer-set goal; no per-meal or weekly target; no kJ conversion.
- Areas touched: New migration under `supabase/migrations`; new SQL test file under `supabase/tests`;
  `supabase/tests/data_paths.json` entry if the repo's SQL checks require one [VERIFY].
- Acceptance criteria: (1) Only the owner reads and writes goals through the function; direct writes are refused
  (T-018). (2) A negative or missing value returns a typed invalid value with its field, never clamped (QG-15).
  (3) The same operation id sent twice stores one row. (4) A trainer without a grant gets no goal body (QG-13).
  (5) The read index uses the owner column (T-199).
- Tests: SQL: SQL T-010, T-013, T-017, T-018, T-020 (QG-13), migration T-203, T-204, T-199. New tests needed: SQL
  for the command, idempotency and effective-date history.
- Dependencies: PA-005, PA-017 (additive food table ADR); PA-020 (trainer read, a default of owner-only keeps it
  out); owner items: who may set goals and the formula question (no OPEN id found); stop conditions 7.2 item 1,
  item 4, item 7.
- Serves: `PF-026`; As a client, I want to set my daily calorie and macro target, so that I can see how my day
  compares with it.
- Effort: 14 (1 table, 1 function, 1 read, 1 SQL test kind, 2 unknowns)

##### PT-404 Add the goals model and data adapter with the progress comparison
- In: Adds `model/goals.ts` and `data/goals.ts`: typed goal values, the choice of the goal in force on a date, and
  the comparison of a day's totals, taken from the existing day-total view, against it. The device only subtracts;
  it never recomputes totals.
- Out: No formula from body data; no storage of profile data; no rounding rule beyond the existing display rule.
- Areas touched: New files `src/domains/food/model/goals.ts` and `src/domains/food/data/goals.ts`;
  `src/domains/food/model/index.ts` and `data/index.ts`; tests under `tests/domains/food`.
- Acceptance criteria: (1) The goal in force on a date is the latest with an earlier or equal effective date. (2)
  Progress is computed from the view totals and the goal only. (3) A day with kJ entries follows the OPEN-301
  answer; until then progress is not shown for it [VERIFY]. (4) Typed results for every failure (QG-15).
- Tests: Unit: new tests needed (goal selection, progress, unit rule); T-064 stays green.
- Dependencies: PT-403; PF-002 (day totals view, PM-01); owner item OPEN-301.
- Serves: `PF-026`; As a client, I want my day's totals measured against my target, so that I know how much I have
  left.
- Effort: 10 (2 domain files, 1 test kind, 2 unknowns)

##### PT-405 Add the goals screen, route and progress display with Romanian keys
- In: Adds the screen at route `/food/goals` to set a goal and see progress on the day view, with the typed keys
  `food.goals.*`, and a feature-registry entry that keeps it out of the build until selected.
- Out: No suggestion engine, no trainer-facing goal, no weekly or per-meal section (PF-032, PF-033 extend this
  screen later).
- Areas touched: New file `src/domains/food/ui/GoalsScreen.tsx`; `src/domains/food/ui/FoodDaySummary.tsx`;
  `src/app/routes-food.ts`, `screens-food.tsx`, `features.ts`; `src/platform/i18n/ro-food.ts`; new tests under
  `tests/find-it/food`.
- Acceptance criteria: (1) A signed-in client reaches the screen by role and visible Romanian text at phone and
  desktop width (QG-17). (2) Progress shows against the goal in force. (3) With the feature disabled the screen is
  absent from the bundle (QG-18, T-201). (4) All text uses `t()` and `ro-RO` numbers (QG-07). (5) No journal
  values reach logs (QG-05, T-181).
- Tests: Find-it: T-194, T-191, T-195, T-196, T-197, T-198, T-216; performance T-201; security T-181. New tests
  needed: find-it for set and progress.
- Dependencies: PT-403, PT-404; PF-002 (PM-01); owner selection (not in register, 7.2 item 7).
- Serves: `PF-026`; As a client, I want a screen where I enter my calorie and macro target and see my progress, so
  that I stay on course.
- Effort: 14 (1 screen, 1 route, 1 text key group, 1 feature entry, 2 test kinds, 1 unknown)

Task effort sum: 38 (entry effort in S23: 42; sum capped at 100 for the feature score, true sum shown)

#### PF-032 Meal-level calorie and macro targets

Status: Not built; no register row. Follows PF-012 (meal slot) and PF-026 (goals screen).

##### PT-406 Add the meal targets table and set-target command
- In: A migration adds `food_meal_targets` (client_id, meal_slot, energy_kcal, protein_g, fat_g, carbohydrate_g,
  effective_from) using the `meal_slot` values of PT-400, the command `food_set_meal_target(...)` with operation
  id, and an owner read.
- Out: No automatic split of the daily goal over slots (an owner rule); no trainer read; no UI.
- Areas touched: New migration under `supabase/migrations`; new SQL test file under `supabase/tests`.
- Acceptance criteria: (1) A target for a slot outside the list is refused with a typed value. (2) Only the owner
  writes through the function (T-018) and reads (QG-13). (3) Replay with one operation id stores one row. (4) The
  foreign reference to the slot list follows an allowed domain edge (T-017).
- Tests: SQL: SQL T-010, T-013, T-017, T-018, T-020 (QG-13), migration T-203, T-204. New tests needed: SQL for the
  command and slot check.
- Dependencies: PT-400, PT-403; PA-004, PA-005, PA-016, PA-017; owner item: slot list KA-069 and the split rule;
  stop conditions 7.2 item 1, item 4, item 7.
- Serves: `PF-032`; As a client, I want to set a calorie and macro target per meal, so that each meal fits my day.
- Effort: 11 (1 table, 1 function, 1 SQL test kind, 2 unknowns)

##### PT-407 Add the meal targets model and data adapter
- In: Adds `food/model` code for the per-slot comparison and the adapter calls for the new command and read. The
  slot total is compared against its target on the device; the total itself comes from the entries of that slot.
- Out: No split rule; no change to goals files beyond additions; no rounding rule beyond the existing one.
- Areas touched: `src/domains/food/model/goals.ts` and `data/goals.ts` (created by PT-404), `model/index.ts`,
  `data/index.ts`; tests under `tests/domains/food`.
- Acceptance criteria: (1) A slot with no target shows no comparison. (2) The slot total counts only entries of
  that slot on their journal date (BR-010). (3) kJ days follow OPEN-301 as in PT-404. (4) Typed results for
  failures.
- Tests: Unit: new tests needed (slot total, comparison).
- Dependencies: PT-404, PT-401, PT-406; owner item OPEN-301.
- Serves: `PF-032`; As a client, I want each meal compared with its own target, so that I can adjust the rest of
  the day.
- Effort: 7 (2 domain files, 1 test kind, 2 unknowns)

##### PT-408 Add the per-meal target section and Romanian keys to the goals screen
- In: Adds a per-slot section to the goals screen and to the day view, with the typed keys `food.mealTargets.*`.
- Out: No new route; no suggestion of targets; no trainer display.
- Areas touched: `src/domains/food/ui/GoalsScreen.tsx` (PT-405), `FoodDaySummary.tsx`;
  `src/platform/i18n/ro-food.ts`; new tests under `tests/find-it/food`.
- Acceptance criteria: (1) Each slot shows its total against its target at phone and desktop width. (2) Setting a
  target saves once. (3) Text through `t()` and `ro-RO` (QG-07). (4) Disabled feature absent from the bundle
  (T-201).
- Tests: Find-it: T-194, T-191, T-195, T-196, T-216; performance T-201. New tests needed: find-it for the section.
- Dependencies: PT-405, PT-407; owner selection (7.2 item 7).
- Serves: `PF-032`; As a client, I want to see per-meal targets next to what I logged, so that I know what each
  meal still needs.
- Effort: 11 (1 screen section, 1 text key group, 2 test kinds, 1 unknown)

Task effort sum: 29 (entry effort in S23: 30; sum capped at 100 for the feature score, true sum shown)

#### PF-033 Flexible weekly calorie budget

Status: Not built; no register row. Follows PF-026 (goals screen).

##### PT-409 Add the weekly budget table, set command and week progress read
- In: A migration adds `food_weekly_budgets` (client_id, week_start date, energy_kcal, effective_from), the
  command `food_set_weekly_budget(...)` and the read `food_week_progress(week_start)` that sums the owner's day
  totals over seven journal dates.
- Out: No new entry data; no carry-over rule invented; no kJ conversion; no trainer read.
- Areas touched: New migration under `supabase/migrations`; new SQL test file under `supabase/tests`.
- Acceptance criteria: (1) The read sums seven journal dates by journal date (BR-010) and gives one subtotal per
  energy unit (BR-003, BR-012). (2) Only the owner reads and writes (QG-13, T-018). (3) Replay with one operation
  id stores one row. (4) A missing week start or negative amount returns a typed value (QG-15).
- Tests: SQL: SQL T-010, T-013, T-017, T-018, T-020 (QG-13), migration T-203, T-204, T-199. New tests needed: SQL
  for the read and the command.
- Dependencies: PA-005, PA-017; owner items: week start and carry-over rule (no OPEN id found), OPEN-301; stop
  conditions 7.2 item 1, item 4, item 7.
- Serves: `PF-033`; As a client, I want a weekly calorie budget, so that I can spend it across the days as my week
  requires.
- Effort: 15 (1 table, 2 functions, 1 SQL test kind, 3 unknowns)

##### PT-410 Add the budget model and data adapter
- In: Adds `model/budget.ts` for remaining energy for the week and per remaining day, and the adapter calls for
  the new command and read.
- Out: No carry-over rule beyond the owner's answer; no rounding rule beyond the existing display rule.
- Areas touched: New file `src/domains/food/model/budget.ts`; `src/domains/food/data/goals.ts` (PT-404),
  `model/index.ts`; tests under `tests/domains/food`.
- Acceptance criteria: (1) Remaining per day is computed from the read result with the owner's rule. (2) Dates use
  the journal date, not the device zone (ADR-013). (3) Typed results for every failure.
- Tests: Unit: new tests needed (remaining energy, week boundary).
- Dependencies: PT-409, PT-404; owner items: week start, carry-over rule.
- Serves: `PF-033`; As a client, I want to see what is left of my weekly budget, so that I can plan the remaining
  days.
- Effort: 9 (1 domain file, 1 adapter change, 1 test kind, 2 unknowns)

##### PT-411 Add the weekly budget section and Romanian keys to the goals screen
- In: Adds a weekly section to the goals screen with remaining energy for the week and per remaining day, dates in
  `ro-RO`, and the keys `food.budget.*`.
- Out: No new route; no chart (PF-051); no trainer display.
- Areas touched: `src/domains/food/ui/GoalsScreen.tsx` (PT-405); `src/platform/i18n/ro-food.ts`; new tests under
  `tests/find-it/food`.
- Acceptance criteria: (1) The person sets a budget and sees remaining energy. (2) Dates and numbers use `ro-RO`
  (QG-07, T-216). (3) Findable at phone and desktop width (QG-17). (4) Disabled feature absent from the bundle
  (T-201).
- Tests: Find-it: T-194, T-191, T-195, T-196, T-197, T-198, T-216; performance T-201. New tests needed: find-it
  for the section.
- Dependencies: PT-405, PT-410; owner selection (7.2 item 7).
- Serves: `PF-033`; As a client, I want to move calories between days within a weekly budget, so that one big day
  does not break my plan.
- Effort: 12 (1 screen section, 1 text key group, 2 test kinds, 2 unknowns)

Task effort sum: 36 (entry effort in S23: 39; sum capped at 100 for the feature score, true sum shown)

#### PF-039 Watch, tablet and other device apps

Status: Not built; register row F-047 (paired-watch set logging) is conditional and not selected. Tablet needs
  layout work only; the watch part is blocked by PA-014. The native watch app itself has no package named and is
  not scoped here [VERIFY].

##### PT-412 Check and fix tablet widths in the layout
- In: Runs the existing responsive and accessibility checks at tablet widths and fixes the layout where a screen
  breaks, reusing the two-pane work open in the gaps ledger (G-057).
- Out: No native app; no new feature; no new screen.
- Areas touched: `src/ui-kit`, `src/app/styles.css`, screen CSS under `src/domains/*/ui`; tests under
  `tests/find-it`.
- Acceptance criteria: (1) Every route has no horizontal scroll at the tablet widths the owner names
  (QG-17, T-195). (2) Pointer targets and contrast stay within the gates (T-196, T-197). (3) G-057 is updated with
  evidence, not closed without it. (4) No new dependency.
- Tests: Responsive and accessibility: T-194, T-195, T-196, T-191; theme T-197, T-198. New tests needed: find-it
  at the tablet width.
- Dependencies: WP-072 (partially done); G-057; owner item: which tablet widths count (no OPEN id found).
- Serves: `PF-039`; As a client, I want to use the app on a tablet, so that I can log on whichever device is at
  hand.
- Effort: 8 (1 layout pass, 2 test kinds, 1 unknown)

##### PT-413 Add a device-side queue entry type for watch set payloads
- In: Adds a record type to the device store for a set payload received from a paired watch, held until the phone
  app sends it through the existing idempotent finish path. No watch credential reaches the backend.
- Out: No new server function; no second sign-in path; no cross-device draft recovery; does not touch the workout
  draft record except through the new type.
- Areas touched: `src/platform/device-store/index.ts`, `src/platform/commands/index.ts`; tests under
  `tests/platform`.
- Acceptance criteria: (1) The store version change is forward-compatible: an existing draft record still opens
  (T-080). (2) A queued payload survives a reload and is resent once with its operation id (T-244). (3) A
  different account on the device never sees or uploads it (T-081). (4) No payload content reaches logs
  (QG-05, T-181).
- Tests: Persistence: T-082, T-244, T-080, T-081; security T-181. New tests needed: unit and persistence for the
  new record type.
- Dependencies: PA-014 (native shell scope), PA-015 (device store), PA-005; owner item: native apps in or out of
  scope; stop conditions 7.2 item 1 (device store schema, platform, authentication), item 3, item 7. Hard needs
  from PM-01: PF-100 and PF-109 [VERIFY whether the plan lists them for PF-039; S24 lists none].
- Serves: `PF-039`; As a client, I want sets logged on a paired watch to reach my journal, so that I do not carry
  my phone between sets.
- Effort: 13 (1 device-store change, 1 platform change, 2 test kinds, 3 unknowns)

##### PT-414 Add the phone-side receiver and pairing status screen with Romanian keys
- In: Adds the phone-side code that receives a watch payload, validates it with the set rules and calls the
  existing `strength_finish_session` path, plus a pairing and status screen with a `watch.*` key family.
- Out: No watch app code, no watch platform choice, no new route outside the app shell mapping.
- Areas touched: New files under `src/app` (screen and mapping, next to `screens-strength.tsx`);
  `src/domains/strength/data`; `src/platform/i18n/ro-strength.ts`; tests under `tests/find-it/strength`.
- Acceptance criteria: (1) A valid payload ends in one session with the original sets and units (T-021 pattern).
  (2) An invalid payload is a typed value and stores nothing (T-035). (3) A trainer reads the result only under
  the workout grant (T-010). (4) Text uses `t()` (QG-07).
- Tests: Integration T-021, T-035; SQL T-010; find-it T-194. New tests needed: find-it for pairing status.
- Dependencies: PT-413; PA-014; owner item: native apps in or out of scope; OPEN-308 (one active editor).
- Serves: `PF-039`; As a client, I want my phone to accept sets from my watch and show their status, so that I can
  check that nothing is lost.
- Effort: 14 (1 screen, 1 text key group, 1 external dependency decision, 2 test kinds, 2 unknowns)

Task effort sum: 35 (entry effort in S23: 42; sum capped at 100 for the feature score, true sum shown)

#### PF-051 Progress charts and history graphs

Status: Not built; no register row. A client-only chart drawn without a library from existing views needs no ADR.

##### PT-415 Add an SVG chart component with a text-table alternative
- In: Adds a small chart component to the UI kit that draws a series as inline SVG with ro-RO axis text and a
  table alternative. It imports only `src/shared`, never a domain.
- Out: No chart library; no trainer-facing chart; no data fetching.
- Areas touched: New files under `src/ui-kit` (next to `Button.tsx`); tests under `tests/find-it`.
- Acceptance criteria: (1) The component renders a series and an empty state from props only. (2) Every chart has
  a text table alternative (QG-16, T-191). (3) Axis text and numbers use `ro-RO` through keys (QG-07, T-216). (4)
  Colours come from tokens in light and dark (T-197, T-198). (5) No new dependency (QG-08).
- Tests: Accessibility and theme: T-191, T-197, T-198, T-216. New tests needed: component tests for the chart.
- Dependencies: None earlier; library question only if the owner wants one (QG-08, 7.2 item 1 if a dependency is a
  network or contract change [VERIFY]).
- Serves: `PF-051`; As a client, I want charts of my history, so that I can see my progress over time.
- Effort: 8 (1 component, 1 text key group, 2 test kinds, 1 unknown)

##### PT-416 Compose the history screen in the app layer from food and strength series
- In: Adds a history screen in `src/app` that reads series through the `index.ts` of food and strength and shows
  them with a range switch, keys `charts.*` and an empty state.
- Out: No new SQL or table; no body series; no goal overlay (PF-026 is separate); no trainer sharing.
- Areas touched: New file under `src/app` (next to `JournalToday.tsx` pattern in `src/app/routes`);
  `src/app/routes.ts`, `features.ts`; `src/platform/i18n`; tests under `tests/find-it/app`.
- Acceptance criteria: (1) A signed-in client reaches the screen by role and Romanian text at phone and desktop
  width. (2) Series come from existing day totals and sets under row-level security; the device does not recompute
  totals. (3) A week and a month range work. (4) The screen is absent from the bundle until enabled (T-201).
- Tests: Find-it: T-194, T-195, T-196, T-191; performance T-199, T-201. New tests needed: find-it for range switch
  and empty state.
- Dependencies: PT-415; PA-001 (a cross-domain composition stays in the app layer), PA-020 (any trainer
  view); WP-045 pattern.
- Serves: `PF-051`; As a client, I want a screen of my food and workout history over a week or month, so that I
  can judge my progress.
- Effort: 12 (1 screen, 1 route, 1 text key group, 2 test kinds, 1 unknown)

Task effort sum: 20 (entry effort in S23: 20; sum capped at 100 for the feature score, true sum shown)

#### PF-052 Weekly summary and recall

Status: Not built; register row F-025 (weekly check-in summary) is not selected. The client summary needs two
  single-domain views composed in the app layer; the trainer-facing version is a separate, optional task.

##### PT-417 Add the weekly food totals view
- In: A migration adds the view `food_week_totals` in the food domain, read under row-level security for the
  owner, no new table, one subtotal per energy unit.
- Out: No cross-domain view; no trainer read; no stored aggregate.
- Areas touched: New migration under `supabase/migrations`; new SQL test file under `supabase/tests`.
- Acceptance criteria: (1) The view returns only the owner's rows (QG-13). (2) Totals follow journal dates
  (BR-010). (3) Units are not converted (BR-003). (4) The query uses the owner index (T-199).
- Tests: SQL: SQL T-010, T-013, T-017, T-018, T-020 (QG-13), migration T-203, T-204, T-199. New tests needed: SQL
  for the view.
- Dependencies: PA-005, PA-017, PA-020; PF-002 (PM-01, day totals); stop conditions 7.2 item 1, item 7.
- Serves: `PF-052`; As a client, I want a weekly total of what I ate, so that I can look back on my week.
- Effort: 12 (1 view, 1 SQL test kind, 2 unknowns)

##### PT-418 Add the weekly strength summary view
- In: A migration adds the view `strength_week_summary` in the strength domain, read under row-level security for
  the owner.
- Out: No food data; no cross-domain view; no trainer read.
- Areas touched: New migration under `supabase/migrations`; new SQL test file under `supabase/tests`.
- Acceptance criteria: (1) Only the owner's confirmed sessions count. (2) Excluded sets stay excluded as in the
  comparison rule (BR-016). (3) The query uses the owner index (T-199).
- Tests: SQL: SQL T-010, T-013, T-017, T-018, T-020 (QG-13), migration T-203, T-204, T-199. New tests needed: SQL
  for the view.
- Dependencies: PA-005, PA-018; PF-034 (PM-01); stop conditions 7.2 item 1, item 7.
- Serves: `PF-052`; As a client, I want a summary of my week's training, so that I can see what I did.
- Effort: 12 (1 view, 1 SQL test kind, 2 unknowns)

##### PT-419 Compose the weekly summary screen in the app layer
- In: Adds a screen in `src/app` that reads `food_week_totals` and `strength_week_summary` through the domain
  indexes and shows the week with keys `weekly.*`.
- Out: No picture export (see PT-421); no recall sheet; no trainer view.
- Areas touched: New file under `src/app`; `src/app/routes.ts`, `features.ts`; `src/platform/i18n`; tests under
  `tests/find-it/app`.
- Acceptance criteria: (1) The screen composes two domain indexes without one domain importing the other. (2) Text
  through `t()` and `ro-RO` (QG-07). (3) Reachable by role at phone and desktop width (QG-17). (4) A week with no
  data shows an empty state.
- Tests: Find-it: T-194, T-195, T-191, T-216. New tests needed: find-it for the summary and empty week.
- Dependencies: PT-417, PT-418; owner item: summary content and scope.
- Serves: `PF-052`; As a client, I want one screen that sums up my week of food and training, so that I can look
  back on my habits.
- Effort: 14 (1 screen, 1 route, 1 text key group, 2 test kinds, 2 unknowns)

##### PT-420 Add the once-a-week recall sheet
- In: Adds a recall sheet shown once a week when the app opens, with a dismiss action, using the summary data.
- Out: No push or email reminder (PA-009 is separate); no unprompted notification.
- Areas touched: New file under `src/app`; `src/platform/i18n`; the dismissal state follows the owner decision on
  the device store (PA-015); tests under `tests/find-it/app`.
- Acceptance criteria: (1) The sheet appears at most once per week and can be dismissed. (2) It has a keyboard and
  screen-reader path (T-191). (3) The dismissal state needs no new device store field unless PA-015 allows it. (4)
  Text through `t()`.
- Tests: Find-it: T-191, T-194, T-196. New tests needed: find-it for first display and dismissal.
- Dependencies: PT-419; PA-015; owner item: summary content.
- Serves: `PF-052`; As a client, I want a short weekly look-back when I open the app, so that I notice my habits.
- Effort: 8 (1 screen, 1 text key group, 1 device-store question, 1 test kind, 1 unknown)

##### PT-421 Add saving the summary as a picture
- In: Draws the summary on a canvas and offers it through the Web Share API with a plain download as fallback. The
  picture stays on the device.
- Out: No upload to the server; no posting to others (Stories rules of PF-077); no new dependency.
- Areas touched: New file under `src/app` next to the summary screen; `src/platform/i18n`; tests under
  `tests/find-it/app`.
- Acceptance criteria: (1) Share works where `navigator.share` with files is available and the download works
  elsewhere [VERIFY on target phones]. (2) No outside origin is contacted (EN-5, QG-08). (3) The image contains
  only the owner's data. (4) The picture text is Romanian.
- Tests: Find-it with the share function stubbed: new tests needed; T-181 for logs.
- Dependencies: PT-419; PA-006 (device-only images); owner item: summary content.
- Serves: `PF-052`; As a client, I want to save my weekly summary as a picture, so that I can keep or send it.
- Effort: 9 (1 function, 1 platform API, 1 test kind, 2 unknowns)

##### PT-422 Add the trainer-facing weekly check-in table and consent-gated read
- In: Adds `coaching_weekly_checkins` (relationship_id, week_start, body, revision) and a read that passes the
  consent predicate, with totals recomputed under the current sharing scope or suppressed.
- Out: No cached aggregate; no client-side display of the trainer view; not built unless the owner selects F-025.
- Areas touched: New migration under `supabase/migrations`; new SQL test file under `supabase/tests`;
  `src/domains/coaching/data`.
- Acceptance criteria: (1) A trainer without a grant gets no body (T-010, T-013). (2) Revocation is effective on
  the next read (T-094). (3) No count, total or average is shown to a trainer unless computed at request time from
  rows that pass the predicate (BR-025, T-015). (4) The trainer cannot write the client's records (BR-046, T-014).
- Tests: SQL: SQL T-010, T-013, T-017, T-018, T-020 (QG-13), migration T-203, T-204, T-014, T-015, T-094. New
  tests needed: SQL for the read and revocation.
- Dependencies: PA-005, PA-018, PA-020; owner items: F-025 selection and summary content; stop conditions 7.2 item
  1 (authorization), item 7.
- Serves: `PF-052`; As a trainer, I want to see a client's weekly check-in only while the client shares it, so
  that I can coach from it.
- Effort: 16 (1 table, 1 policy set, 1 read, 1 SQL test kind, 3 unknowns)

Task effort sum: 71 (entry effort in S23: 63; sum capped at 100 for the feature score, true sum shown)

#### PF-093 Home-screen widget

Status: Not built; no register row. Platform support is unverified, so the first task is a check.

##### PT-423 Verify widget support on the target phones and record the result
- In: Confirms in a primary source whether an installed web app can show a home-screen widget on the target phones
  and records the result in the plan and the gaps ledger.
- Out: No code; no change to the service worker.
- Areas touched: A docs note under `docs/research`; a gaps ledger row in `docs/gaps.md` only with evidence.
- Acceptance criteria: (1) The platform claim cites a primary source read in the session or is marked unverified.
  (2) The result names the phones tested. (3) No fact is invented (CLAUDE.md Facts).
- Tests: No tests; evidence is the recorded source.
- Dependencies: Owner item: which phones are targeted (no OPEN id found); stop condition 7.2 item 4 if unknown.
- Serves: `PF-093`; As a client, I want a home-screen widget for quick access, so that I open today's journal
  faster.
- Effort: 5 (1 research check, 1 unknown)

##### PT-424 Add a widget template and cached summary to the service worker
- In: Adds a widget template and data file under the PWA folder and a cached summary of today's journal in the
  service worker, if task PT-423 shows support.
- Out: No push, no new origin, no offline reads of journal data beyond the one summary.
- Areas touched: `src/app/pwa/sw.js`, new template and data files under `src/app/pwa`,
  `src/platform/device-store/index.ts` if the summary is stored there; tests under `tests/platform`.
- Acceptance criteria: (1) The cached summary is removed on sign-out. (2) A different account never sees it (T-081
  pattern). (3) The content security policy keeps one network door (EN-5). (4) The summary contains no more than
  today's totals (QG-05).
- Tests: Persistence T-082, T-244; security T-181. New tests needed: persistence for the cache and sign-out purge.
- Dependencies: PT-423; PA-015 (device store beyond ADR-010); PF-094 and WP-029 (service worker); stop conditions
  7.2 item 1, item 7.
- Serves: `PF-093`; As a client, I want today's totals on my home screen, so that I need not open the app to see
  them.
- Effort: 15 (2 device-store changes, 1 service worker change, 1 test kind, 2 unknowns)

##### PT-425 Add widget text keys and tests
- In: Adds the `widget.today.*` Romanian keys and the tests for the template and the purge.
- Out: No design beyond the existing tokens.
- Areas touched: `src/platform/i18n`; new tests under `tests/platform` and `tests/find-it/app`.
- Acceptance criteria: (1) All widget text uses typed keys (QG-07, T-216). (2) The template meets contrast in
  light and dark (T-197). (3) The feature is absent from the build until enabled (T-201).
- Tests: Unit T-216; theme T-197; performance T-201. New tests needed: template test.
- Dependencies: PT-424.
- Serves: `PF-093`; As a client, I want the widget text in Romanian, so that it reads like the rest of the app.
- Effort: 8 (1 text key group, 2 test kinds)

Task effort sum: 28 (entry effort in S23: 30; sum capped at 100 for the feature score, true sum shown)

#### PF-095 Personalisation (colours, customisable meals)

Status: Not built; no register row. Per-day goals are a separate item and are out of all four tasks.

##### PT-426 Add an accent colour choice in the UI kit and the account screen
- In: Adds token overrides in the UI kit for a chosen accent and a settings section under the account screen with
  the keys `account.theme.*`, keeping contrast within the gates.
- Out: No server data; no storage in the device store (PT-427 decides that); no per-day goals.
- Areas touched: `src/ui-kit` tokens; `src/domains/identity/ui/AccountScreen.tsx` and a new file next to it;
  `src/platform/i18n/ro.ts`; tests under `tests/find-it/identity`.
- Acceptance criteria: (1) Every offered accent keeps text contrast at 4.5:1 (T-197). (2) Both themes render with
  no hard-coded colour (T-198). (3) Pointer targets keep the minimum size (T-196). (4) Text through `t()`.
- Tests: Theme and accessibility: T-197, T-198, T-196, T-191, T-216. New tests needed: find-it for the choice.
- Dependencies: PA-015 for where the choice is kept; ADR-015 (personal choices only inside features) [VERIFY fit];
  owner selection.
- Serves: `PF-095`; As a client, I want to pick the app's colours, so that it feels like mine.
- Effort: 13 (1 screen section, 1 text key group, 2 test kinds, 1 unknown)

##### PT-427 Store the colour choice in the device store
- In: Adds a settings record to the device store (currently version 1) holding the accent choice, with an upgrade
  path.
- Out: No server copy; no other settings.
- Areas touched: `src/platform/device-store/index.ts`; tests under `tests/platform`.
- Acceptance criteria: (1) The upgrade opens an existing draft record unchanged (T-080). (2) The choice survives
  reload (T-082). (3) A different account does not inherit it [VERIFY whether it is per device or per account].
  (4) No choice value in logs.
- Tests: Persistence T-082, T-080, T-081; security T-181. New tests needed: unit for the upgrade.
- Dependencies: PT-426; PA-015; stop condition 7.2 item 1 (device store schema).
- Serves: `PF-095`; As a client, I want my colour choice remembered, so that I need not set it again.
- Effort: 9 (1 device-store change, 1 test kind, 2 unknowns)

##### PT-428 Add the meal labels table and save command
- In: A migration adds `food_meal_labels` (client_id, position, label, revision) and the command
  `food_save_meal_labels` with operation id.
- Out: No meal groups or saved meals (PF-005); no UI.
- Areas touched: New migration under `supabase/migrations`; new SQL test file under `supabase/tests`.
- Acceptance criteria: (1) Only the owner writes through the function (T-018). (2) A stale revision returns the
  typed stale value. (3) A label longer than the owner's bound is refused with a typed value. (4) Replay stores
  one row set.
- Tests: SQL: SQL T-010, T-013, T-017, T-018, T-020 (QG-13), migration T-203, T-204. New tests needed: SQL for the
  command.
- Dependencies: PA-005, PA-016 or PA-017, PA-004 (meal slot owner); stop conditions 7.2 item 1, item 7.
- Serves: `PF-095`; As a client, I want to name my own meals, so that my journal follows how I eat.
- Effort: 11 (1 table, 1 function, 1 SQL test kind, 1 unknown)

##### PT-429 Add the meal rename screen and Romanian keys
- In: Adds a rename section for meals with the keys `food.meals.rename` and shows the labels on the day view.
- Out: No new meal logic; no reassignment (PF-012).
- Areas touched: `src/domains/food/ui/FoodDayScreen.tsx`, a new file next to it; `src/platform/i18n/ro-food.ts`;
  tests under `tests/find-it/food`.
- Acceptance criteria: (1) A renamed meal shows its label on the day view. (2) Saving once stores once. (3) Text
  through `t()`. (4) Reachable at phone and desktop width.
- Tests: Find-it: T-194, T-195, T-191, T-216. New tests needed: find-it for rename.
- Dependencies: PT-428; PA-004 (meal slot owner).
- Serves: `PF-095`; As a client, I want to rename my meals in the journal, so that they match my routine.
- Effort: 10 (1 screen, 1 text key group, 2 test kinds)

Task effort sum: 43 (entry effort in S23: 39; sum capped at 100 for the feature score, true sum shown)

#### PF-115 Mark a food journal day as reviewed

Status: Not built; register row F-039 is conditional and not selected.

##### PT-430 Add the day review table, command and consent-gated read
- In: A migration adds `food_day_reviews` (client_id, journal_date, reviewed_at, revision_seen), the command
  `food_set_day_reviewed` and a read through `private.can_read` for the nutrition category. A day counts as
  reviewed only while its entries' revision equals `revision_seen`.
- Out: No trigger; no cached aggregate; no UI.
- Areas touched: New migration under `supabase/migrations`; new SQL test file under `supabase/tests`.
- Acceptance criteria: (1) A correction after review makes the mark disappear at read time. (2) A trainer without
  the nutrition grant gets nothing (T-010, T-013). (3) Revocation takes effect on the next read (T-094). (4) The
  trainer cannot set the mark (BR-046, T-014).
- Tests: SQL: SQL T-010, T-013, T-017, T-018, T-020 (QG-13), migration T-203, T-204, T-014, T-094. New tests
  needed: SQL for the revision rule.
- Dependencies: PA-005, PA-017; PF-002, PF-076, PF-108 (PM-01); owner item OPEN-303; stop conditions 7.2 item 1,
  item 7.
- Serves: `PF-115`; As a trainer, I want to see whether a client marked a food day as reviewed, so that I can tell
  a complete day from a partial one.
- Effort: 14 (1 table, 2 functions, 1 SQL test kind, 1 unknown)

##### PT-431 Add the day review model and data adapter
- In: Adds `data/day-review.ts` and a model function that compares the stored revision with the current one.
- Out: No new entry data.
- Areas touched: New file `src/domains/food/data/day-review.ts`; `src/domains/food/model`, `data/trainer.ts`;
  tests under `tests/domains/food`.
- Acceptance criteria: (1) Reviewed state is derived from the revision comparison only. (2) Typed results for
  failures. (3) The adapter exposes the mark to the trainer path only through the authorized read.
- Tests: Unit: new tests needed.
- Dependencies: PT-430; OPEN-303.
- Serves: `PF-115`; As a client, I want my review mark to reflect whether the day changed, so that it stays
  truthful.
- Effort: 7 (1 adapter file, 1 model function, 1 test kind, 1 unknown)

##### PT-432 Add the review toggle, trainer display and Romanian keys
- In: Adds `ui/DayReviewToggle.tsx` for the client and a mark on the trainer's client food day view, with keys
  `food.dayReview.*`.
- Out: No count or total for the trainer (BR-025).
- Areas touched: New file `src/domains/food/ui/DayReviewToggle.tsx`; `ClientFoodDayScreen.tsx`,
  `FoodDayScreen.tsx`; `src/platform/i18n/ro-food.ts`; tests under `tests/find-it/food`.
- Acceptance criteria: (1) The client marks and unmarks a day. (2) The trainer sees the mark only under the
  nutrition grant. (3) A corrected day shows no mark. (4) Text through `t()`; findable by role (QG-17).
- Tests: Find-it: T-194, T-191, T-195, T-216; security T-099. New tests needed: find-it for toggle and trainer
  view.
- Dependencies: PT-430, PT-431; owner selection.
- Serves: `PF-115`; As a client, I want to mark a food day as reviewed, so that my trainer knows the day is
  complete.
- Effort: 13 (1 screen, 1 trainer view, 1 text key group, 2 test kinds)

Task effort sum: 34 (entry effort in S23: 34; sum capped at 100 for the feature score, true sum shown)

#### PF-116 Superset grouping

Status: Not built; register row F-046 is conditional and not selected.

##### PT-433 Add the superset group column to sets
- In: A forward-only migration adds a nullable `group_id` to the sets of a session; the set save command carries
  it; the per-set performed order is kept as it is.
- Out: No change to set values; no UI; no draft change.
- Areas touched: New migration under `supabase/migrations`; the set save SQL function in that migration; new SQL
  test file under `supabase/tests` next to `strength_revise.sql`.
- Acceptance criteria: (1) Existing sets stay valid (QG-10). (2) Grouping does not change set values or order. (3)
  Only the owner writes (T-018, BR-046). (4) A group id of another session is refused with a typed value.
- Tests: SQL: SQL T-010, T-013, T-017, T-018, T-020 (QG-13), migration T-203, T-204. New tests needed: SQL for the
  column and command.
- Dependencies: PA-005, PA-018; PF-034 (PM-01); stop conditions 7.2 item 1, item 7.
- Serves: `PF-116`; As a client, I want to group exercises I do alternately, so that my log keeps the order I
  performed them in.
- Effort: 9 (1 migration, 1 function change, 1 SQL test kind)

##### PT-434 Add the superset model and carry the group through the draft
- In: Adds `model/superset.ts` and the `group_id` field to the workout draft record and the data adapter, so a
  draft keeps the grouping until the session is finished.
- Out: No other draft field; no cross-device draft recovery (ADR-010).
- Areas touched: New file `src/domains/strength/model/superset.ts`; `model/draft.ts`, `model/types.ts`,
  `data/index.ts`; `src/platform/device-store/index.ts`; tests under `tests/domains/strength`.
- Acceptance criteria: (1) A draft saved with a group reopens with it (T-075). (2) An older draft without the
  field still restores (T-080). (3) Prefill ignores the group (T-066, T-074). (4) The finish command sends the
  group once with its operation id (T-021).
- Tests: Persistence: T-075, T-078, T-080, T-082; unit T-066, T-074. New tests needed: unit for the draft field.
- Dependencies: PT-433; PA-015 (the draft record changes, device store schema); PF-100 (PM-01); stop condition 7.2
  item 1.
- Serves: `PF-116`; As a client, I want a grouped pair of lifts to survive an interrupted session, so that my log
  keeps the order I performed them in.
- Effort: 8 (1 domain file, 1 device-store change, 2 test kinds)

##### PT-435 Add the grouping controls and grouped history with Romanian keys
- In: Adds controls in the active workout screen to group exercises and shows grouped sets together in the session
  view, with the keys `strength.superset.*`.
- Out: No change to set values or the performed order; no trainer-specific view.
- Areas touched: `src/domains/strength/ui/ActiveWorkoutScreen.tsx`, `SessionScreen.tsx`;
  `src/platform/i18n/ro-strength.ts`; tests under `tests/find-it/strength`.
- Acceptance criteria: (1) The person groups and ungroups exercises. (2) Grouped sets show together and keep their
  performed order. (3) Controls are reachable by role at phone width (QG-17, T-195, T-196). (4) Text through
  `t()`. (5) Absent from the bundle until enabled (T-201).
- Tests: Find-it: T-194, T-191, T-195, T-196, T-216; performance T-201. New tests needed: find-it for grouping.
- Dependencies: PT-433, PT-434; owner selection of F-046 (7.2 item 7).
- Serves: `PF-116`; As a client, I want to see my alternating exercises grouped in my history, so that I can read
  my session as I did it.
- Effort: 9 (1 screen change, 1 text key group, 2 test kinds)

Task effort sum: 26 (entry effort in S23: 25; sum capped at 100 for the feature score, true sum shown)

#### PF-117 Mark a set as warm-up

Status: Not built; register row F-049 is conditional and not selected. The totals rule is an owner fact and must
  become an OPEN item; no default is coded.

##### PT-436 Add the warm-up flag to sets and the save command
- In: A forward-only migration adds `is_warmup boolean not null default false` to the sets table and the set save
  command carries it.
- Out: No change to totals; no UI; no draft change.
- Areas touched: New migration under `supabase/migrations`; the set save SQL function in that migration; new SQL
  test file under `supabase/tests`.
- Acceptance criteria: (1) Existing sets read as not warm-up (QG-10). (2) Set validation is unchanged (T-035). (3)
  Only the owner writes (T-018). (4) The previous client still works (T-204).
- Tests: SQL: SQL T-010, T-013, T-017, T-018, T-020 (QG-13), migration T-203, T-204, T-035. New tests needed: SQL
  for the flag.
- Dependencies: PA-005, PA-015, PA-018; PF-034 (PM-01); stop conditions 7.2 item 1, item 7.
- Serves: `PF-117`; As a client, I want to label a set as a warm-up, so that it is stored apart from my working
  sets.
- Effort: 8 (1 migration, 1 function change, 1 SQL test kind, 1 unknown)

##### PT-437 Add the warm-up parameter to volume figures and the draft
- In: Adds a parameter to the volume figures in `model` for including warm-ups and stores the flag in the draft
  record.
- Out: No default is chosen until the owner records the totals rule as an OPEN item.
- Areas touched: `src/domains/strength/model/load.ts`, `model/set.ts`, `model/draft.ts`, `model/prefill.ts`;
  `data/index.ts`; `src/platform/device-store/index.ts`; tests under `tests/domains/strength`.
- Acceptance criteria: (1) Volume with and without warm-ups differs only by the flagged sets. (2) Prefill and
  comparison skip or include warm-ups as the owner's rule says (T-066, T-240). (3) An older draft restores
  (T-080). (4) Typed results.
- Tests: Unit T-066, T-240, T-073; persistence T-080, T-082. New tests needed: unit for the parameter.
- Dependencies: PT-436; owner item: totals rule (no OPEN id found); PA-015; stop conditions 7.2 item 1, item 4.
- Serves: `PF-117`; As a client, I want warm-ups left out of my comparisons, so that sessions compare fairly.
- Effort: 8 (1 domain change, 1 device-store change, 1 test kind, 2 unknowns)

##### PT-438 Add the warm-up toggle and Romanian keys
- In: Adds a warm-up toggle on the set row of the active workout screen and a marker in history, with keys
  `strength.warmup.*`.
- Out: No change to totals shown to a trainer.
- Areas touched: `src/domains/strength/ui/ActiveWorkoutScreen.tsx`, `SessionScreen.tsx`;
  `src/platform/i18n/ro-strength.ts`; tests under `tests/find-it/strength`.
- Acceptance criteria: (1) The toggle marks and unmarks a set. (2) The marker shows in history. (3) Text through
  `t()`; findable by role (QG-17). (4) Absent from the bundle until enabled (T-201).
- Tests: Find-it: T-194, T-191, T-195, T-196, T-216; performance T-201. New tests needed: find-it for the toggle.
- Dependencies: PT-436, PT-437; owner selection of F-049.
- Serves: `PF-117`; As a client, I want a warm-up toggle on each set, so that preparatory sets do not distort my
  comparisons.
- Effort: 9 (1 screen change, 1 text key group, 2 test kinds)

Task effort sum: 25 (entry effort in S23: 25; sum capped at 100 for the feature score, true sum shown)

#### PF-118 Record perceived effort on a set

Status: Not built; register row F-050 is conditional and not selected. The scale is an owner fact and is not
  defaulted.

##### PT-439 Add the effort column to sets and widen the set input
- In: A forward-only migration adds a nullable `effort` smallint with a check constraint that matches the owner's
  scale, and the set save command and the SetInput contract carry it. A set with no rating stays null.
- Out: No automatic change of load; no UI; no scale invented.
- Areas touched: New migration under `supabase/migrations`; set save SQL function; new SQL test file under
  `supabase/tests`.
- Acceptance criteria: (1) A missing rating is stored as null, not zero. (2) An out-of-range value is a typed
  invalid value, not clamped (QG-15, T-035 pattern). (3) The previous client still works (T-204). (4) Only the
  owner writes (T-018).
- Tests: SQL: SQL T-010, T-013, T-017, T-018, T-020 (QG-13), migration T-203, T-204, T-035. New tests needed: SQL
  for the constraint.
- Dependencies: PA-005, PA-018; PF-034 (PM-01); owner item: the effort scale (no OPEN id found); stop conditions
  7.2 item 1, item 4.
- Serves: `PF-118`; As a client, I want to note how hard a set felt, so that my log records more than load and
  reps.
- Effort: 8 (1 migration, 1 contract change, 1 SQL test kind, 2 unknowns)

##### PT-440 Add the effort model, draft field and trainer read
- In: Adds the effort value to the strength model and draft record and lets the trainer's session view read it
  under the workout grant.
- Out: No new authorization path; no trainer write (BR-046).
- Areas touched: `src/domains/strength/model/set.ts`, `model/draft.ts`, `model/types.ts`; `data/trainer.ts`;
  `src/platform/device-store/index.ts`; tests under `tests/domains/strength`.
- Acceptance criteria: (1) The trainer sees the value only under the workout grant (T-010, T-013). (2) The value
  is validated in the model and on the server with the same vectors (T-035). (3) An older draft restores (T-080).
  (4) The trainer cannot edit it (T-014).
- Tests: Unit T-035; SQL T-010, T-014; persistence T-080. New tests needed: unit for the value.
- Dependencies: PT-439; PA-015; PF-076 (PM-01, trainer session view); stop condition 7.2 item 1.
- Serves: `PF-118`; As a trainer, I want to see a client's perceived effort on a set, so that I can read the
  session beyond load and reps.
- Effort: 7 (1 domain change, 1 trainer read, 1 device-store change, 2 test kinds)

##### PT-441 Add the effort control and Romanian keys
- In: Adds a per-set effort control to the active workout screen and a display in history, with keys
  `strength.effort.*`.
- Out: No suggestion of load; no scale beyond the owner's.
- Areas touched: `src/domains/strength/ui/ActiveWorkoutScreen.tsx`, `SessionScreen.tsx`;
  `src/platform/i18n/ro-strength.ts`; tests under `tests/find-it/strength`.
- Acceptance criteria: (1) A set can be rated or left unrated. (2) An unrated set shows as unrated, not zero. (3)
  Invalid input shows a typed message. (4) Text through `t()`.
- Tests: Find-it: T-194, T-191, T-196, T-216. New tests needed: find-it for rating.
- Dependencies: PT-439, PT-440; owner selection of F-050.
- Serves: `PF-118`; As a client, I want to rate a set after doing it, so that I can look back at how it felt.
- Effort: 8 (1 screen change, 1 text key group, 2 test kinds)

Task effort sum: 23 (entry effort in S23: 22; sum capped at 100 for the feature score, true sum shown)

#### PF-121 Reassign exercise history

Status: Not built; register row F-054 is conditional and not selected.

##### PT-442 Add the reassign function with a preview of sessions that carry notes
- In: A migration adds `strength_reassign_sets(p_set_ids, p_exercise_id, p_operation_id)` that updates only the
  exercise reference, writes a revision and returns the sessions with trainer notes for a confirmation.
- Out: No new table; no change to dates, quantities or units; no decision on notes that name the old exercise
  (OPEN-307).
- Areas touched: New migration under `supabase/migrations`; new SQL test file under `supabase/tests` next to
  `strength_revise.sql`.
- Acceptance criteria: (1) Dates, quantities and units are unchanged after a reassign. (2) The function returns
  the sessions with notes for confirmation without exposing note text. (3) Only the owner may call it
  (T-018, BR-046). (4) Replay with one operation id changes once. (5) A strength-to-coaching read, if needed,
  follows an allowed edge (T-017).
- Tests: SQL: SQL T-010, T-013, T-017, T-018, T-020 (QG-13), migration T-203, T-204, T-071. New tests needed: SQL
  for reassign and the note flag.
- Dependencies: PA-001 (strength reading coaching notes crosses an edge), PA-005; PF-034 (PM-01); owner
  item OPEN-307; stop conditions 7.2 item 1, item 7.
- Serves: `PF-121`; As a client, I want to move sets saved under the wrong exercise to the right one, so that my
  history is correct.
- Effort: 10 (1 function, 1 SQL test kind, 2 unknowns)

##### PT-443 Add the reassign screen with preview and Romanian keys
- In: Adds `ui/ReassignScreen.tsx` to pick sets, choose the target exercise, preview the correction with sessions
  flagged for notes, and confirm, with keys `strength.reassign.*`.
- Out: No bulk automation; no edit of notes.
- Areas touched: New file `src/domains/strength/ui/ReassignScreen.tsx`; `src/app/routes-strength.ts`,
  `screens-strength.tsx`, `features.ts`; `src/platform/i18n/ro-strength.ts`; tests under `tests/find-it/strength`.
- Acceptance criteria: (1) The preview shows the change before anything is stored. (2) Flagged sessions are named
  before confirm. (3) The result keeps dates, quantities and units. (4) Text through `t()`; reachable by role at
  phone and desktop width. (5) Absent from the bundle until enabled (T-201).
- Tests: Find-it: T-194, T-191, T-195, T-196, T-216; performance T-201. New tests needed: find-it for preview and
  confirm.
- Dependencies: PT-442; owner selection of F-054; OPEN-307.
- Serves: `PF-121`; As a client, I want to preview and confirm the move of sets to another exercise, so that I do
  not lose dates or quantities.
- Effort: 12 (1 screen, 1 route, 1 text key group, 2 test kinds, 1 unknown)

Task effort sum: 22 (entry effort in S23: 22; sum capped at 100 for the feature score, true sum shown)

#### PF-125 Finish a workout without connectivity

Status: Not built; register row F-059 is conditional and not selected. It reverses an accepted decision (ADR-010)
  and needs an owner answer first.

##### PT-444 Queue the finish command in the pending store with a visible state
- In: Lets the finish command wait in the pending queue on the device with a state, and resend it on reconnection
  with the same operation id. The server finish function stays idempotent.
- Out: No other offline writes; no cross-device draft recovery; no change to the server function.
- Areas touched: `src/platform/commands/index.ts`, `src/platform/device-store/index.ts`;
  `src/domains/strength/data/index.ts`; tests under `tests/platform`.
- Acceptance criteria: (1) A finish with no connection is stored and resent once on return (T-244, T-021). (2) A
  reload keeps it queued (T-244). (3) A different account on the device does not send it (T-081). (4) A trainer
  reads the session only after sync and under the current grant (T-010, QG-13).
- Tests: Persistence T-244, T-082, T-081; integration T-021; SQL T-010. New tests needed: persistence for the
  queued finish.
- Dependencies: PA-015 (reverses ADR-010 offline finishing); PF-100 and PF-109 (PM-01); owner item OPEN-309; stop
  conditions 7.2 item 1 (device store and a reversal of an accepted ADR), item 3, item 7.
- Serves: `PF-125`; As a client, I want to finish a workout with no signal, so that I can leave the gym and have
  it saved later.
- Effort: 10 (2 device-store or offline changes, 1 test kind, 1 unknown)

##### PT-445 Show the pending and confirmed finish state with Romanian keys
- In: Shows a pending state after an offline finish and the confirmation when the server has acknowledged it, with
  keys `strength.finish.pending.*`.
- Out: No change to the refusal text for other offline writes.
- Areas touched: `src/domains/strength/ui/ActiveWorkoutScreen.tsx`, `WorkoutsScreen.tsx`;
  `src/platform/i18n/ro-strength.ts`; tests under `tests/find-it/strength`.
- Acceptance criteria: (1) The screen says the workout is not yet confirmed (D-317 states the current rule). (2)
  After the server acknowledges, the state changes to confirmed. (3) Text through `t()`; announced to screen
  readers (T-191). (4) Absent from the bundle until enabled (T-201).
- Tests: Find-it: T-194, T-191, T-196, T-216; performance T-201. New tests needed: find-it for pending and
  confirmed.
- Dependencies: PT-444; owner item OPEN-309.
- Serves: `PF-125`; As a client, I want to see when the server has confirmed my workout, so that I know it is
  safe.
- Effort: 9 (1 screen change, 1 text key group, 2 test kinds, 1 unknown)

Task effort sum: 19 (entry effort in S23: 19; sum capped at 100 for the feature score, true sum shown)

### Summary

| PF entry | Number of tasks | Task effort sum | S23 effort |
| --- | --- | --- | --- |
| PF-012 | 3 | 31 | 34 |
| PF-026 | 3 | 38 | 42 |
| PF-032 | 3 | 29 | 30 |
| PF-033 | 3 | 36 | 39 |
| PF-039 | 3 | 35 | 42 |
| PF-051 | 2 | 20 | 20 |
| PF-052 | 6 | 71 | 63 |
| PF-093 | 3 | 28 | 30 |
| PF-095 | 4 | 43 | 39 |
| PF-115 | 3 | 34 | 34 |
| PF-116 | 3 | 26 | 25 |
| PF-117 | 3 | 25 | 25 |
| PF-118 | 3 | 23 | 22 |
| PF-121 | 2 | 22 | 22 |
| PF-125 | 2 | 19 | 19 |
| Total | 46 | 480 | 486 |


### Coverage and checks

Script-checked by the script below, run on this file (output: "PF entries 15 tasks 46 range 400 445 effort 480", "OK").

- Every one of the 15 PF entries of PM-04 has at least one task (46 tasks in all, 2 to 6 per entry).
- PT ids are unique, sequential and inside PT-400 to PT-499 (used: PT-400 to PT-445).
- Every task has all eight fields non-empty: In, Out, Areas touched, Acceptance criteria, Tests, Dependencies, Serves,
  Effort; each Serves line is a story as client or trainer; each task has 3 to 6 numbered acceptance criteria.
- Every PT id named in a dependency exists in this file and is earlier than the task that names it.
- Cross-range PT references: none. Dependencies on earlier milestones are written as PF ids of PM-01 (PF-002, PF-034,
  PF-076, PF-100, PF-108, PF-109), because the PT ids of those tasks are in other part files.
- No task depends on a later milestone. Soft links to entries outside PM-04 (PF-027, PF-028, PF-077, PF-094, PF-123) are
  not task dependencies.
- The summary table and the "Task effort sum" lines agree with the task efforts (480 in total against 486 in S23).
- The file has no line over 120 columns and no checked-family id at the start of a list item, row or heading.

#### Verification script (`verify_pm04.py`)

```python
import re, sys
txt = open(sys.argv[1]).read()
body = txt.split("### Coverage and checks")[0]
checked = txt.split("#### Verification script")[0]
lines = body.split("\n")
PF = "PF-012 PF-026 PF-032 PF-033 PF-039 PF-051 PF-052 PF-093 PF-095 PF-115 PF-116 PF-117 PF-118 PF-121 PF-125".split()
S23 = dict(zip(PF, [34,42,30,39,42,20,63,30,39,34,25,25,22,22,19]))
errs = []
entries = {}; cur = None; tasks = {}
for i, l in enumerate(lines):
    m = re.match(r"#### (PF-\d+) ", l)
    if m: cur = m.group(1); entries[cur] = []; continue
    m = re.match(r"##### (PT-\d+) (.+)", l)
    if m:
        tid = m.group(1)
        if tid in tasks: errs.append("duplicate " + tid)
        tasks[tid] = dict(pf=cur, fields={}, line=i); entries[cur].append(tid); curt = tid; lastf = None; continue
    m = re.match(r"- (In|Out|Areas touched|Acceptance criteria|Tests|Dependencies|Serves|Effort): (.*)", l)
    if m and tasks: tasks[curt]['fields'][m.group(1)] = m.group(2); lastf = m.group(1); continue
    if l.startswith("  ") and tasks and lastf: tasks[curt]['fields'][lastf] += " " + l.strip()
    elif l.startswith("#") or not l.strip(): lastf = None
ids = sorted(int(t[3:]) for t in tasks)
if any(not 400 <= x <= 499 for x in ids): errs.append("id out of range")
if ids != list(range(ids[0], ids[0] + len(ids))): errs.append("ids not sequential")
FIELDS = ["In","Out","Areas touched","Acceptance criteria","Tests","Dependencies","Serves","Effort"]
effsum = {}
for t, d in tasks.items():
    for f in FIELDS:
        if not d['fields'].get(f, "").strip(): errs.append(f"{t} missing {f}")
    ef = re.match(r"(\d+) ", d['fields'].get("Effort", ""))
    if not ef or not 1 <= int(ef.group(1)) <= 100: errs.append(f"{t} bad effort")
    else: effsum[d['pf']] = effsum.get(d['pf'], 0) + int(ef.group(1))
    sv = d['fields'].get("Serves", "")
    if not re.match(rf"`{d['pf']}`; As a (client|trainer), I want .+, so that .+", sv): errs.append(f"{t} bad story")
    ac = len(re.findall(r"\(\d\)", d['fields'].get("Acceptance criteria", "")))
    if not 3 <= ac <= 6: errs.append(f"{t} AC count {ac}")
    for dep in re.findall(r"PT-\d+", d['fields'].get("Dependencies", "") + d['fields'].get("Tests","")):
        if dep not in tasks: errs.append(f"{t} dep {dep} not in file (cross-range)")
        elif int(dep[3:]) >= int(t[3:]): errs.append(f"{t} dep {dep} not earlier")
for pf in PF:
    if not entries.get(pf): errs.append(f"{pf} has no task")
for l_no, l in enumerate(checked.split("\n")):
    if len(l) > 120: errs.append(f"line {l_no+1} longer than 120")
    if re.search(r"\bPA-\d+\b", l) and re.search(r"ADR-0\d\d for PA", l): errs.append("PA as ADR")
    if re.match(r"\s*(- )?(F|ADR|QG|OD|OPEN|WP|T|BR|AC|UIAC|SCR|KA|G|D|RISK|TH|TV|CMP|LEG|GAP)-\d", l): errs.append(f"checked id at line start {l_no+1}")
    if "{{" in l: errs.append("placeholder")
# summary table
rows = dict((m.group(1), (int(m.group(2)), int(m.group(3)), int(m.group(4)))) for m in re.finditer(r"^\| (PF-\d+) \| (\d+) \| (\d+) \| (\d+) \|", body, re.M))
for pf in PF:
    exp = (len(entries[pf]), effsum.get(pf, 0), S23[pf])
    if rows.get(pf) != exp: errs.append(f"summary {pf} {rows.get(pf)} != {exp}")
    m = re.search(rf"#### {pf} .*?Task effort sum: (\d+) \(entry effort in S23: (\d+);", body, re.S)
    if not m or (int(m.group(1)), int(m.group(2))) != (effsum.get(pf,0), S23[pf]): errs.append(f"sum line {pf}")
print("PF entries", len(PF), "tasks", len(tasks), "range", min(ids), max(ids), "effort", sum(effsum.values()))
print("cross-range PT dependencies: 0" if not any("cross-range" in e for e in errs) else "cross-range found")
print("ERRORS" if errs else "OK"); [print(" ", e) for e in errs]
```
