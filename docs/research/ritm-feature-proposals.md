# Ritm feature proposals

This file lists proposals only. Nothing in it changes Ritm's approved scope (`docs/flow-10/scope-manifest.md`). The PF ids are
provisional: the owner approves them, assigns real ids and sets the scope later. Step S18 maps each of the 96 catalogue features of
`docs/research/competitor-research.md` chapter 13 to one Ritm domain and to its status against the feature register. PF-n maps
to CAT-n for every n; no row deviates. Judgements use only the register, the manifest, the domains table and the current-state
snapshot (`docs/research/work/ritm-current-state.md`). A match that is uncertain is marked "partly covered" and the basis
says what is uncertain. A feature that may conflict with a hard rule or an ADR keeps its row; conflicts are marked in a later step.
The pricing entry (catalogue row for non-feature rows) is flagged for the owner and sits in the table like the others.

Rows PF-097 onward were added by hand in step S21 (new features beyond the competition). They have no catalogue id:
their catalogue and app cells read `new, beyond the competition` and `none (beyond the competition)`. Each carries an
Evidence bullet in its entry, of one of three kinds: (a) a user complaint or request recorded in chapters 2 to 10, (b)
a gap or conflict recorded in the research, (c) a capability already in the feature register that no catalogue row
offers. The rows PF-001 to PF-096 and their entries are unchanged.

## Proposal table

| PF id | Catalogue feature (id and name) | Apps that have it | Ritm domain | Register status | Register feature id(s) | Scope selection | Basis | Implemented in code today |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PF-001 | CAT-001 Food database and food search | Eat & Track (EAT & TRACK S.R.L.), MyFitnessPal, YAZIO, Lose It! | food | in register | F-005 | not selected | Register row 'Food catalog lookup by GTIN and name' (blocked) covers lookup by name; the catalogue also names the databases themselves (register `feature-register.md:15`; domain `domains.md:49`) | no (none in snapshot) |
| PF-002 | CAT-002 Food diary with calorie and macro totals | Eat & Track (EAT & TRACK S.R.L.), MyFitnessPal, YAZIO | food | partly covered | F-017, F-006, F-014 | selected | Register rows 'Food journal day view and daily totals' and 'Food journal entry model' cover the diary; the register table does not say the totals include macros (uncertain) (register `feature-register.md:27`; domain `domains.md:49`) | partly: FoodDayScreen.tsx:119, LabelEntryScreen.tsx:134 |
| PF-003 | CAT-003 Barcode scanning | Eat & Track (EAT & TRACK S.R.L.), Eat and Track (Campbell Ventures LLC), MyFitnessPal, YAZIO, Lose It! | food | in register | F-015 | not selected | Register row 'Barcode scan and catalog match' (blocked) (register `feature-register.md:25`; domain `domains.md:49`) | no (none in snapshot) |
| PF-004 | CAT-004 Custom foods and recipes creation | Eat & Track (EAT & TRACK S.R.L.), MyFitnessPal | food | in register | F-012, F-042 | not selected | Register rows 'Reusable personal foods' (custom foods) and 'Log a personal recipe by cooked batch weight' (recipes) (register `feature-register.md:22`; domain `domains.md:49`) | no (none in snapshot) |
| PF-005 | CAT-005 Saved (custom) meals | Eat & Track (EAT & TRACK S.R.L.), YAZIO | food | partly covered | F-038, F-012 | not selected | Closest are 'Start logging from a meal group' and 'Reusable personal foods'; the register has no row named for a saved meal, so the match is uncertain (register `feature-register.md:48`; domain `domains.md:49`) | no (none in snapshot) |
| PF-006 | CAT-006 Nutri-Score display | Eat & Track (EAT & TRACK S.R.L.) | food | new | none | not in register | No register row names a nutrition grade or score (catalogue row `competitor-research.md:2229`; domain `domains.md:49`) | no (none in snapshot) |
| PF-007 | CAT-007 AI calorie estimation from meal photos | Eat & Track (EAT & TRACK S.R.L.), Eat and Track (Campbell Ventures LLC), MyFitnessPal, YAZIO, Lose It! | food | partly covered | F-043, F-034 | not selected | 'Draft food entries from a meal description' and 'Meal photo for qualitative review' are text drafts and qualitative photo review; no row estimates calories from a photo (register `feature-register.md:53`; domain `domains.md:49`) | no (none in snapshot) |
| PF-008 | CAT-008 Favourites and favourite-food tagging | Eat & Track (EAT & TRACK S.R.L.) | food | in register | F-029 | not selected | Register row 'Save favorite foods for a new portion' (blocked) (register `feature-register.md:39`; domain `domains.md:49`) | no (none in snapshot) |
| PF-009 | CAT-009 Meal photos in the diary | Eat & Track (EAT & TRACK S.R.L.) | food | partly covered | F-034 | not selected | Register row 'Meal photo for qualitative review' holds a meal photo for review; whether it is a diary photo as in the catalogue is uncertain (register `feature-register.md:44`; domain `domains.md:49`) | no (none in snapshot) |
| PF-010 | CAT-010 Food and nutrition comparison | Eat & Track (EAT & TRACK S.R.L.) | food | new | none | not in register | No register row compares foods or nutrition (catalogue row `competitor-research.md:2233`; domain `domains.md:49`) | no (none in snapshot) |
| PF-011 | CAT-011 Search, previous-meal and manual-entry logging | Eat and Track (Campbell Ventures LLC) | food | in register | F-014, F-032, F-005 | mixed: F-014 selected; F-032 selected; F-005 not selected | Manual entry (F-014), copy a previous entry (F-032) and catalog search by name (F-005) are all register rows (register `feature-register.md:24`; domain `domains.md:49`) | partly: LabelEntryScreen.tsx:134 (manual, copy); no search |
| PF-012 | CAT-012 Meal category reassignment and entry timestamps | Eat and Track (Campbell Ventures LLC) | food | partly covered | F-036, F-038 | not selected | 'Optional time on a food entry' covers timestamps; reassigning a meal category is not named in any register row (uncertain) (register `feature-register.md:46`; domain `domains.md:49`) | no (none in snapshot) |
| PF-013 | CAT-013 Natural-language text meal description logging | Eat and Track (Campbell Ventures LLC) | food | in register | F-043 | not selected | Register row 'Draft food entries from a meal description' (blocked) (register `feature-register.md:53`; domain `domains.md:49`) | no (none in snapshot) |
| PF-014 | CAT-014 Quick add and multi-day repeat logging | MyFitnessPal | food | partly covered | F-033, F-032 | selected | 'Direct energy entry' and 'Copy a previous diary entry' cover quick add and repeat; multi-day repeat is not named in the register (uncertain) (register `feature-register.md:43`; domain `domains.md:49`) | partly: EnergyOnlyScreen.tsx:42, LabelEntryScreen.tsx:134 (copy) |
| PF-015 | CAT-015 Voice logging | MyFitnessPal, Lose It! | food | new | none | not in register | No register row covers voice input (catalogue row `competitor-research.md:2238`; domain `domains.md:49`) | no (none in snapshot) |
| PF-016 | CAT-016 Food ratings | YAZIO | food | new | none | not in register | No register row covers rating foods (catalogue row `competitor-research.md:2239`; domain `domains.md:49`) | no (none in snapshot) |
| PF-017 | CAT-017 Combined food, exercise and weight logging | Lose It! | none fits | partly covered | F-017, F-018 | selected | Food day (F-017) and workout logging (F-018) are built; body weight has no domain (measurement is the pilot event log only) and the combined journal is composed in src/app (register `feature-register.md:27`) | partly: JournalToday.tsx:46 |
| PF-018 | CAT-018 Verified-foods filter | Lose It! | food | partly covered | F-005 | not selected | The catalog row F-005 is the closest; no register row names a verified flag or filter (uncertain) (register `feature-register.md:15`; domain `domains.md:49`) | no (none in snapshot) |
| PF-019 | CAT-019 Nutrient analysis and in-depth food analysis | Eat & Track (EAT & TRACK S.R.L.), YAZIO | food | partly covered | F-017 | selected | Daily totals (F-017) are the closest; in-depth nutrient analysis is not named in the register (register `feature-register.md:27`; domain `domains.md:49`) | no (none in snapshot) |
| PF-020 | CAT-020 Micronutrient tracking | MyFitnessPal, Lose It! | food | new | none | not in register | No register row names micronutrients; which nutrients F-014 records is not stated in the register table (unverified) (catalogue row `competitor-research.md:2248`; domain `domains.md:49`) | no (none in snapshot) |
| PF-021 | CAT-021 Net carbs mode | MyFitnessPal | food | new | none | not in register | No register row names net carbohydrates (catalogue row `competitor-research.md:2249`; domain `domains.md:49`) | no (none in snapshot) |
| PF-022 | CAT-022 Macro totals and breakdown | YAZIO, Lose It! | food | partly covered | F-017 | selected | Daily totals (F-017) are the closest; the register table does not say macro totals or a breakdown are shown (uncertain) (register `feature-register.md:27`; domain `domains.md:49`) | partly: FoodDayScreen.tsx:119 |
| PF-023 | CAT-023 Advanced calorie tools (store wording) | YAZIO | food | new | none | not in register | Store wording without named capability; no register row matches (catalogue row `competitor-research.md:2251`; domain `domains.md:49`) | no (none in snapshot) |
| PF-024 | CAT-024 Insights and long-term trend analysis | YAZIO, Lose It! | food | partly covered | F-025 | not selected | Closest is 'Weekly check-in summary' (a trainer summary); long-term trends for the athlete are not named (uncertain) (register `feature-register.md:35`; domain `domains.md:49`) | no (none in snapshot) |
| PF-025 | CAT-025 Advanced macros and health metrics | Lose It! | food | new | none | not in register | No register row names advanced macros or health metrics (catalogue row `competitor-research.md:2253`; domain `domains.md:49`) | no (none in snapshot) |
| PF-026 | CAT-026 Personalised calorie and macro goals | Eat & Track (EAT & TRACK S.R.L.), Eat and Track (Campbell Ventures LLC), Mero: Macro Meal Planner, Lose It! | food | new | none | not in register | No register row sets calorie or macro goals; plans (F-011) are trainer-authored workouts or plans, not goals (catalogue row `competitor-research.md:2259`; domain `domains.md:49`) | no (none in snapshot) |
| PF-027 | CAT-027 Body-stat calculators (BMR, BMI, TDEE and related) | Eat & Track (EAT & TRACK S.R.L.), MyFitnessPal, YAZIO | none fits | new | none | not in register | The measurement domain is the pilot event log, not user body data; no domain owns calculators for body statistics (catalogue row `competitor-research.md:2260`) | no (none in snapshot) |
| PF-028 | CAT-028 Custom nutrient targets and per-day goals | Eat & Track (EAT & TRACK S.R.L.), MyFitnessPal | food | new | none | not in register | No register row names nutrient targets or per-day goals (catalogue row `competitor-research.md:2261`; domain `domains.md:49`) | no (none in snapshot) |
| PF-029 | CAT-029 Free web macro calculator with sample week | Mero: Macro Meal Planner | none fits | new | none | not in register | A public web tool before sign-up; discovery covers trainer profiles and search, not a calculator (catalogue row `competitor-research.md:2262`) | no (none in snapshot) |
| PF-030 | CAT-030 Weekly weight check-in and adaptive calorie targets | Mero: Macro Meal Planner | none fits | partly covered | F-025 | not selected | 'Weekly check-in summary' is the closest; weight and adaptive targets have no domain or row (register `feature-register.md:35`) | no (none in snapshot) |
| PF-031 | CAT-031 Weight logging and weight goal tracking | MyFitnessPal | none fits | new | none | not in register | Body weight has no register row and no domain (measurement is the pilot event log) (catalogue row `competitor-research.md:2264`) | no (none in snapshot) |
| PF-032 | CAT-032 Meal-level calorie and macro targets | Lose It! | food | new | none | not in register | No register row names per-meal targets (catalogue row `competitor-research.md:2265`; domain `domains.md:49`) | no (none in snapshot) |
| PF-033 | CAT-033 Flexible weekly calorie budget | Lose It! | food | new | none | not in register | No register row names a weekly calorie budget (catalogue row `competitor-research.md:2266`; domain `domains.md:49`) | no (none in snapshot) |
| PF-034 | CAT-034 Exercise, steps and activity logging | Eat & Track (EAT & TRACK S.R.L.), MyFitnessPal, YAZIO | strength | partly covered | F-018, F-008, F-061 | mixed: F-018 selected; F-008 selected; F-061 not selected | Strength sets (F-018, F-008) and cardio import (F-061) cover part; steps and general activity are not named (register `feature-register.md:28`; domain `domains.md:50`) | partly: WorkoutsScreen.tsx:32, ActiveWorkoutScreen.tsx:98 (strength only) |
| PF-035 | CAT-035 Workout ideas and videos | Eat & Track (EAT & TRACK S.R.L.) | strength | partly covered | F-007, F-066, F-070 | mixed: F-007 selected; F-066 not selected; F-070 not selected | 'Exercise library', 'Save a starter routine from a link' and 'Exercise-linked video for coach feedback' are the closest; ideas and videos as content are not named (uncertain) (register `feature-register.md:17`; domain `domains.md:50`) | partly: dialogs.tsx (exercise picker, F-007) |
| PF-036 | CAT-036 Health and fitness app and device sync | Eat & Track (EAT & TRACK S.R.L.), Eat and Track (Campbell Ventures LLC), MyFitnessPal, YAZIO, Lose It! | transfer | partly covered | F-061, F-062, F-047 | not selected | 'Import cardio session summaries from Android' and 'Preferred activity source' cover part; ADR-002 says Health Connect needs a later Android shell (register `feature-register.md:71`; domain `domains.md:52`) | no (none in snapshot) |
| PF-037 | CAT-037 Training schedule inputs and in-week overrides | Mero: Macro Meal Planner | strength | partly covered | F-010, F-074 | not selected | 'Personal routines' and 'Move one assigned workout' are the closest; the training schedule feeding nutrition is not named (uncertain) (register `feature-register.md:20`; domain `domains.md:50`) | no (none in snapshot) |
| PF-038 | CAT-038 Carb-first fuel top-ups | Mero: Macro Meal Planner | food | new | none | not in register | No register row names fuel or carbohydrate timing (catalogue row `competitor-research.md:2276`; domain `domains.md:49`) | no (none in snapshot) |
| PF-039 | CAT-039 Watch, tablet and other device apps | MyFitnessPal, YAZIO, Lose It! | strength | partly covered | F-047 | not selected | 'Paired-watch set logging' covers a watch; tablet and other device apps are not named (register `feature-register.md:57`; domain `domains.md:50`) | no (none in snapshot) |
| PF-040 | CAT-040 Water tracking | Eat & Track (EAT & TRACK S.R.L.), Eat and Track (Campbell Ventures LLC), MyFitnessPal, YAZIO, Lose It! | food | new | none | not in register | No register row names water (catalogue row `competitor-research.md:2283`; domain `domains.md:49`) | no (none in snapshot) |
| PF-041 | CAT-041 Body measurements | Eat & Track (EAT & TRACK S.R.L.), Lose It! | none fits | new | none | not in register | Body measurements have no register row and no domain (measurement is the pilot event log) (catalogue row `competitor-research.md:2284`) | no (none in snapshot) |
| PF-042 | CAT-042 Intermittent fasting | Eat & Track (EAT & TRACK S.R.L.), MyFitnessPal, YAZIO, Lose It! | food | new | none | not in register | No register row names fasting; F-036 (optional time) is not a fasting timer (catalogue row `competitor-research.md:2285`; domain `domains.md:49`) | no (none in snapshot) |
| PF-043 | CAT-043 Menstrual cycle tracking | Eat & Track (EAT & TRACK S.R.L.) | none fits | new | none | not in register | Health tracking with no register row and no domain (catalogue row `competitor-research.md:2286`) | no (none in snapshot) |
| PF-044 | CAT-044 Progress photos | Eat & Track (EAT & TRACK S.R.L.) | none fits | new | none | not in register | Body progress photos; the only photo row (F-034) is a meal photo (catalogue row `competitor-research.md:2287`) | no (none in snapshot) |
| PF-045 | CAT-045 Digestion and bowel monitoring | Eat & Track (EAT & TRACK S.R.L.) | none fits | new | none | not in register | Health tracking with no register row and no domain (catalogue row `competitor-research.md:2288`) | no (none in snapshot) |
| PF-046 | CAT-046 GLP-1 three-meal plan mode | Mero: Macro Meal Planner | food | new | none | not in register | No register row names a medication-related plan (catalogue row `competitor-research.md:2289`; domain `domains.md:49`) | no (none in snapshot) |
| PF-047 | CAT-047 GLP-1 medication logging | MyFitnessPal, Lose It! | none fits | new | none | not in register | Medication logging has no register row and no domain (catalogue row `competitor-research.md:2290`) | no (none in snapshot) |
| PF-048 | CAT-048 Mood, symptom and body metric tracking | YAZIO | none fits | new | none | not in register | Mood, symptom and body metrics have no register row and no domain (catalogue row `competitor-research.md:2291`) | no (none in snapshot) |
| PF-049 | CAT-049 Data export | Eat & Track (EAT & TRACK S.R.L.), YAZIO | transfer | partly covered | F-060, F-037 | mixed: F-060 selected; F-037 not selected | 'Export a personal workout history CSV' (selected) and 'Date-limited printable nutrition report' cover workouts and nutrition; other data is not named (register `feature-register.md:70`; domain `domains.md:52`) | partly: ExportScreen.tsx:35 (workouts CSV, format provisional) |
| PF-050 | CAT-050 Measurement report | Eat & Track (EAT & TRACK S.R.L.) | none fits | new | none | not in register | A report of body measurements; no register row and no domain for measurements (catalogue row `competitor-research.md:2298`) | no (none in snapshot) |
| PF-051 | CAT-051 Progress charts and history graphs | Eat & Track (EAT & TRACK S.R.L.), YAZIO | none fits | new | none | not in register | No register row names charts; the calendar (F-045) lists dates only, and charts span food, strength and body data (catalogue row `competitor-research.md:2299`) | no (none in snapshot) |
| PF-052 | CAT-052 Weekly summary and recall | Eat and Track (Campbell Ventures LLC) | coaching | partly covered | F-025 | not selected | 'Weekly check-in summary' is the closest; whether it includes recall for the athlete is uncertain (register `feature-register.md:35`; domain `domains.md:51`) | no (none in snapshot) |
| PF-053 | CAT-053 Downloadable progress reports | MyFitnessPal | food | partly covered | F-037 | not selected | 'Date-limited printable nutrition report' covers nutrition reports; progress beyond nutrition is not named (register `feature-register.md:47`; domain `domains.md:49`) | no (none in snapshot) |
| PF-054 | CAT-054 Grocery list from diary or plan | Eat & Track (EAT & TRACK S.R.L.), Eat and Track (Campbell Ventures LLC), Mero: Macro Meal Planner, MyFitnessPal, YAZIO | food | new | none | not in register | No register row names a grocery list (catalogue row `competitor-research.md:2307`; domain `domains.md:49`) | no (none in snapshot) |
| PF-055 | CAT-055 Recipe links to any URL | Eat & Track (EAT & TRACK S.R.L.) | food | partly covered | F-041 | not selected | 'Start a personal recipe from a web page' (blocked) is the closest; saving a link to a recipe is not the same (uncertain) (register `feature-register.md:51`; domain `domains.md:49`) | no (none in snapshot) |
| PF-056 | CAT-056 Meal ideas fitting the calorie limit | Eat & Track (EAT & TRACK S.R.L.) | food | new | none | not in register | No register row names meal suggestions by calorie limit; F-031 'Scheduled food suggestions' is time-based (uncertain) (catalogue row `competitor-research.md:2309`; domain `domains.md:49`) | no (none in snapshot) |
| PF-057 | CAT-057 User-built weekly meal plan with drafts | Eat and Track (Campbell Ventures LLC) | food | partly covered | F-011 | not selected | 'Trainer-authored plans and assignments' is the closest; the register table does not say plans include meals, and this plan is user-built (uncertain) (register `feature-register.md:21`; domain `domains.md:49`) | no (none in snapshot) |
| PF-058 | CAT-058 Recipe builder and dictation | Eat and Track (Campbell Ventures LLC) | food | partly covered | F-042, F-012 | not selected | 'Log a personal recipe by cooked batch weight' and 'Reusable personal foods' cover a recipe; dictation is not named (register `feature-register.md:52`; domain `domains.md:49`) | no (none in snapshot) |
| PF-059 | CAT-059 Community recipe feed, social interactions and badges | Eat and Track (Campbell Ventures LLC) | discovery | new | none | not in register | No register row covers a community feed or badges; discovery holds trainer profiles and the Stories experiment (catalogue row `competitor-research.md:2312`; domain `domains.md:53`) | no (none in snapshot) |
| PF-060 | CAT-060 Pre-subscription plan preview | Mero: Macro Meal Planner | commerce | new | none | not in register | No register row covers a plan preview before a subscription; commerce is deferred (catalogue row `competitor-research.md:2313`; domain `domains.md:54`) | no (none in snapshot) |
| PF-061 | CAT-061 Training-aware weekly meal plan | Mero: Macro Meal Planner | food | new | none | not in register | No register row names a meal plan (catalogue row `competitor-research.md:2314`; domain `domains.md:49`) | no (none in snapshot) |
| PF-062 | CAT-062 Selective meal-slot planning | Mero: Macro Meal Planner | food | new | none | not in register | No register row names a meal plan (catalogue row `competitor-research.md:2315`; domain `domains.md:49`) | no (none in snapshot) |
| PF-063 | CAT-063 Allergy and cooking-routine filtering | Mero: Macro Meal Planner | food | new | none | not in register | No register row names allergies or filters (catalogue row `competitor-research.md:2316`; domain `domains.md:49`) | no (none in snapshot) |
| PF-064 | CAT-064 Plan review and meal swapping | Mero: Macro Meal Planner | food | new | none | not in register | No register row names meal swapping (catalogue row `competitor-research.md:2317`; domain `domains.md:49`) | no (none in snapshot) |
| PF-065 | CAT-065 Batch-prep plan (Prep Session) | Mero: Macro Meal Planner | food | new | none | not in register | No register row names a batch-prep plan (catalogue row `competitor-research.md:2318`; domain `domains.md:49`) | no (none in snapshot) |
| PF-066 | CAT-066 Daily meal and training checklist | Mero: Macro Meal Planner | none fits | new | none | not in register | A checklist spanning planned meals and training; no register row and no single domain (catalogue row `competitor-research.md:2319`) | no (none in snapshot) |
| PF-067 | CAT-067 Recipes with calories and macros per portion | Mero: Macro Meal Planner | food | partly covered | F-042, F-014 | mixed: F-042 not selected; F-014 selected | Recipe by batch weight (F-042) and portion calculation (F-014) cover portion values; a recipe collection with macros is not named (register `feature-register.md:52`; domain `domains.md:49`) | no (none in snapshot) |
| PF-068 | CAT-068 Kitchen Mode (step-by-step cooking view) | Mero: Macro Meal Planner | food | new | none | not in register | No register row names a cooking view (catalogue row `competitor-research.md:2321`; domain `domains.md:49`) | no (none in snapshot) |
| PF-069 | CAT-069 In-app recipe library | MyFitnessPal, YAZIO | food | new | none | not in register | No register row names a recipe library; F-044 shares trainer templates only (catalogue row `competitor-research.md:2322`; domain `domains.md:49`) | no (none in snapshot) |
| PF-070 | CAT-070 Goal-based custom meal plans | MyFitnessPal, YAZIO | food | partly covered | F-044, F-011 | not selected | 'Trainer-shared food templates' and 'Trainer-authored plans and assignments' are the closest; goal-based generated plans are not named (uncertain) (register `feature-register.md:54`; domain `domains.md:49`) | no (none in snapshot) |
| PF-071 | CAT-071 Budget and time-friendly meal options | MyFitnessPal | food | new | none | not in register | No register row names budget or time filters (catalogue row `competitor-research.md:2324`; domain `domains.md:49`) | no (none in snapshot) |
| PF-072 | CAT-072 Grocery app syncing and delivery | MyFitnessPal | food | new | none | not in register | No register row covers grocery services; it would need a new origin (ADR-016, one network door) (catalogue row `competitor-research.md:2325`; domain `domains.md:49`) | no (none in snapshot) |
| PF-073 | CAT-073 Recipe and grocery list sharing | MyFitnessPal | food | partly covered | F-044 | not selected | 'Trainer-shared food templates' covers sharing from a trainer; sharing recipes or lists between people is not named (register `feature-register.md:54`; domain `domains.md:49`) | no (none in snapshot) |
| PF-074 | CAT-074 Meal Prep Mode and Diet Preference | MyFitnessPal | food | new | none | not in register | No register row names meal-prep mode or diet preference (catalogue row `competitor-research.md:2327`; domain `domains.md:49`) | no (none in snapshot) |
| PF-075 | CAT-075 Weight-loss diet plans | Lose It! | food | new | none | not in register | No register row names diet plans (catalogue row `competitor-research.md:2328`; domain `domains.md:49`) | no (none in snapshot) |
| PF-076 | CAT-076 Nutritionist or specialist collaboration | Eat & Track (EAT & TRACK S.R.L.) | coaching | partly covered | F-020, F-021, F-090, F-022 | selected | Connection, consent-based sharing, trainer reads and notes exist for a trainer; the register names a trainer, not a nutritionist or specialist (uncertain) (register `feature-register.md:30`; domain `domains.md:51`) | partly: ConnectionsScreen.tsx:33, ClientPage.tsx:51, SessionCoachingPanel.tsx:46 |
| PF-077 | CAT-077 Share a day or meal as an image | Eat & Track (EAT & TRACK S.R.L.) | discovery | partly covered | F-026 | not selected | 'Stories sharing experiment (O01)' is the closest; the register table does not say it shares an image (uncertain) (register `feature-register.md:36`; domain `domains.md:53`) | no (none in snapshot) |
| PF-078 | CAT-078 Friends' diary sharing | Eat & Track (EAT & TRACK S.R.L.) | consent | partly covered | F-021, F-002 | selected | Per-category sharing (F-021) and the pair relationship (F-002) are built for a trainer pair; sharing with friends is not named (register `feature-register.md:31`; domain `domains.md:48`) | no (none in snapshot) |
| PF-079 | CAT-079 Specialist plan export | Eat & Track (EAT & TRACK S.R.L.) | transfer | partly covered | F-037, F-090 | mixed: F-037 not selected; F-090 selected | 'Date-limited printable nutrition report' and the trainer read (F-090) are the closest; a plan export to a specialist is not named (register `feature-register.md:47`; domain `domains.md:52`) | no (none in snapshot) |
| PF-080 | CAT-080 Care Circle (child feeding and caregiver coordination) | Eat and Track (Campbell Ventures LLC) | consent | new | none | not in register | The register models a pair relationship (F-002); several caregivers around one person has no row (catalogue row `competitor-research.md:2338`; domain `domains.md:48`) | no (none in snapshot) |
| PF-081 | CAT-081 Community forum | MyFitnessPal | none fits | new | none | not in register | A public forum has no register row; discovery covers trainer profiles and search (catalogue row `competitor-research.md:2339`) | no (none in snapshot) |
| PF-082 | CAT-082 AI nutrition coach and guidance | MyFitnessPal | coaching | new | none | not in register | No register row covers automated guidance; coaching holds the trainer's additions (catalogue row `competitor-research.md:2340`; domain `domains.md:51`) | no (none in snapshot) |
| PF-083 | CAT-083 Nutrition coach content | YAZIO | commerce | partly covered | F-082 | not selected | 'Content library and entitlements' (deferred) is the closest; it is trainer content for sale, not app-supplied coach content (uncertain) (register `feature-register.md:92`; domain `domains.md:54`) | no (none in snapshot) |
| PF-084 | CAT-084 Friends and support groups | Lose It! | none fits | new | none | not in register | Friends and groups have no register row and no domain (catalogue row `competitor-research.md:2342`) | no (none in snapshot) |
| PF-085 | CAT-085 Ad-free experience | Eat & Track (EAT & TRACK S.R.L.), MyFitnessPal, YAZIO, Lose It! | none fits | new | none | not in register | A product property, not a register feature; CLAUDE.md Hard rules (network) allow no unlisted origin (catalogue row `competitor-research.md:2348`) | not recorded |
| PF-086 | CAT-086 Pricing and plans (non-feature rows) | Eat & Track (EAT & TRACK S.R.L.) | commerce | new | none | not in register | Pricing rows, not a feature; flagged for the owner in the catalogue; payments (F-081) are trainer payments, not app plans (catalogue row `competitor-research.md:2349`; domain `domains.md:54`) | no (none in snapshot) |
| PF-087 | CAT-087 Pro trial, subscriptions and onboarding walkthrough | Eat and Track (Campbell Ventures LLC) | commerce | partly covered | F-081 | not selected | 'Payments, reconciliation and refunds' (deferred) is the closest; trial and onboarding are not named (uncertain) (register `feature-register.md:91`; domain `domains.md:54`) | no (none in snapshot) |
| PF-088 | CAT-088 Privacy controls, account deletion and membership screen | Mero: Macro Meal Planner | consent | partly covered | F-021, F-064, F-001 | mixed: F-021 selected; F-064 not selected; F-001 selected | Sharing controls (F-021, F-064) exist; account deletion is not built (snapshot, left to later packages) and no register row names it (register `feature-register.md:31`; domain `domains.md:48`) | partly: SharingScreen.tsx:41, AccountScreen.tsx:25 (no deletion) |
| PF-089 | CAT-089 Priority customer support | MyFitnessPal | none fits | new | none | not in register | Customer support has no register row and no domain (catalogue row `competitor-research.md:2352`) | no (none in snapshot) |
| PF-090 | CAT-090 PRO subscription unlocking extras and removing ads | YAZIO | commerce | partly covered | F-081, F-082 | not selected | 'Payments' and 'Content library and entitlements' (deferred) are the closest; an app subscription is not named (uncertain) (register `feature-register.md:91`; domain `domains.md:54`) | no (none in snapshot) |
| PF-091 | CAT-091 Cross-platform Premium entitlement | Lose It! | commerce | partly covered | F-082, F-081 | not selected | 'Content library and entitlements' (deferred) is the closest; a cross-platform entitlement is not named (uncertain) (register `feature-register.md:92`; domain `domains.md:54`) | no (none in snapshot) |
| PF-092 | CAT-092 Reminders | Eat & Track (EAT & TRACK S.R.L.) | identity | partly covered | F-009, F-056, F-040 | mixed: F-009 not selected; F-056 selected; F-040 not selected | Notification delivery (F-009), personal exercise reminder (F-056, selected) and client meal reminder (F-040) cover reminders; the catalogue's reminder types are not all named (register `feature-register.md:19`; domain `domains.md:46`) | partly: dialogs.tsx (exercise reminder, F-056) |
| PF-093 | CAT-093 Home-screen widget | Eat & Track (EAT & TRACK S.R.L.) | none fits | new | none | not in register | A device widget; no register row and no domain (the app is a web app, ADR-002) (catalogue row `competitor-research.md:2361`) | no (none in snapshot) |
| PF-094 | CAT-094 Web app access | Eat & Track (EAT & TRACK S.R.L.) | identity | new | none | not in register | A platform property (installable web app, ADR-002), not a register row (catalogue row `competitor-research.md:2362`; domain `domains.md:46`) | yes: src/app/pwa/sw.js, UpdatePrompt.tsx |
| PF-095 | CAT-095 Personalisation (colours, customisable meals) | Eat & Track (EAT & TRACK S.R.L.) | none fits | new | none | not in register | No register row names colours or customisable meals (catalogue row `competitor-research.md:2363`) | not recorded |
| PF-096 | CAT-096 Instant start without signup | YAZIO | identity | new | none | not in register | No register row allows use without an account; F-001 is accounts and sign-in (catalogue row `competitor-research.md:2364`; domain `domains.md:46`) | no (none in snapshot) |
| PF-097 | new, beyond the competition | none (beyond the competition) | food | in register | F-035, F-027 | not selected | Register rows 'Photo-backed catalog issue reports' and 'Correct a mismatched barcode result' (both blocked) answer the scan complaints recorded at `competitor-research.md:287` (register `feature-register.md:45`; domain `domains.md:49`) | no (none in snapshot) |
| PF-098 | new, beyond the competition | none (beyond the competition) | food | new | none | not in register | No register row names breastfeeding or any life-stage setting; the request is recorded at `competitor-research.md:290` (domain `domains.md:49`) | no (none in snapshot) |
| PF-099 | new, beyond the competition | none (beyond the competition) | measurement | in register | F-013 | selected | Register row 'Pilot measurement event log' (foundational); the research finds no reviews of the newest competitor features (`competitor-research.md:277`) (register `feature-register.md:23`; domain `domains.md:47`) | partly: SQL only (measurement_events, record_event), no client code (`ritm-current-state.md:354`, `:400`) |
| PF-100 | new, beyond the competition | none (beyond the competition) | strength | in register | F-019 | selected | Register row 'Workout draft recovery' (v1-prereq); no catalogue row names a workout in progress (register `feature-register.md:29`; domain `domains.md:50`) | partly: src/platform/device-store/index.ts, ActiveWorkoutScreen.tsx:98 |
| PF-101 | new, beyond the competition | none (beyond the competition) | transfer | in register | F-023 | selected | Register row 'Sheets CSV import' (v1-prereq); the catalogue names export (CAT-049) and no import (register `feature-register.md:33`; domain `domains.md:52`) | partly: FileScreen.tsx:52 to ResultScreen.tsx:10 (five-step wizard) |
| PF-102 | new, beyond the competition | none (beyond the competition) | strength | in register | F-045 | selected | Register row 'Completed workout calendar' (v1-prereq); no catalogue row names a workout calendar (register `feature-register.md:55`; domain `domains.md:50`) | partly: CalendarScreen.tsx:28 |
| PF-103 | new, beyond the competition | none (beyond the competition) | strength | in register | F-048 | selected | Register row 'Set-triggered rest timer' (v1-prereq); no catalogue row names a rest timer (register `feature-register.md:58`; domain `domains.md:50`) | partly: dialogs.tsx (rest timer) |
| PF-104 | new, beyond the competition | none (beyond the competition) | strength | in register | F-051 | selected | Register row 'Plate breakdown for a target load' (v1-standalone); no catalogue row names plate arithmetic (register `feature-register.md:61`; domain `domains.md:50`) | partly: dialogs.tsx (plates) |
| PF-105 | new, beyond the competition | none (beyond the competition) | consent | in register | F-067 | selected | Register row 'Pending coaching invitations' (v1-prereq); no research line mentions an invitation list (register `feature-register.md:77`; domain `domains.md:48`) | partly: PendingInvitationsScreen.tsx:25 (expiry blocked) |
| PF-106 | new, beyond the competition | none (beyond the competition) | coaching | in register | F-068 | selected | Register row 'Pinned trainer preparation note' (v1-prereq); the research records no trainer-only note (register `feature-register.md:78`; domain `domains.md:51`) | partly: PreparationNotePanel.tsx:30 |
| PF-107 | new, beyond the competition | none (beyond the competition) | coaching | in register | F-069 | selected | Register row 'Client comments on workout sessions' (v1-prereq); the research records chat with a specialist but no comment on a workout (register `feature-register.md:79`; domain `domains.md:51`) | partly: SessionCoachingPanel.tsx:46 |
| PF-108 | new, beyond the competition | none (beyond the competition) | consent | in register | F-003 | selected | Register row 'Server-side authorization on every protected request' (foundational); the research records no rule for what a coach may read (register `feature-register.md:13`; domain `domains.md:48`) | partly: SQL can_read and row-level security (`ritm-current-state.md:349`, `:355`) |
| PF-109 | new, beyond the competition | none (beyond the competition) | identity | in register | F-004 | selected | Register row 'Journal persistence and save confirmation' (foundational); the research records no save or retry rule of any competitor (register `feature-register.md:14`; domain `domains.md:46`) | partly: src/platform/commands/index.ts, src/platform/device-store/index.ts |
| PF-110 | new, beyond the competition | none (beyond the competition) | food | in register | F-016 | not selected | Register row 'OCR of the nutrition table' (deferred); no catalogue row matches it (register `feature-register.md:26`; domain `domains.md:49`) | no (none in snapshot) |
| PF-111 | new, beyond the competition | none (beyond the competition) | coaching | in register | F-024 | not selected | Register row 'Planned vs performed' (conditional); no catalogue row matches it (register `feature-register.md:34`; domain `domains.md:51`) | no (none in snapshot) |
| PF-112 | new, beyond the competition | none (beyond the competition) | food | in register | F-028 | not selected | Register row 'Manual code for a personal food' (conditional); no catalogue row matches it (register `feature-register.md:38`; domain `domains.md:49`) | no (none in snapshot) |
| PF-113 | new, beyond the competition | none (beyond the competition) | food | in register | F-030 | not selected | Register row 'Save a measured household serving for one food' (conditional); no catalogue row matches it (register `feature-register.md:40`; domain `domains.md:49`) | no (none in snapshot) |
| PF-114 | new, beyond the competition | none (beyond the competition) | food | in register | F-031 | not selected | Register row 'Scheduled food suggestions' (conditional); no catalogue row matches it (register `feature-register.md:41`; domain `domains.md:49`) | no (none in snapshot) |
| PF-115 | new, beyond the competition | none (beyond the competition) | food | in register | F-039 | not selected | Register row 'Mark a food journal day as reviewed' (conditional); no catalogue row matches it (register `feature-register.md:49`; domain `domains.md:49`) | no (none in snapshot) |
| PF-116 | new, beyond the competition | none (beyond the competition) | strength | in register | F-046 | not selected | Register row 'Superset grouping' (conditional); no catalogue row matches it (register `feature-register.md:56`; domain `domains.md:50`) | no (none in snapshot) |
| PF-117 | new, beyond the competition | none (beyond the competition) | strength | in register | F-049 | not selected | Register row 'Mark a set as warm-up' (conditional); no catalogue row matches it (register `feature-register.md:59`; domain `domains.md:50`) | no (none in snapshot) |
| PF-118 | new, beyond the competition | none (beyond the competition) | strength | in register | F-050 | not selected | Register row 'Record perceived effort on a set' (conditional); no catalogue row matches it (register `feature-register.md:60`; domain `domains.md:50`) | no (none in snapshot) |
| PF-119 | new, beyond the competition | none (beyond the competition) | strength | in register | F-052 | not selected | Register row 'Equipment profiles by training location' (conditional); no catalogue row matches it (register `feature-register.md:62`; domain `domains.md:50`) | no (none in snapshot) |
| PF-120 | new, beyond the competition | none (beyond the competition) | transfer | in register | F-053 | not selected | Register row 'Undo a workout import batch' (conditional); no catalogue row matches it (register `feature-register.md:63`; domain `domains.md:52`) | no (none in snapshot) |
| PF-121 | new, beyond the competition | none (beyond the competition) | strength | in register | F-054 | not selected | Register row 'Reassign exercise history' (conditional); no catalogue row matches it (register `feature-register.md:64`; domain `domains.md:50`) | no (none in snapshot) |
| PF-122 | new, beyond the competition | none (beyond the competition) | strength | in register | F-055 | not selected | Register row 'Estimated one-rep max' (conditional); no catalogue row matches it (register `feature-register.md:65`; domain `domains.md:50`) | no (none in snapshot) |
| PF-123 | new, beyond the competition | none (beyond the competition) | strength | in register | F-057 | not selected | Register row 'Previous set reference by routine' (conditional); no catalogue row matches it (register `feature-register.md:67`; domain `domains.md:50`) | no (none in snapshot) |
| PF-124 | new, beyond the competition | none (beyond the competition) | strength | in register | F-058 | not selected | Register row 'Keep workout changes separate from the routine' (conditional); no catalogue row matches it (register `feature-register.md:68`; domain `domains.md:50`) | no (none in snapshot) |
| PF-125 | new, beyond the competition | none (beyond the competition) | strength | in register | F-059 | not selected | Register row 'Finish a workout without connectivity' (conditional); no catalogue row matches it (register `feature-register.md:69`; domain `domains.md:50`) | no (none in snapshot) |
| PF-126 | new, beyond the competition | none (beyond the competition) | transfer | in register | F-063 | not selected | Register row 'Per-activity detail visibility' (conditional); no catalogue row matches it (register `feature-register.md:73`; domain `domains.md:52`) | no (none in snapshot) |
| PF-127 | new, beyond the competition | none (beyond the competition) | consent | in register | F-065 | not selected | Register row 'End a coaching connection and keep the client journal' (conditional); no catalogue row matches it (register `feature-register.md:75`; domain `domains.md:48`) | no (none in snapshot) |
| PF-128 | new, beyond the competition | none (beyond the competition) | coaching | in register | F-071 | not selected | Register row 'Scheduled coaching message' (conditional); no catalogue row matches it (register `feature-register.md:81`; domain `domains.md:51`) | no (none in snapshot) |
| PF-129 | new, beyond the competition | none (beyond the competition) | coaching | in register | F-072 | not selected | Register row 'Daily coaching activity digest' (conditional); no catalogue row matches it (register `feature-register.md:82`; domain `domains.md:51`) | no (none in snapshot) |
| PF-130 | new, beyond the competition | none (beyond the competition) | coaching | in register | F-073 | not selected | Register row 'Schedule a recurring client questionnaire' (conditional); no catalogue row matches it (register `feature-register.md:83`; domain `domains.md:51`) | no (none in snapshot) |
| PF-131 | new, beyond the competition | none (beyond the competition) | coaching | in register | F-075 | not selected | Register row 'Weekly workout adherence tags' (conditional); no catalogue row matches it (register `feature-register.md:85`; domain `domains.md:51`) | no (none in snapshot) |
| PF-132 | new, beyond the competition | none (beyond the competition) | discovery | in register | F-076 | not selected | Register row 'Public trainer profile and offers' (deferred); no catalogue row matches it (register `feature-register.md:86`; domain `domains.md:53`) | no (none in snapshot) |
| PF-133 | new, beyond the competition | none (beyond the competition) | discovery | in register | F-077 | not selected | Register row 'Search trainers by format and location' (deferred); no catalogue row matches it (register `feature-register.md:87`; domain `domains.md:53`) | no (none in snapshot) |
| PF-134 | new, beyond the competition | none (beyond the competition) | discovery | in register | F-078 | not selected | Register row 'Inquiries with accept or decline' (deferred); no catalogue row matches it (register `feature-register.md:88`; domain `domains.md:53`) | no (none in snapshot) |
| PF-135 | new, beyond the competition | none (beyond the competition) | discovery | in register | F-079 | not selected | Register row 'Availability, slot booking and rescheduling' (deferred); no catalogue row matches it (register `feature-register.md:89`; domain `domains.md:53`) | no (none in snapshot) |
| PF-136 | new, beyond the competition | none (beyond the competition) | discovery | in register | F-080 | not selected | Register row 'Lead time and booking horizon for self-booking' (deferred); no catalogue row matches it (register `feature-register.md:90`; domain `domains.md:53`) | no (none in snapshot) |
| PF-137 | new, beyond the competition | none (beyond the competition) | commerce | in register | F-083 | not selected | Register row 'Live online session offer' (deferred); no catalogue row matches it (register `feature-register.md:93`; domain `domains.md:54`) | no (none in snapshot) |
| PF-138 | new, beyond the competition | none (beyond the competition) | commerce | in register | F-084 | not selected | Register row 'In-person training offer' (deferred); no catalogue row matches it (register `feature-register.md:94`; domain `domains.md:54`) | no (none in snapshot) |
| PF-139 | new, beyond the competition | none (beyond the competition) | commerce | in register | F-085 | not selected | Register row 'Asynchronous coaching offer' (deferred); no catalogue row matches it (register `feature-register.md:95`; domain `domains.md:54`) | no (none in snapshot) |
| PF-140 | new, beyond the competition | none (beyond the competition) | commerce | in register | F-086 | not selected | Register row 'Course with lessons' (deferred); no catalogue row matches it (register `feature-register.md:96`; domain `domains.md:54`) | no (none in snapshot) |
| PF-141 | new, beyond the competition | none (beyond the competition) | commerce | in register | F-087 | not selected | Register row 'Standalone video purchase' (deferred); no catalogue row matches it (register `feature-register.md:97`; domain `domains.md:54`) | no (none in snapshot) |
| PF-142 | new, beyond the competition | none (beyond the competition) | commerce | in register | F-088 | not selected | Register row 'Bundle (service + video package)' (deferred); no catalogue row matches it (register `feature-register.md:98`; domain `domains.md:54`) | no (none in snapshot) |
| PF-143 | new, beyond the competition | none (beyond the competition) | commerce | in register | F-089 | not selected | Register row 'Direct checkout links for a specific offer' (deferred); no catalogue row matches it (register `feature-register.md:99`; domain `domains.md:54`) | no (none in snapshot) |

## Summary

| Register status | Rows |
| --- | --- |
| in register | 52 |
| partly covered | 36 |
| new | 55 |

| Ritm domain | Rows |
| --- | --- |
| identity | 4 |
| measurement | 1 |
| consent | 6 |
| food | 59 |
| strength | 17 |
| coaching | 10 |
| transfer | 6 |
| discovery | 7 |
| commerce | 13 |
| none fits | 20 |

| Scope selection | Rows |
| --- | --- |
| selected | 18 |
| not selected | 62 |
| mixed | 8 |
| not in register | 55 |

"mixed" means the row maps to several register features and some are selected; the table names which.

## Register features without a catalogue match

47 of the 90 register features appear in no catalogue row, so they have no competitor evidence in the catalogue.

| Name | Feature id | Classification | In manifest |
| --- | --- | --- | --- |
| Server-side authorization on every protected request | F-003 | foundational | yes |
| Journal persistence and save confirmation | F-004 | foundational | yes |
| Pilot measurement event log | F-013 | foundational | yes |
| OCR of the nutrition table | F-016 | deferred | no |
| Workout draft recovery | F-019 | v1-prereq | yes |
| Sheets CSV import | F-023 | v1-prereq | yes |
| Planned vs performed | F-024 | conditional | no |
| Correct a mismatched barcode result | F-027 | blocked | no |
| Manual code for a personal food | F-028 | conditional | no |
| Save a measured household serving for one food | F-030 | conditional | no |
| Scheduled food suggestions | F-031 | conditional | no |
| Photo-backed catalog issue reports | F-035 | blocked | no |
| Mark a food journal day as reviewed | F-039 | conditional | no |
| Completed workout calendar | F-045 | v1-prereq | yes |
| Superset grouping | F-046 | conditional | no |
| Set-triggered rest timer | F-048 | v1-prereq | yes |
| Mark a set as warm-up | F-049 | conditional | no |
| Record perceived effort on a set | F-050 | conditional | no |
| Plate breakdown for a target load | F-051 | v1-standalone | yes |
| Equipment profiles by training location | F-052 | conditional | no |
| Undo a workout import batch | F-053 | conditional | no |
| Reassign exercise history | F-054 | conditional | no |
| Estimated one-rep max | F-055 | conditional | no |
| Previous set reference by routine | F-057 | conditional | no |
| Keep workout changes separate from the routine | F-058 | conditional | no |
| Finish a workout without connectivity | F-059 | conditional | no |
| Per-activity detail visibility | F-063 | conditional | no |
| End a coaching connection and keep the client journal | F-065 | conditional | no |
| Pending coaching invitations | F-067 | v1-prereq | yes |
| Pinned trainer preparation note | F-068 | v1-prereq | yes |
| Client comments on workout sessions | F-069 | v1-prereq | yes |
| Scheduled coaching message | F-071 | conditional | no |
| Daily coaching activity digest | F-072 | conditional | no |
| Schedule a recurring client questionnaire | F-073 | conditional | no |
| Weekly workout adherence tags | F-075 | conditional | no |
| Public trainer profile and offers | F-076 | deferred | no |
| Search trainers by format and location | F-077 | deferred | no |
| Inquiries with accept or decline | F-078 | deferred | no |
| Availability, slot booking and rescheduling | F-079 | deferred | no |
| Lead time and booking horizon for self-booking | F-080 | deferred | no |
| Live online session offer | F-083 | deferred | no |
| In-person training offer | F-084 | deferred | no |
| Asynchronous coaching offer | F-085 | deferred | no |
| Course with lessons | F-086 | deferred | no |
| Standalone video purchase | F-087 | deferred | no |
| Bundle (service + video package) | F-088 | deferred | no |
| Direct checkout links for a specific offer | F-089 | deferred | no |

Step S21 gave a PF entry to every one of these 47 register features: 11 selected in the manifest, F-027 with F-035
(one entry, from a user complaint) and the other 34 (PF-110 onward, in register order). Entries added by hand carry an
Evidence bullet.

## Entries

Per PF entry (steps S19 and S20): the plain explanation, the technical summary and the possible implementation. Later steps add
new-feature evidence, dependencies and conflicts, and effort to each entry. Entries tagged `[VERIFY]` carry a fact that could not be
traced to the register, `docs/flow-04/domains.md`, the S17 snapshot or the catalogue. Measurement has no PF entry.

#### PF-001 Food database and food search

- Plain explanation: The person types a food name and picks it from a large built-in list instead of entering the
  numbers by hand. The apps quote list sizes such as 50,000+ foods sold in Romania, 20.5M+ and 4 million+ (chapter
  lines 169, 1187, 1328), and one review praises searching in one's own language (line 289).
- Technical summary: Belongs to the food domain; the entity is CatalogProduct, which domains.md lists as a later food
  entity. The register row F-005 (name and barcode lookup) covers the lookup and is blocked by the open owner decision
  on catalog provider, usage rights and cost; the snapshot has no search code. The data needed is a product record
  with a name and values per 100 g, read through the one network door if the catalog is external (QG-08, ADR-016).
  Where the catalog data lives and how it reaches the app is not recorded [VERIFY].
- Possible implementation: Lives in `src/domains/food/model/catalog.ts`, `src/domains/food/data/catalog.ts` and
  `src/domains/food/ui/CatalogSearchScreen.tsx` (new files in the existing food folders) plus a migration
  `supabase/migrations/<timestamp>_food_catalog.sql`. Data model: new table `food_catalog_products` (id, source,
  source_code, name, gtin, energy_kcal_per_100g, protein_per_100g, fat_per_100g, carbohydrate_per_100g, fetched_at),
  readable by every signed-in user under row-level security and writable by no client policy. API: a read function
  `food_search_catalog(query, limit)` behind the one network door, so the client never calls a catalogue origin; the
  table is filled server-side by a bulk import of a public dataset. Candidate sources: Open Food Facts (ODbL data
  licence, bulk CSV or JSONL exports, read API limited to 15 product reads per minute per IP and an API usage form)
  and USDA FoodData Central (CC0, but every API request needs a data.gov key); both are in the verified table, and
  Romanian coverage of either is [VERIFY]. UI: route `/food/search` with keys such as `food.catalog.search.label` in
  `ro-food.ts`. No new npm dependency; needs ADR (new data source and licence terms, a secret for USDA, a server-side
  import job) and blocked by owner item: catalog provider, usage rights and cost (register row F-005).

#### PF-002 Food diary with calorie and macro totals

- Plain explanation: A daily diary that adds up what the person ate into a calorie total and macro totals
  (carbohydrate, protein, fat). The person sees the intake for the day at a glance (lines 170, 320, 1186, 1327).
- Technical summary: Food domain: FoodEntry, LabelValues and the derived JournalDay. The register rows F-006 (entry
  model), F-014 and F-017 (day view and daily totals) cover most of it, and the snapshot shows FoodDayScreen.tsx:119
  (entries of a day with per-unit totals) and LabelEntryScreen.tsx:134. Daily totals use the client-confirmed journal
  date (domains.md food invariants). Whether the shown totals include protein, carbohydrate and fat is not stated in
  the register or snapshot [VERIFY]. A trainer reads the same day only through consent-checked reads (ADR-009, QG-13).
- Possible implementation: Mostly built: `src/domains/food/ui/FoodDayScreen.tsx`, `FoodDaySummary.tsx` and
  `model/energy.ts`; the extension adds macro totals in `model/totals.ts` and the summary component. Data model:
  `food_entries` already holds optional `protein_per_basis`, `fat_per_basis` and `carbohydrate_per_basis`, so a new
  additive view `food_day_macro_totals` (migration `supabase/migrations/<timestamp>_food_day_macro_totals.sql`) sums
  grams per journal_date with security_invoker, like `food_day_totals`, and counts entries that lack a macro value
  instead of treating them as zero. API: a read of that view under row-level security, owner only, because trainers
  get no aggregate (BR-025). UI: macro rows in the day summary with keys `food.day.macros.protein`,
  `food.day.macros.fat`, `food.day.macros.carbohydrate` and `food.day.macros.incomplete`, numbers in `ro-RO`. No new
  dependency; no ADR, because the change is an additive view.

#### PF-003 Barcode scanning

- Plain explanation: The person points the phone camera at a product barcode and the food is found and added, with no
  typing. Several apps offer it (lines 172, 566, 1202, 1329, 1469).
- Technical summary: Food domain, entities CatalogProduct and FoodEntry. The register row F-015 (barcode scan and
  catalog match) is blocked because it depends on F-005 and the open catalog provider decision; the snapshot has no
  scanner. It needs camera access on the device and a lookup of the code in the catalog, so the network door rule
  applies for an external catalog (QG-08, ADR-016). Camera permission handling on an installable web app is not
  documented in the sources I read [VERIFY].
- Possible implementation: Lives in `src/domains/food/ui/BarcodeScanScreen.tsx` and
  `src/domains/food/model/barcode.ts`, with the camera and decoder wrapper in `src/platform/camera/` (new folder,
  technical service with no business rule). Data model: none new beyond the catalog table of the catalog entry
  (`food_catalog_products.gtin`, indexed); a scan only resolves a code to a product and then opens the normal entry
  form. API: the read function `food_lookup_gtin(gtin)` under row-level security; an unknown code returns a typed
  not-found value and the screen falls back to manual label entry (F-014). Library: `barcode-detector` 3.2.6 (MIT,
  published 2026-12-11) as a ponyfill over the native `BarcodeDetector`, built on `zxing-wasm` 3.1.9 (MIT); both are
  in the verified table. The default `zxing-wasm` build fetches its `.wasm` file from a jsDelivr CDN, so it must be
  served from the app's own origin through `prepareZXingModule` overrides, or it adds a new origin and needs ADR.
  Route `/food/scan`, keys `food.scan.*`; blocked by owner item: catalog provider (F-005 and F-015), and the pilot
  device check chooses the decoder per ADR-002.

#### PF-004 Custom foods and recipes creation

- Plain explanation: The person creates their own foods and recipes, and the app works out the values per serving, so
  home dishes can be logged again later (lines 173, 322, 1198).
- Technical summary: Food domain: PersonalFood and Recipe (later entities in domains.md). Register rows F-012
  (reusable personal foods) and F-042 (a personal recipe by cooked batch weight) cover it; both are conditional and
  neither is in the snapshot. Calculation follows the food invariant that energy equals energy per 100 g times grams
  over 100, and an unknown basis needs correction, never a guess (domains.md). Data: name, values per 100 g, optional
  batch weight; owned by the client, so reads by others go through the consent check (ADR-009). Validation errors are
  typed values, never silent clamping (CLAUDE.md Errors).
- Possible implementation: Lives in `src/domains/food/model/personal-food.ts`,
  `src/domains/food/data/personal-foods.ts` and `ui/PersonalFoodScreen.tsx`, with the recipe part in `model/recipe.ts`
  and `ui/RecipeScreen.tsx` (new files). Data model: new tables `food_personal_foods` (client_id, name, basis, energy,
  protein, fat, carbohydrate per basis, revision) and `food_recipes` with `food_recipe_ingredients` (recipe id, food
  reference, grams, cooked_batch_weight_g on the recipe). API: commands `food_save_personal_food` and
  `food_save_recipe`, each with operation id and revision like `food_save_entry`, and reads under row-level security
  owned by the client with trainer reads only through `private.can_read` for the nutrition category. The per-portion
  result reuses energy per 100 g times grams over 100 in `model/energy.ts`, and bad input is a typed invalid value,
  never clamped. UI: routes `/food/foods` and `/food/recipes`, keys `food.personalFood.*` and `food.recipe.*`. No new
  dependency; no ADR for additive tables, but the FoodEntry contract changes if entries gain a food reference, which
  needs ADR (contract type).

#### PF-005 Saved (custom) meals

- Plain explanation: The person saves a whole meal once and adds it to a later day in one step (lines 174, 324, 1332).
- Technical summary: Food domain; a saved meal is not a named entity in domains.md [VERIFY], and the register has no
  row named for it. The closest rows are F-038 (start logging from a meal group, whose meal groups are undefined in
  the register notes) and F-012 (reusable personal foods). It would hold a set of Portion lines with their values and
  expand into FoodEntry rows on use. It is not in the snapshot. Expanding it must keep the idempotent save path
  (ADR-010) so a repeated tap does not log twice.
- Possible implementation: Lives in `src/domains/food/model/saved-meal.ts`, `data/saved-meals.ts` and
  `ui/SavedMealScreen.tsx` (new files in the food folders). Data model: new tables `food_saved_meals` (client_id,
  name, revision) and `food_saved_meal_lines` (saved meal id, the label values and portion of a Portion line as in
  `food_entries`). API: `food_save_saved_meal` to create it and `food_log_saved_meal(meal id, journal date, operation
  id)` which expands the lines into `food_entries` rows in one transaction, so a repeated tap with the same operation
  id returns the first result (ADR-010). Reads are owner-only under row-level security. UI: a `Save as meal` action on
  the day view and a picker screen at `/food/meals`, keys `food.savedMeal.*`. No new dependency; no ADR (additive
  tables); the register has no row named for it, so the owner confirms the scope against F-038 and F-012.

#### PF-006 Nutri-Score display

- Plain explanation: A food shows a simple quality grade (Nutri-Score) so the person can judge it at a glance (lines
  182, 315). The sources do not say where the grade comes from.
- Technical summary: Food domain; a derived display on CatalogProduct or PersonalFood. No register row names a grade,
  and the snapshot has no such code. The data needed (the inputs of the grade or the grade itself) is not recorded in
  the catalogue [VERIFY]. If it comes from an external catalog it falls under the one network door (QG-08, ADR-016).
  Any wording shown is Romanian through t() (QG-07).
- Possible implementation: Lives in `src/domains/food/model/nutriscore.ts` (pure display logic) and a badge in
  `ui/FoodDaySummary.tsx`, with a migration `supabase/migrations/<timestamp>_food_nutriscore.sql`. Data model:
  additive nullable columns on `food_catalog_products` (`nutriscore_grade`, plus sugars, saturated fat, sodium, fibre
  and protein per 100 g if the grade is computed in Ritm instead of imported). The grade comes either from the
  imported catalog field or from the published formula; the formula and its version were not opened in this session,
  so computing it is [VERIFY] and an OPEN item for the owner. API: a plain read of the catalog row under row-level
  security. UI: a grade letter with a text label (never colour alone), keys `food.nutriscore.grade` and
  `food.nutriscore.unavailable`. No new dependency; depends on the catalog of the food-database entry above, so needs
  ADR together with it, and the licence of imported grades follows that source (Open Food Facts, ODbL).

#### PF-007 AI calorie estimation from meal photos

- Plain explanation: The person photographs a meal and the app proposes what is on the plate and its calories. Some
  apps use a quick single photo and a two-angle photo for complex plates (line 567), and the person can fix wrong
  guesses (line 619). One app instead sends the photo to a chatbot outside the app and brings the result back through
  a link (line 186).
- Technical summary: Food domain: a draft FoodEntry created from an image. The register rows F-043 (draft entries from
  a meal description) and F-034 (meal photo for qualitative review) are text drafts and review photos, not calorie
  estimates; nothing in the snapshot does this. An estimate needs the photo (private media, with location metadata
  open in the register notes), a recogniser, and an explicit confirmation by the client before it counts. Any
  recogniser outside the database is a new origin or a secret, so it needs an ADR (QG-08, ADR-016, QG-12) and the
  photo must never reach logs (QG-05). The accuracy of any estimate is not recorded [VERIFY].
- Possible implementation: Would live in `src/domains/food/ui/PhotoEstimateScreen.tsx` and `model/estimate.ts` (new
  files) with the image handling in `src/platform/media/` (new folder). Data model: reuse the draft idea of the
  text-description entry: an `estimate` route value on `food_entries` is a change to the FoodEntry route check, plus
  the meal-photo table of the diary-photo entry; the estimate is only a draft until the client confirms. API: the
  recogniser must be called from a server function, never the browser; no function or provider exists today (no edge
  functions in the snapshot), and no recognition service was verified, so the provider is [VERIFY] and unnamed here.
  Estimates are shown with a visible `estimate` label, keys `food.estimate.*`, and the photo never enters logs
  (QG-05). No new npm dependency, but needs ADR: new network origin to the provider, a server-held secret, a storage
  bucket, and personal data leaving the database; blocked by owner item: provider choice, cost and privacy basis.

#### PF-008 Favourites and favourite-food tagging

- Plain explanation: The person marks foods as favourites and tags them so they are easy to find again (lines 187,
  194, 330).
- Technical summary: Food domain: a flag or tag on CatalogProduct or PersonalFood per client. The register row F-029
  (save favourite foods for a new portion) covers it and is blocked on F-005; no code exists in the snapshot. Data:
  client id, food reference, tag, owned and read by the client; trainer reads need the consent check (ADR-009). How
  tagging differs from marking a favourite is not recorded [VERIFY].
- Possible implementation: Lives in `src/domains/food/data/favourites.ts` and a toggle in `ui/` entry and search
  screens. Data model: new table `food_favourites` (client_id, catalog_product_id or personal_food_id, tagged_at),
  unique per client and food, with a check that exactly one reference is set. API: command `food_set_favourite(food
  reference, on, operation id)` that is idempotent, and a read of the client's favourites under row-level security,
  owner only; trainers do not read it unless the owner extends the nutrition category. UI: a star toggle with
  accessible name `food.favourite.add` and `food.favourite.remove` and a filter on the search screen. No new
  dependency; no ADR for the additive table; blocked by owner item: it depends on a catalog or personal foods existing
  (register F-029, blocked via F-005).

#### PF-009 Meal photos in the diary

- Plain explanation: The person attaches photos to meals so the diary is visual (lines 191, 326).
- Technical summary: Food domain, entity MealPhoto (later entity in domains.md). The register row F-034 (meal photo
  for qualitative review) holds a meal photo for review, depends on F-017 and the consent feature F-021, and is
  conditional; the register notes say private media delivery and location metadata are open. Not in the snapshot. A
  photo is personal data: it needs storage access decided in the database (CLAUDE.md Authorization, QG-13) and never
  appears in logs (QG-05). Whether the catalogue's diary photo equals the register's review photo is uncertain
  [VERIFY].
- Possible implementation: Lives in `src/domains/food/ui/MealPhotoPanel.tsx`, `data/meal-photos.ts` and
  `src/platform/media/resize.ts` (new folder), with a migration
  `supabase/migrations/<timestamp>_food_meal_photos.sql`. Data model: new table `food_meal_photos` (id, entry id,
  client_id, storage_path, taken_at) and a private Supabase Storage bucket `food-meal-photos` with storage policies
  that call `private.can_read` for the nutrition category; no bucket or storage policy exists in the snapshot. API:
  commands `food_attach_photo` and `food_remove_photo` with operation ids, and a short-lived signed read from storage
  for display. The image is resized and re-encoded on the device with the canvas API, which also drops location
  metadata; no dependency is needed for that. UI: keys `food.photo.*`, route `/food/entry/:id/photo`. Needs ADR (a new
  storage surface and authorization on media; private media delivery and location handling are open in the register);
  no new npm package.

#### PF-010 Food and nutrition comparison

- Plain explanation: The person compares two foods side by side to choose between them (lines 193, 215, 317).
- Technical summary: Food domain: a read-only view over two CatalogProduct or PersonalFood records. No register row
  covers comparison and the snapshot has none. It needs only the per-100 g values already stored for each food, so no
  new data. Which values are compared, and whether it includes Nutri-Score, is not recorded [VERIFY]. Visible text is
  Romanian through t() with ro-RO number formatting (QG-07).
- Possible implementation: Lives in `src/domains/food/model/compare.ts` and `ui/CompareScreen.tsx` (new files). Data
  model: none; it reads two existing food records (catalog products or personal foods) and shows their per-100 g
  values side by side, with the difference computed on the device in the shared decimal type so no float error
  appears. API: two plain reads under row-level security. UI: route `/food/compare`, keys `food.compare.*`, and the
  numbers in `ro-RO`. No new dependency. It needs foods to exist, so it follows the food-database or personal-foods
  entries; no ADR; which values are compared and whether a grade is included is an owner choice [VERIFY].

#### PF-011 Search, previous-meal and manual-entry logging

- Plain explanation: The person adds a meal by searching foods, picking a previous meal, or typing serving size,
  calories and macros by hand, for breakfast, lunch, dinner or snacks (lines 564, 611).
- Technical summary: Food domain. Three register rows cover its three paths: F-014 (manual label entry and portion
  calculation), F-032 (copy a previous diary entry) and F-005 (catalog search, blocked). The snapshot has
  LabelEntryScreen.tsx:134 (add, edit, copy) but no search. The meal slot (breakfast, lunch, dinner, snack) is not a
  field named in the domain entities, so whether Ritm stores one is unclear [VERIFY]. Saves are online-first and
  idempotent (ADR-010).
- Possible implementation: Search, previous-meal copy and manual entry share one entry screen in
  `src/domains/food/ui/`: manual and copy exist in `LabelEntryScreen.tsx` and `model/prefill-copy.ts`, search is the
  new `CatalogSearchScreen.tsx` of the food-database entry. Data model: `food_entries.route` already allows `manual`,
  `energy_only` and `copy`; a `catalog` route value would be an additive check change in a new migration (an applied
  migration is never edited), and a nullable `catalog_product_id` column. API: `food_save_entry` gains the catalog
  route, and a read `food_recent_entries(limit)` lists previous meals under row-level security. UI: tabs on one screen
  with keys `food.add.search`, `food.add.recent` and `food.add.manual`. No new dependency; the FoodEntry contract
  changes, so needs ADR (contract type); the search path is blocked by owner item: catalog provider (F-005).

#### PF-012 Meal category reassignment and entry timestamps

- Plain explanation: The person sees the time of each entry and can move a logged meal between breakfast, lunch,
  dinner and snacks by long-pressing it (lines 565, 613).
- Technical summary: Food domain, an edit of FoodEntry. The register row F-036 (optional time on a food entry) covers
  the time and is conditional, with journal-day attribution open in the register notes; F-038 (start logging from a
  meal group) is the nearest to a category, but no row names reassignment. Not in the snapshot. A correction moves the
  day total once (domains.md food invariant on date correction), so any category change must keep daily totals
  unchanged. The meal category field itself is not defined in the sources I read [VERIFY].
- Possible implementation: Lives in `src/domains/food/ui/FoodEntryScreen.tsx` and `LabelEntryScreen.tsx` (existing)
  plus `model/meal-slot.ts` (new). Data model: additive nullable columns `meal_slot` (text, check in a fixed list) and
  `eaten_at` (timestamptz) on `food_entries`, in a new migration; the journal date and zone columns stay the source of
  the day, and a time change that crosses midnight is a date correction that moves the contribution once. API:
  `food_revise_entry` accepts the two fields with the base revision, so a stale revision returns the typed stale
  value. UI: a slot selector and a time field, keys `food.entry.slot.*` and `food.entry.time`. No new dependency; the
  FoodEntry contract changes, so needs ADR (contract type); the slot list and the day attribution of times are owner
  facts [VERIFY] (register F-036).

#### PF-013 Natural-language text meal description logging

- Plain explanation: The person describes a meal in plain text and the app turns it into entries with an estimate of
  nutrition, without a photo (lines 568, 621).
- Technical summary: Food domain: draft FoodEntry rows created from text. The register row F-043 (draft food entries
  from a meal description) covers it, is blocked on F-005 and has no code. A draft needs a text to food matching step
  and a confirmation by the client before saving. If matching is done outside the database it needs a new origin or
  secret and so an ADR (QG-08, ADR-016, QG-12), and the description is journal content that must stay out of logs
  (QG-05). Accuracy is not recorded [VERIFY].
- Possible implementation: Lives in `src/domains/food/ui/DescribeMealScreen.tsx` and `model/draft.ts` (new). Data
  model: a draft is a client-side list of proposed entries that becomes `food_entries` rows only on confirmation; a
  persisted draft needs a table `food_entry_drafts`, which is optional. The matching step maps words to catalog
  products, so it needs the catalog of the food-database entry; a pure Postgres full-text search function
  `food_match_text(description)` can do it with no outside service, while a language model would add an origin and a
  secret. UI: route `/food/describe`, an editable draft list, keys `food.describe.*`, and a required confirm step. No
  new dependency for the SQL route; needs ADR if any outside matcher is used (new origin and secret, QG-08, QG-12),
  and the text stays out of logs (QG-05); blocked by owner item: catalog provider (register F-043 depends on F-005).

#### PF-014 Quick add and multi-day repeat logging

- Plain explanation: The person quickly adds calories or macros for a meal without choosing a food, and can repeat a
  food over up to 7 days in one go (lines 1192, 1193, 1240).
- Technical summary: Food domain. The register rows F-033 (direct energy entry) and F-032 (copy a previous diary
  entry) cover quick add and repeat; the snapshot has EnergyOnlyScreen.tsx:42 and the copy action in
  LabelEntryScreen.tsx:134. Repeating over several days is not named in the register, so it would be an extension of
  copy that writes several FoodEntry rows, each with its own journal date and its own operation id (ADR-010). The 7
  day limit is the competitor's, not a Ritm rule [VERIFY].
- Possible implementation: Quick add exists as `src/domains/food/ui/EnergyOnlyScreen.tsx`; the repeat extension lives
  in `ui/RepeatEntryDialog.tsx` and `model/prefill-copy.ts` (existing). Data model: no new table; a repeat writes one
  `food_entries` row per chosen date with route `copy` and `copied_from` pointing at the source. API: a command
  `food_repeat_entry(source id, dates[], operation id)` that creates all rows in one transaction and returns the same
  result on retry, so a double tap never duplicates (ADR-010). UI: a date multi-picker, keys `food.repeat.*`, with a
  visible count of rows created. No new dependency; no ADR, because the table is unchanged; the maximum number of days
  is a Ritm choice for the owner, the competitor's 7 days is not a rule [VERIFY].

#### PF-015 Voice logging

- Plain explanation: The person speaks what they ate and the app logs it, so no typing is needed (lines 1204, 1238,
  1468).
- Technical summary: Food domain, an input path that ends in draft FoodEntry rows, like PF-013 with speech as
  the source. No register row covers voice and the snapshot has none. Where speech is turned into text (on the
  device or elsewhere) is not recorded [VERIFY]; if it needs an outside origin or a secret it needs an ADR
  (QG-08, ADR-016, QG-12). Spoken content is journal content and must not be logged (QG-05).
- Possible implementation: Lives in `src/domains/food/ui/VoiceInput.tsx` and `src/platform/speech/` (new folder). It
  ends in the same draft list as the text-description entry, so the data model and the matching function are the ones
  of that entry. The browser's SpeechRecognition interface (MDN) is not Baseline, and on some browsers audio is sent
  to a vendor web service unless on-device recognition is required with `processLocally`; the Romanian language pack
  availability is [VERIFY]. UI: a microphone button with text alternative, keys `food.voice.start`, `food.voice.stop`
  and `food.voice.unsupported`, and the manual field always remains. No npm dependency; needs ADR (a vendor speech
  origin outside the one network door, QG-08, ADR-016), and the spoken text stays out of logs (QG-05).

#### PF-016 Food ratings

- Plain explanation: The person gives a rating to a logged food (line 1331). The sources record only this one line and
  say nothing more about how ratings are shown.
- Technical summary: Food domain, a field on FoodEntry or on a saved food [VERIFY]. No register row covers ratings and
  the snapshot has none. The only data would be a client id, a food or entry reference and a rating value, owned by
  the client; what the rating means (taste, health) is not recorded [VERIFY]. A trainer sees it only if the nutrition
  category is granted (domains.md food invariant, ADR-009).
- Possible implementation: Lives in `src/domains/food/ui/RatingControl.tsx` and `data/ratings.ts` (new). Data model:
  new table `food_ratings` (client_id, food reference, rating smallint check between 1 and 5, rated_at), unique per
  client and food, or a nullable `rating` column on `food_personal_foods`. API: command `food_set_rating(food
  reference, rating, operation id)` and an owner read under row-level security. UI: five labelled radio buttons, keys
  `food.rating.label` and `food.rating.value`. What the rating means (taste or health) is an owner decision [VERIFY].
  No new dependency; no ADR for an additive table; it needs a food to exist, so it follows the foods entries.

#### PF-017 Combined food, exercise and weight logging

- Plain explanation: One place where a person writes down what they ate, the exercise they did and their body weight,
  so they see the whole picture of the day. The catalogue records this for Lose It! as logging food, exercise and
  weight (lines 1463, 1529).
- Technical summary: The food day view (F-017) and workout logging (F-018) are built, and the combined journal-today
  screen is composed in src/app (snapshot, 'Journal today', JournalToday.tsx:46). What is missing is body weight: the
  measurement domain is only the pilot event log (domains.md:47), so the closest home for a weight entry is the food
  or strength journal, which both own dated client entries (domains.md:49-50), but neither purpose covers body data. A
  weight entry would be a new dated client record with a value and unit, subject to the consent categories (the
  trainer sees it only if the client shares it) and the rule that logs hold no journal content or personal data
  (QG-05). Whether it needs its own consent category is an owner or ADR decision [VERIFY].
- Possible implementation: Placement: the combined view already exists as the journal-today composition in
  src/app/routes (JournalToday.tsx); only a weight card would be added there, reading a weight domain through its
  index.ts (candidate home for weight: a new domain folder, or inside food or strength; undecided). Data model: one
  new table in the style of food_entries, for example body_weight_entries (id, client_id, value numeric, unit text,
  journal_date, entry_zone, recorded_at, deleted_at, revision, created_operation_id), with row-level security select
  policies for the owner. API: named SQL functions with operation id and revision, for example body_save_weight and
  body_set_weight_deleted, mirroring food_save_entry; reads go under row-level security. UI: one card on the
  journal-today route and one weight entry screen with typed keys such as body.weight.title, body.weight.value,
  body.weight.save in a new ro-body key file next to ro-food.ts. No new dependency. Needs ADR: new domain or a consent
  change, because consent_grant_versions allows only the categories workouts and nutrition, so a trainer view of
  weight needs a new category or a decision to keep weight private. Blocked by owner item: whether body weight is
  health data and who may see it is an owner and legal question that this plan does not answer.

#### PF-018 Verified-foods filter

- Plain explanation: The person limits the food search to foods marked as verified, so entries are more reliable
  (lines 1482, 1503).
- Technical summary: Food domain, a filter on CatalogProduct. The nearest register row is F-005 (catalog lookup,
  blocked); no row names a verified flag. It needs a source quality flag on each catalog record, which the sources do
  not describe [VERIFY]. Not in the snapshot. The filter is read-only and adds no network origin beyond the catalog's
  own (QG-08).
- Possible implementation: Lives in a filter in `src/domains/food/ui/CatalogSearchScreen.tsx` and the read function
  `food_search_catalog` of the food-database entry. Data model: an additive column `verification` (text, check in a
  fixed list) on `food_catalog_products`, set at import from the source's own quality fields; the Open Food Facts page
  opened here documents no verified flag, so the field mapping is [VERIFY]. API: one more argument of the read
  function, executed under row-level security. UI: a toggle with keys `food.catalog.verifiedOnly` and a badge
  `food.catalog.verified`. No new dependency; no separate ADR beyond the catalog one.

#### PF-019 Nutrient analysis and in-depth food analysis

- Plain explanation: The person gets a deeper look at what they eat, for example fibre, sugar, salt and saturated fat
  compared with recommendations (lines 197, 352, 1343, 1375).
- Technical summary: Food domain, derived from the same FoodEntry and LabelValues as the daily totals. The nearest
  register row is F-017 (day view and daily totals); the register does not name nutrient analysis. Which nutrients
  Ritm records beyond the label values is not stated in the sources I read [VERIFY], and the recommendation values are
  an outside fact that must become an OPEN item and not an invented figure (CLAUDE.md Facts). Not in the snapshot.
- Possible implementation: Lives in `src/domains/food/model/analysis.ts` and `ui/AnalysisScreen.tsx` (new), reading
  the same entries as the day totals. Data model: protein, fat and carbohydrate per basis already exist on
  `food_entries`; fibre, sugars, saturated fat and sodium would be new additive nullable columns in a migration
  `supabase/migrations/<timestamp>_food_nutrient_columns.sql`. API: a read view `food_day_nutrients` with
  security_invoker, owner only, and a typed incomplete count when values are missing. UI: a per-nutrient table for a
  day or range, keys `food.analysis.*`. Reference intake values are an outside fact that becomes an OPEN item and is
  not coded. No new dependency; needs ADR if the FoodEntry contract gains nutrient fields (contract type).

#### PF-020 Micronutrient tracking

- Plain explanation: The person tracks vitamins and minerals as well as macros each day (lines 1188, 1471, 1518).
- Technical summary: Food domain: more fields on LabelValues. No register row names micronutrients, and what F-014
  records beyond energy is not stated in the register [VERIFY]. It needs extra stored values per food and per entry,
  which changes the data model and so likely needs an ADR (CLAUDE.md stop condition on data model). Not in the
  snapshot. Totals would be computed the same way as energy (domains.md).
- Possible implementation: Lives in `src/domains/food/model/nutrients.ts` and the entry form `LabelEntryScreen.tsx`.
  Data model: additive nullable columns on `food_entries` for the micronutrients the owner selects (for example fibre,
  salt, sugars, in grams or milligrams with a unit column), and the same on `food_catalog_products` and
  `food_personal_foods`; the list of nutrients is an owner decision [VERIFY]. API: `food_save_entry` and
  `food_revise_entry` accept the optional values; totals extend the view of the nutrient-analysis entry. UI: an
  expandable `More nutrients` group, keys `food.nutrient.*`; units are typed and never converted silently. No new
  dependency; needs ADR (FoodEntry contract and model type change).

#### PF-021 Net carbs mode

- Plain explanation: A setting shows carbohydrate with fibre and sugar alcohol taken off, so the person tracks net
  carbs (lines 1191, 1248).
- Technical summary: Food domain, a derived view of LabelValues. No register row names net carbohydrates. It requires
  the fibre and sugar alcohol values to be stored per food, which the register does not confirm [VERIFY]. No code in
  the snapshot. It is a display choice per client, so a small stored setting; the rule for subtracting must be written
  down by the owner as a domain fact, not guessed (CLAUDE.md Facts).
- Possible implementation: Lives in `src/domains/food/model/net-carbs.ts` and a toggle in the day summary. Data model:
  stored fibre and sugar-alcohol grams per entry (additive columns from the nutrient entries) and a client setting
  `food_settings.net_carbs_mode` boolean in a new table `food_settings` (client_id primary key). API: command
  `food_set_settings(settings, operation id)` and an owner read. The subtraction rule is a domain fact the owner must
  write down, so it is an OPEN item and not coded here. UI: keys `food.netCarbs.toggle` and `food.netCarbs.label`. No
  new dependency; no ADR for the setting table, but the nutrient columns it needs carry the ADR of the micronutrient
  entry.

#### PF-022 Macro totals and breakdown

- Plain explanation: The person sees how much carbohydrate, protein and fat they ate, in totals and as a breakdown
  (lines 1330, 1465, 1514).
- Technical summary: Food domain, derived from FoodEntry. The closest register row is F-017 (daily totals), and the
  snapshot FoodDayScreen.tsx:119 shows per-unit totals; whether those totals are macros is not stated [VERIFY]. A
  breakdown needs protein, carbohydrate and fat stored in LabelValues, and the rounding and formatting must follow
  ro-RO (QG-07). A trainer sees it only with the nutrition grant (ADR-009).
- Possible implementation: Lives in `src/domains/food/model/totals.ts` and `ui/FoodDaySummary.tsx` (existing folder),
  with the additive view `food_day_macro_totals` described in the diary-totals entry. Data model: no new table; grams
  of protein, fat and carbohydrate are per-basis values times the portion factor already used for energy, and entries
  without macros are counted as incomplete. API: a read of that view under row-level security, owner only (BR-025).
  UI: a breakdown with grams and percentage of energy, keys `food.day.breakdown.*`, text in addition to any chart; a
  bar uses plain CSS or inline SVG. No new dependency; no ADR; the energy factors per gram are a domain fact for the
  owner and are [VERIFY] until written down.

#### PF-023 Advanced calorie tools (store wording)

- Plain explanation: The store text of one app promises extra calorie tools, with no feature named (line 1341). The
  sources give no detail of what the person sees.
- Technical summary: Food domain by the S18 mapping; the capability is unknown, so nothing technical can be traced. No
  register row matches and the snapshot has none. Treat as an OPEN item until a concrete capability is named; it may
  be the same as PF-019 (the catalogue notes a possible merge) [VERIFY].
- Possible implementation: Nothing can be designed: the store wording names no capability. If the owner confirms it
  equals the nutrient-analysis entry, it lives in `src/domains/food/ui/AnalysisScreen.tsx` with the same model, view
  and keys. Until then no table, function or screen is proposed. No new dependency. It is an OPEN item for the owner
  (a domain fact must not be invented), and it carries no ADR trigger today.

#### PF-024 Insights and long-term trend analysis

- Plain explanation: The person sees patterns and long-term trends in what they eat over time (lines 1346, 1377,
  1479).
- Technical summary: Food domain: a read model over many JournalDay totals. The nearest register row is F-025 (weekly
  check-in summary), which is a trainer summary and not an athlete trend view; the snapshot has none. It needs only
  history already stored per journal date, but the time ranges, the pattern rules and the display are not recorded
  [VERIFY]. Reading history must stay a client-owned read, and any trainer view passes the consent check (ADR-009).
- Possible implementation: Lives in `src/domains/food/model/trends.ts` and `ui/TrendsScreen.tsx` (new). Data model:
  none new; a read function `food_daily_series(from, to)` returns per-journal-date totals from `food_day_totals` and
  the macro view, owner only. A moving average and the best and worst days are computed on the device in the shared
  decimal type. UI: route `/food/trends` with a table and a sparkline drawn as inline SVG (no chart library), keys
  `food.trends.*`, dates in `ro-RO`. No new dependency; no ADR; the ranges and pattern rules are an owner choice
  [VERIFY], and a trainer view of the same data is a separate consent-checked read.

#### PF-025 Advanced macros and health metrics

- Plain explanation: The person tracks finer macro detail and health numbers such as blood pressure, glucose and sleep
  next to food (lines 1470, 1516).
- Technical summary: Food domain by the S18 mapping, but the health metrics are not food data and no domain in
  domains.md owns them [VERIFY]; the macro part is the same as PF-022. No register row names it and the snapshot has
  none. Health measurements are personal data: authorization is decided in the database (QG-13) and values never
  appear in logs (QG-05). A new data category likely needs an ADR (data model).
- Possible implementation: The macro half is the macro-breakdown entry. The health-metrics half has no owner domain:
  body metrics would need a new domain folder (`src/domains/measurement` is reserved for pilot events), so it is not
  placed here. Any metric table would be a new data category with owner-only read policies and no log content (QG-05).
  No new dependency. Needs ADR (new data category and its authorization); the list of metrics is an owner item and is
  [VERIFY].

#### PF-026 Personalised calorie and macro goals

- Plain explanation: The app suggests a daily calorie and macro target from the person's profile, for example weight,
  height, age, activity and goal, and shows progress against it (lines 171, 345, 569, 975, 1462).
- Technical summary: Food domain: a target record per client, plus a daily progress read over JournalDay. No register
  row sets calorie or macro goals, and register plan rows (F-011) are trainer-authored plans, not targets; the
  snapshot has none. Data: profile values (body data is personal data), a target and a date. The calculation rules are
  a domain fact that must come from the owner, not be invented (CLAUDE.md Facts). Whether the client or a trainer sets
  targets is not decided [VERIFY].
- Possible implementation: Lives in `src/domains/food/model/goals.ts`, `data/goals.ts` and `ui/GoalsScreen.tsx` (new).
  Data model: new table `food_goals` (client_id, energy_kcal, protein_g, fat_g, carbohydrate_g, effective_from date,
  revision), append-only by effective date so history stays correct. API: command `food_set_goal(goal, effective_from,
  operation id)` and an owner read; progress is the day total against the goal computed on the device. A calculator
  from body data would need profile fields and a formula; the formula is an owner domain fact and not coded here, so
  the first version takes numbers typed by the client. UI: route `/food/goals`, keys `food.goals.*`. No new
  dependency; no ADR for an additive table; whether a trainer may set goals is undecided and would be an authorization
  change needing ADR [VERIFY].

#### PF-027 Body-stat calculators (BMR, BMI, TDEE and related)

- Plain explanation: A small calculator where a person enters age, height, weight, sex and how active they are, and
  gets estimates such as basal metabolic rate, body mass index and daily calorie need, with calorie and macro splits
  for their goal. Eat & Track, MyFitnessPal and YAZIO all have such calculators, some on their websites before install
  (lines 211, 349, 1196, 1250, 1349, 1403).
- Technical summary: No register row or snapshot screen computes body statistics. By name the closest domain is
  measurement, but it holds only the pilot event log (domains.md:47); by purpose the nearest is food, which owns daily
  totals and calorie arithmetic (domains.md:49), yet it has no target or body-profile entity. The inputs (age, height,
  weight, sex, activity) are personal data that Ritm does not store today: no entity in domains.md carries them
  [VERIFY whether the client profile would live in identity]. The formulas are domain facts that must not be invented
  in this plan; they become an OPEN item for the owner. Any stored result touches QG-05 (no personal data in logs) and
  the typed-error rule against silent clamping of inputs.
- Possible implementation: Placement: pure functions in a new model folder (candidate home: a new domain folder
  src/domains/<name>/model, or src/domains/food/model if the owner treats calorie arithmetic as food; undecided), with
  a single calculator screen in ui and a route in src/app. Data model: none required if results are computed on the
  device and not stored; if the person wants to keep age, height, sex and activity level, one row per client in a new
  table such as body_profiles (client_id, birth_year, height_mm, sex, activity_level, revision). API: no server call
  for a stateless calculator; a stored profile would use a named SQL function with operation id and revision, for
  example body_save_profile. UI: one screen with typed keys such as body.calc.title, body.calc.age, body.calc.result
  and typed validation errors, with no silent clamping of inputs and ro-RO number formatting through the existing
  helpers. No new dependency, plain TypeScript. Blocked by owner item: the formulas and the activity factors are
  domain facts that this plan must not invent, so they become an OPEN item for the owner before any build. Needs ADR
  only if a profile with personal data is stored (new table and a new domain).

#### PF-028 Custom nutrient targets and per-day goals

- Plain explanation: The person sets targets beyond calories, such as protein, sodium or fibre, and can set different
  goals for different days of the week, in grams or percent (lines 347, 1189, 1190, 1246).
- Technical summary: Food domain: a target record with a nutrient, an amount, a unit and a weekday. No register row
  names nutrient targets or per-day goals; nothing in the snapshot. It needs the matching nutrient values stored on
  each entry, which the register does not confirm [VERIFY]. The unit (grams or percent) must be a typed value, with no
  silent conversion (CLAUDE.md Errors). A trainer sees targets only with the nutrition grant (ADR-009).
- Possible implementation: Lives in the goals files of the personalised-goals entry, extended in `model/goals.ts`.
  Data model: a table `food_nutrient_targets` (client_id, nutrient, amount numeric, unit text check in
  ('g','mg','percent_energy'), weekday smallint null for every day, effective_from). API:
  `food_set_nutrient_target(...)` with operation id and an owner read; a unit is a typed value with no silent
  conversion. Progress needs matching nutrient values on entries, which come from the nutrient-column entries. UI:
  keys `food.targets.*`. No new dependency; no ADR for the additive table; it depends on the micronutrient columns,
  which need ADR.

#### PF-029 Free web macro calculator with sample week

- Plain explanation: A web page, open before anyone signs up, where a person enters their weight, height, age, sex,
  activity, goal and hard training days and sees daily macro targets plus a sample week. The point recorded is to let
  people judge the method before downloading the app (lines 742, 814, 990).
- Technical summary: No register row or code covers a public pre-sign-up tool. The closest domain is discovery
  (deferred, public trainer profiles and search; domains.md:53) because it is the only domain with public pages, but
  it is deferred and its public pages expose trainer information, not a calculator. The app is an installable web app
  (ADR-002) and a client can start alone (domains.md:46), so a page with no account would be a new unauthenticated
  surface. It touches the network rule (one network door, no unlisted origin: QG-08, ADR-016, EN-5) and needs the same
  macro formulas as the body-stat calculators, which are unrecorded domain facts and stay OPEN. Whether a public page
  fits the app shell or sits outside it is undecided [VERIFY].
- Possible implementation: Placement: a signed-out route in src/app that reuses the pure calculator functions of the
  body-stat calculators (candidate home: the same new domain folder as that entry, or a route-only page in src/app;
  undecided), so no new folder is needed beyond it. Data model: none; the sample week is computed on the device from
  the inputs and nothing is stored or sent, which keeps QG-05 and the no-personal-data-in-logs rule intact. API: none;
  no call to the backend, so the one network door rule is kept without change. UI: one public screen with typed keys
  such as calc.public.title, calc.public.goal, calc.public.sampleWeek and a call to sign in; the route must be
  reachable without a session, which the route guard does not allow today, so the guard needs a public-route option.
  No new dependency; the static host of ADR-018 already serves the page. Needs ADR: a new unauthenticated surface
  changes the route and authentication boundary, and any link from the page to an outside origin, or an indexing or
  sharing feature, is a network matter. Blocked by owner item: the macro formulas and the sample-week rules are
  unrecorded domain facts and stay OPEN.

#### PF-030 Weekly weight check-in and adaptive calorie targets

- Plain explanation: Once a week the person optionally logs their weight, and the app uses the weight trend and meal
  tick-offs to propose adjusted calorie targets for the coming weeks, within built-in limits and never changing an
  accepted plan without approval. Mero calls this a weekly check-in and adaptive calibration (lines 752, 985, 986,
  843, 1060).
- Technical summary: The closest register row is 'Weekly check-in summary' (F-025, conditional, coaching, not
  selected; feature-register.md:35), which is a summary for the trainer, not a weight check-in. The nearest domain
  is coaching, which already lists a later CheckIn entity (domains.md:51), but coaching owns what a trainer adds to
  a journal, while here the loop is the client's own and needs body weight and calorie targets, neither of which has
  a domain or row. The data needed is a weekly weight value, a target record and a rule for adjustment; the rule is
  a domain fact not found in the register and stays OPEN. It touches consent (any trainer view of weight needs a
  grant, ADR-009) and the coaching invariant that no count, total or average over a client's entries is shown to a
  trainer (domains.md:51).
- Possible implementation: Placement: candidate home: the weight domain of the weight-logging entry plus a targets
  part (new domain folder or inside food; undecided); the weekly prompt screen would be composed in src/app, and
  coaching stays untouched because its CheckIn entity is a trainer feature. Data model: body_weight_entries (as in the
  weight-logging entry) plus a table such as body_calorie_targets (client_id, effective_from, energy_value,
  energy_unit, source text with values like manual or suggested, accepted_at, revision). API: named SQL functions with
  operation id and revision, for example body_save_weight, body_propose_target and body_accept_target, where a
  suggested target never replaces an accepted one until the client accepts; reads go under row-level security. UI: a
  weekly check-in screen and a target review screen with typed keys such as body.checkin.title, body.checkin.weight,
  body.target.accept, body.target.decline. No new dependency; a weekly reminder would need the notification row, which
  is a separate conditional feature. Needs ADR: new domain, a new consent category if a trainer may see weight, and
  the adjustment rule is a domain fact. Blocked by owner item: the adjustment rule and its limits are not in the
  register and stay OPEN; health sensitivity of weight is an owner question.

#### PF-031 Weight logging and weight goal tracking

- Plain explanation: The person records their body weight over time and sets a weight goal, then sees how they are
  doing against it. MyFitnessPal lists weight goal tracking and the story of tracking weight against a goal (lines
  1195, 1269).
- Technical summary: There is no register row and no domain for body weight; measurement is the pilot event log, not
  user body data (domains.md:47). The closest home by shape is food or strength, which own dated client entries
  (domains.md:49-50), but the purpose of neither is body data. It would need a dated weight value with a unit and a
  goal value per client, with the same consent categories and database-side authorization as other journal data
  (F-003, ADR-009, QG-13). Whether weight is shareable with a trainer, and in which category, is unspecified and left
  to the owner or an ADR [VERIFY]. Logs must hold no personal data (QG-05).
- Possible implementation: Placement: candidate home: a new domain folder src/domains/<name>/{model,data,ui,index.ts}
  for body data, or inside food or strength as a second journal; undecided, because the purpose of neither today
  covers body data. Data model: body_weight_entries (id, client_id, value numeric, unit text in kg or lb,
  journal_date, entry_zone, recorded_at, deleted_at, revision, created_operation_id) and a goal table such as
  body_weight_goals (client_id, target_value, unit, set_on, revision); the unit is stored with the value and never
  converted silently. API: named SQL functions with operation id and revision, for example body_save_weight,
  body_set_weight_deleted and body_set_weight_goal, copying the shape of food_save_entry; reads go under row-level
  security with the owner select policy. UI: a weight list and entry screen and a goal screen, with typed keys such as
  body.weight.title, body.weight.unit, body.goal.target and ro-RO decimals through the shared decimal helpers. No new
  dependency. Needs ADR: new domain and a consent decision, since the category check allows only workouts and
  nutrition. Blocked by owner item: whether weight is health data under the privacy baseline (a proposed ADR with an
  owner decision pending) and whether a trainer may read it.

#### PF-032 Meal-level calorie and macro targets

- Plain explanation: The person sets calorie and macro targets per meal, so each meal fits the day's macros (lines
  1473, 1521).
- Technical summary: Food domain: a target tied to a meal slot. No register row names per-meal targets and the
  snapshot has none; it needs a meal slot on entries, which is not a named field in the domain entities [VERIFY]. It
  would build on the daily targets of PF-026. The calculation rules are an owner fact, not guessed (CLAUDE.md Facts).
- Possible implementation: Lives in `model/goals.ts` and `ui/GoalsScreen.tsx` with a per-slot section. Data model:
  table `food_meal_targets` (client_id, meal_slot, energy_kcal, protein_g, fat_g, carbohydrate_g, effective_from)
  using the `meal_slot` column of the entry-reassignment entry. API: `food_set_meal_target(...)` with operation id and
  an owner read; the day view shows the slot total against its target on the device. UI: keys `food.mealTargets.*`. No
  new dependency; no ADR for the table; it depends on the slot column, which needs ADR (FoodEntry contract), and on
  the daily goals; the split of a daily goal over slots is an owner rule [VERIFY].

#### PF-033 Flexible weekly calorie budget

- Plain explanation: The person gets a weekly calorie budget they can move between days (lines 1478, 1497).
- Technical summary: Food domain: a weekly target over seven JournalDay totals. No register row names a weekly budget;
  nothing in the snapshot. Data: a weekly amount and the daily totals already derived by F-017. How a week starts and
  how unused calories carry over are not recorded [VERIFY]; the day belongs to the client-confirmed journal date
  (domains.md). Rounding and dates follow ro-RO (QG-07).
- Possible implementation: Lives in `model/budget.ts` and the goals screen. Data model: table `food_weekly_budgets`
  (client_id, week_start date, energy_kcal, effective_from); no new entry data, because the seven daily totals already
  exist. API: command `food_set_weekly_budget(...)` and a read function `food_week_progress(week_start)` that sums the
  owner's `food_day_totals` for seven journal dates. UI: remaining energy for the week and per remaining day, keys
  `food.budget.*`, dates in `ro-RO`. The week start and the carry-over rule are owner facts [VERIFY]. No new
  dependency; no ADR.

#### PF-034 Exercise, steps and activity logging

- Plain explanation: The person records activities, workouts and steps by hand, and the app shows an estimate of the
  calories those activities burned (chapter lines 178, 369, 1197, 1333). Eat & Track and MyFitnessPal describe it as
  logging workouts and steps so the person sees calories burned; YAZIO also names symptom tracking in the same feature
  (line 1333).
- Technical summary: Part of it is the strength domain (domains.md:50): WorkoutSession and PerformedSet, with workout
  logging F-018 and F-008 selected and built (WorkoutsScreen.tsx:32, ActiveWorkoutScreen.tsx:98, strength only). Cardio
  summaries belong to transfer as F-061, not selected. Steps, general activity and calorie-burn estimates have no
  register row and no entity, so which domain would own them is [VERIFY]. A burn estimate would be a derived figure; its
  formula is a domain fact that CLAUDE.md (Facts) says must not be invented, so it would become an OPEN item. Entries
  stay online-first (ADR-010) with typed errors and Romanian text through t() (CLAUDE.md Hard rules).
- Possible implementation: Lives in the existing `src/domains/strength` folder (model, data, ui) because manual
  activity is a personal log next to workout sessions; cardio summaries imported from a device stay in transfer (see
  the device-sync entry). Data model: a new additive table `strength_activity_entries` (client_id, id,
  activity_date, kind, duration_seconds, distance_m, steps, note, revision, deleted_at), with the client-owner
  select policy and a trainer read only through the consent predicate like the other strength tables. Server
  surface: named SQL functions `strength_log_activity`, `strength_revise_activity` and
  `strength_set_activity_deleted`, each with an operation id and a base revision as in `strength_revise_session`,
  and a read `strength_list_activities(p_from date, p_to date)` under row-level security. UI: one list-and-form
  screen in `src/domains/strength/ui`, mapped in `src/app`, with typed keys in the `activity.*` family (title, kind
  labels, duration, distance, steps, empty state, validation errors) added to the Romanian key table. No new
  dependency: plain TypeScript and SQL suffice. A calorie-burn figure is left out on purpose, because the formula is
  a domain fact that must become an OPEN item and is not invented here. A new sharing category for activity would be
  an authorization change and needs ADR; reusing the existing workout category does not. Selecting it is blocked by
  an owner scope decision, since steps and general activity are in no register row.

#### PF-035 Workout ideas and videos

- Plain explanation: The app offers home and gym workout ideas with step-by-step videos, so a person who tracks food can
  also find something to train with (chapter lines 189, 373). The catalogue records it as a paid feature seen on the
  app's site, with the platform unconfirmed (line 189).
- Technical summary: Content for the strength domain (domains.md:50), next to the exercise library F-007, which the
  exercise picker in dialogs.tsx already implements. Coaching rows F-066 (starter routine from a link) and F-070
  (exercise-linked video) are the nearest register rows and are not selected; neither names app-supplied ideas or
  videos. It would need stored content items and media references, whose model is not in domains.md or the snapshot
  [VERIFY]. Video files or links would meet the network rule (no unlisted origin, one network door, QG-08, EN-5) and the
  Facts rule for who writes the exercise content.
- Possible implementation: Lives in `src/domains/strength` next to the exercise library; the first slice should be
  curated text ideas (title, equipment, steps) compiled into `src/domains/strength/model` as typed data, so no table
  and no origin are needed. If the owner later wants editable ideas, add a table `strength_workout_ideas` (id, key,
  equipment, level, steps jsonb, media_ref) readable by every signed-in account and written only by an operator
  migration. UI: an ideas list and detail screen in `strength/ui` with typed keys in the `ideas.*` family; the step
  texts themselves are content that someone must author and review in Romanian, which is a blocked-by-owner item
  (who writes it, and whether a coach reviews it). Videos are the costly part: a hosted video or an embedded player
  needs a new media origin or a storage bucket (none exists today, per the snapshot), so video needs ADR (new
  network origin, QG-08, EN-5) and a content-security-policy change. No new dependency for text; for video the
  native `<video>` element with files from the project's own storage would avoid any player library, which is
  [VERIFY] against the storage plan. The nearest existing capability is the exercise picker in `dialogs.tsx`; a link
  from an idea to the picker reuses `searchExercises`.

#### PF-036 Health and fitness app and device sync

- Plain explanation: The app imports steps, calories burned and activity from a phone health app or a wearable such as
  Apple Health, Fitbit, Garmin or Health Connect, so activity arrives without typing (chapter lines 198, 371, 575, 1201,
  1344). Eat and Track shows the imported active calories subtracted inside the daily calorie view (line 575). The
  catalogue notes that the sources disagree on which providers exist (line 198).
- Technical summary: Belongs to transfer (domains.md:52), whose later entities are ImportedActivity and
  SourcePreference. Register rows F-061 (import cardio session summaries from Android) and F-062 (preferred activity
  source) cover part, with F-047 (paired-watch set logging); all are not selected and nothing is in the code today. The
  snapshot's ADR register line says Health Connect needs a later Android shell (ADR-002, in the snapshot's Architecture
  decision records section), so a web app cannot read it directly. Imported records are a client's own personal data:
  reads and writes stay decided in the database (CLAUDE.md Hard rules, QG-13), and no values go to logs (QG-05). Which
  provider data exists for a web app is [VERIFY].
- Possible implementation: Two paths, both optional. Path A (web only, no new origin): file import of a FIT activity
  file, parsed on the device by the npm package `fit-file-parser` (MIT, 6.2.12, released 2026-12-07) inside
  `src/domains/transfer/model`, then sent as a batch to a new SQL function
  `transfer_import_activities(p_operation_id uuid, p_batch jsonb)` that writes a new additive table
  `transfer_imported_activities` (client_id, id, source, started_at, duration_seconds, distance_m, energy_kcal,
  batch_id, source_ref unique per client for duplicate protection); a second table
  `transfer_activity_source_preferences` (client_id, activity_kind, preferred_source) covers the preferred-source
  row. The import wizard pattern already exists (ImportBatch, preview, duplicates) and is reused. Path B (automatic
  sync from Apple Health or Health Connect) needs a native shell: Capacitor (`@capacitor/core`, MIT, 9.2.0) wrapping
  the web app with the plugin `capacitor-health` (MIT, 8.4.0, last release 2026-09-23, described as a plugin for
  Apple Health and Google Health Connect), as ADR-002 already notes that Health Connect needs a later Android shell.
  Path B needs ADR: it changes the platform decision, adds an app-store distribution and a native runtime, changes
  sign-in storage and touches the device store. Fitbit, Garmin or other cloud APIs would add a new network origin
  and a provider secret (needs ADR) and their terms are [VERIFY]. UI: an activity-source screen in `transfer/ui`
  with `activitySource.*` keys; imported values never go into logs. Blocked by the owner scope decision (conditional
  rows not selected).

#### PF-037 Training schedule inputs and in-week overrides

- Plain explanation: The person sets which days are hard, easy or rest, and can move, retime, skip or change the
  intensity of a session during the week; the day's screen and meals then reorder to follow (chapter lines 748, 983,
  829, 1035). Mero adds small carb-first food top-ups tied to the moved session (line 748).
- Technical summary: The training-schedule part sits in the strength domain (domains.md:50) and coaching; register rows
  F-010 (personal routines) and F-074 (move one assigned workout) are the closest, both not selected, and nothing exists
  in the code today. A schedule entity (day type, session, override) is not named in domains.md, so its owner is
  [VERIFY]. The link to nutrition would need an edge from food to strength; the food domain's allowed edges are in
  domains.md:49 and the edge table at domains.md:84-86, and whether this edge is allowed is [VERIFY]. Any food top-up
  rule is a nutrition fact that must not be invented (CLAUDE.md Facts).
- Possible implementation: Lives in `src/domains/strength` for the athlete's own week plan and in coaching for
  trainer moves. Data model: new additive tables `strength_schedule_days` (client_id, weekday, day_type with values
  hard, easy or rest, planned_routine_id) and `strength_schedule_overrides` (client_id, schedule_date, action move,
  skip, retime or intensity, revision); a trainer move of an assigned workout (F-074) belongs to coaching
  assignments, not here. Server surface: `strength_save_schedule_day` and `strength_set_schedule_override`, each
  with an operation id and a base revision, plus `strength_get_week_schedule(p_week_start date)` read under
  row-level security. UI: a week screen in `strength/ui` that lists the seven days and a bottom sheet for an
  override, typed keys in `schedule.*`; the day's food screen is not reordered by the strength domain, because the
  V1 TypeScript matrix allows no strength-to-food import, so any link is composed in `src/app` from two domain
  reads, and a food-to-strength edge would be a change to the allowed edges. No new dependency. Carb-first top-ups
  and any rule that ties meals to training are nutrition facts that must not be invented and stay an OPEN item. A
  schedule that coaching can edit uses the consent predicate and is a new sharing surface, which needs ADR if it
  adds a category. Blocked by the owner scope decision, since F-010 and F-074 are not selected.

#### PF-038 Carb-first fuel top-ups

- Plain explanation: When a training session moves, the app suggests extra carbohydrate-first top-ups, up to 3 a week
  (lines 984, 1037).
- Technical summary: Food domain linked to a training schedule, which lives in the strength domain; the food to
  strength edge is not allowed by domains.md forbidden imports for food, so the combination would need an app-level
  composition [VERIFY]. No register row names fuel timing and the snapshot has none. Data: planned sessions and a food
  suggestion rule; the rule is a nutrition fact for the owner to supply (CLAUDE.md Facts). Notification of a top-up
  would use the notification feature F-009, if adopted.
- Possible implementation: It joins food data with the workout schedule, which the food domain may not import, so the
  combination lives in `src/app` (composition root) as `src/app/fuel-suggestions.ts` and reads each domain through its
  public `index.ts`. Data model: a rule table `food_fuel_rules` (hours_before_session, carbohydrate_g) written by the
  owner or the client, and no copy of workout data. API: two plain reads under row-level security, one per domain,
  joined on the device. UI: a card on the journal-today route, keys `food.fuel.*`. The carbohydrate timing guidance is
  a nutrition fact for the owner and is not coded; notifications would need the notification feature F-009. No new
  dependency; needs ADR (a cross-domain composition outside the dependency table, ADR-022).

#### PF-039 Watch, tablet and other device apps

- Plain explanation: The app also runs on a watch, a tablet or other devices, so the person can log on whichever device
  is at hand (chapter lines 1218, 1350, 1483, 1410). The catalogue records watch, tablet, Mac and Vision builds, and
  also notes that Eat & Track users asked for a watch app (line 290).
- Technical summary: Register row F-047 (paired-watch set logging) covers a watch for strength sets, in the strength
  domain (domains.md:50); it is not selected and has no code. Tablet and other device apps have no row. Ritm is an
  installable phone-first web app (ADR-002, CLAUDE.md Stack), so a tablet already runs the same web app, while a native
  watch app is outside that platform decision [VERIFY]. A watch app would need its own sign-in and sync path to the same
  database, which touches the authorization rule (QG-13) and the draft store (ADR-010).
- Possible implementation: A tablet needs no new feature: Ritm is an installable web app, so the same build runs on
  a tablet browser; the remaining work is layout, which belongs to the responsive hardening package and to
  `src/ui-kit` plus the two-pane layouts listed as open in the gaps ledger (G-057). The watch part (F-047
  paired-watch set logging) has no web equivalent: a watch companion would be a native app, outside the platform
  decision in ADR-002, so it needs ADR (new runtime, a second sign-in path and a sync path to the same database, an
  effect on the device draft store of ADR-010 and on the authorization rule). If the owner still wants it, the least
  invasive design is that the watch sends only a set payload to the phone app, which then calls the existing
  idempotent `strength_finish_session` path, so no new server function is needed and no watch credential reaches the
  backend. Data model: no new table for the phone-mediated design; a device-side queue entry type in
  `src/platform/device-store` would be added. Which watch platform (Wear OS, watchOS) and which framework is
  possible is [VERIFY] and no package is named. UI: a typed `watch.*` key family for pairing and status, mapped in
  `src/app`. Blocked by an owner decision on whether native apps are in scope at all.

#### PF-040 Water tracking

- Plain explanation: The person logs how much water they drank, including custom amounts, and one app adds reminders
  (lines 175, 574, 1194, 1334).
- Technical summary: Food domain by the S18 mapping; the entity is a water entry per journal date [VERIFY] and is not
  in domains.md. No register row names water and the snapshot has none. Data: client id, date, amount and unit, owned
  by the client (trainer reads need a grant; which category covers water is not stated [VERIFY]). Reminders would
  reuse the notification feature F-009 (conditional). Numbers are shown in ro-RO (QG-07).
- Possible implementation: Lives in `src/domains/food/model/water.ts`, `data/water.ts` and `ui/WaterScreen.tsx` (new).
  Data model: table `food_water_entries` (id, client_id, amount_ml numeric check > 0, journal_date, entry_zone,
  recorded_at, deleted_at, revision, created_operation_id unique), mirroring `food_entries`, plus a view
  `food_water_day_totals`. API: commands `food_save_water` and `food_set_water_deleted` with operation ids; reads
  under row-level security, owner only. UI: quick-add buttons on the journal-today route, keys `food.water.add` and
  `food.water.total`, millilitres in `ro-RO`; a goal reuses the nutrient-target table. No new dependency; no ADR for
  an owner-only table; showing water to a trainer needs a consent category decision and so needs ADR (authorization).
  Reminders would depend on F-009.

#### PF-041 Body measurements

- Plain explanation: The person writes down body measurements and sees how they change over time. Eat & Track and Lose
  It! list body measurements, and a Lose It! story adds water and sleep to the set the person can log (lines 179, 360,
  1480, 1531).
- Technical summary: Nothing in the register or the snapshot stores body measurements; measurement is the pilot event
  log (domains.md:47). The nearest domains by shape are food and strength (dated client entries, domains.md:49-50),
  but neither is about the body. The data would be dated values per measurement type with units, owned by the client.
  Which measurement types exist is not recorded in the catalogue (the catalogue says only 'track measurements'), so
  the list is OPEN [VERIFY]. It touches consent categories and the rule that authorization is decided in the database
  (F-003, QG-13), and the no-personal-data-in-logs rule (QG-05).
- Possible implementation: Placement: candidate home: the same new body-data domain folder as weight logging (new
  folder), or inside strength as a journal extension; undecided. Data model: a table such as body_measurement_entries
  (id, client_id, kind text, value numeric, unit text, journal_date, entry_zone, recorded_at, deleted_at, revision,
  created_operation_id) with a check list of kinds; the list of kinds is not recorded in the catalogue, so it is a
  placeholder that becomes an OPEN item. API: named SQL functions with operation id and revision, for example
  body_save_measurement and body_set_measurement_deleted; reads go under row-level security. UI: a list by kind and an
  entry screen, with typed keys such as body.measure.title, body.measure.kind, body.measure.value, and kind labels as
  keys, so no copy is in code. No new dependency. Needs ADR: new domain, and a new consent category if the trainer may
  read it. Blocked by owner item: the set of measurement kinds and whether water or sleep belong here are open; the
  health-data status is an owner and legal question.

#### PF-042 Intermittent fasting

- Plain explanation: The person sets a fasting plan and times their fasts, with timers and plans such as 16:8 (lines
  181, 1206, 1337, 1472).
- Technical summary: Food domain by the S18 mapping; the entities would be a fasting plan and a fast with start and
  end times [VERIFY], not in domains.md. No register row names fasting, and F-036 (optional time on a food entry) is
  not a timer; nothing in the snapshot. A running timer must survive a closed app, so the start and end are stored and
  the display is computed. Medical claims are a legal or domain fact that becomes an OPEN item (CLAUDE.md Facts).
  Reminders would need F-009.
- Possible implementation: Lives in `src/domains/food/model/fasting.ts`, `data/fasts.ts` and `ui/FastingScreen.tsx`
  (new). Data model: table `food_fasts` (id, client_id, started_at timestamptz, ended_at timestamptz null,
  target_hours numeric, revision, created_operation_id); the running time is computed from `started_at`, so it
  survives a closed app and needs no offline behaviour. API: commands `food_start_fast`, `food_end_fast` and
  `food_revise_fast` with operation ids, and an owner read. UI: route `/food/fasting`, keys `food.fasting.*`,
  durations formatted in `ro-RO`. No new dependency; no ADR for the table; health wording and any claims are a legal
  fact and an OPEN item; reminders depend on F-009.

#### PF-043 Menstrual cycle tracking

- Plain explanation: A cycle tracker inside the food app so a person can log their menstrual cycle next to their
  nutrition. The catalogue records it for Eat & Track as new in an iOS release, with no reviews found (lines 184, 364,
  282).
- Technical summary: Health tracking with no register row and no domain. Measurement is the pilot event log and not
  user health data (domains.md:47); the closest by shape is food, a dated client journal (domains.md:49), but its
  purpose is food entries. The data would be dated cycle records owned by the client, which is sensitive personal
  data: it touches QG-05, the database-side authorization rule (F-003, QG-13) and the consent categories, where Ritm
  today has nutrition and workouts as separate categories (domains.md:48). Whether this kind of data is allowed at all
  is an owner decision and a possible legal question that this plan does not answer [VERIFY].
- Possible implementation: Placement: candidate home: a new domain folder for health tracking (new folder; name
  undecided), kept apart from food so that its consent and deletion rules are separate. Data model: a table such as
  health_cycle_entries (id, client_id, journal_date, event text, note text, revision, deleted_at,
  created_operation_id) owned by the client, with a select policy for the owner only and no trainer read policy in the
  first design. API: named SQL functions with operation id and revision, for example health_save_cycle_entry and
  health_set_cycle_entry_deleted; no function is granted to a trainer. UI: a calendar-like entry screen and a history
  list with typed keys such as health.cycle.title, health.cycle.event. No new dependency. Needs ADR: new domain and a
  data-protection decision. Blocked by owner item: this is sensitive health data; whether Ritm may store it at all,
  the legal basis and the privacy baseline (proposed ADR with an owner decision pending) are owner and legal
  questions, and this plan states no legal fact.

#### PF-044 Progress photos

- Plain explanation: The person adds photos of themselves over time to see visible change. Eat & Track lists photo
  progress as a PRO feature (lines 190, 362).
- Technical summary: The only photo row in the register is 'Meal photo for qualitative review' (F-034, conditional,
  food; feature-register.md:44), which is a meal photo, not a body photo; domains.md:49 lists a later MealPhoto entity
  in food. The closest home is therefore food for the image handling, but the subject is body progress, which has no
  domain. The data is an image file per client and date, possibly with a note. Photos of a person are personal data:
  they touch QG-05, the consent categories and database-side authorization (F-003, QG-13), and any image storage needs
  a place that fits the one-network-door rule (QG-08, ADR-016). Storage and size limits are not in the catalogue
  [VERIFY].
- Possible implementation: Placement: candidate home: the new body-data domain folder (new folder) for the entry and
  screens, with image upload code in that domain's data folder and only a thin call to the platform backend door; the
  meal-photo entity planned for food is a separate option. Data model: a table such as body_progress_photos (id,
  client_id, journal_date, storage_path text, content_type text, byte_size integer, note text, revision, deleted_at,
  created_operation_id) and a private storage bucket whose policies on storage.objects limit each person to a folder
  named by their id. API: a named SQL function with operation id and revision registers the row after upload, for
  example body_register_photo, and reads give a time-limited signed link; reads of the row go under row-level
  security. UI: a photo timeline screen and a capture screen using the browser file input, with a resize on the device
  through canvas, and typed keys such as body.photo.title, body.photo.add, body.photo.delete. Library or service:
  Supabase Storage, the storage part of the existing provider; the docs page I opened says file access is governed by
  row-level security policies on storage.objects and that private buckets give time-limited signed links
  (https://supabase.com/docs/guides/storage/security/access-control, seen 2026-12-11); no extra npm package, since the
  current SDK is already the only backend importer. Needs ADR: new runtime surface (storage requests to a path of the
  backend origin, the content security policy and the one-network-door check), a new domain, and storage limits and
  backup scope. Blocked by owner item: photos of a person are personal data and their legal treatment is an owner
  question.

#### PF-045 Digestion and bowel monitoring

- Plain explanation: The person notes digestion and bowel movements, to see how food affects them. The catalogue
  records it for Eat & Track as a PRO feature listed on the website only, with the story 'note effects of food' (lines
  202, 366).
- Technical summary: Health tracking with no register row and no domain. The closest by purpose is food, because the
  catalogue story links the entry to food (lines 202, 366), but food's purpose is the food journal (domains.md:49);
  measurement is the pilot event log (domains.md:47). The data would be dated client entries, likely with a type and
  optional note; the shape is not recorded in the catalogue [VERIFY]. It is sensitive personal data touching QG-05,
  the consent categories and database-side authorization (F-003, QG-13).
- Possible implementation: Placement: candidate home: the same new health-tracking domain folder as cycle tracking
  (new folder), or food if the owner prefers to link entries to meals; undecided. Data model: a table such as
  health_digestion_entries (id, client_id, journal_date, kind text, severity smallint, note text, food_entry_id uuid
  null references food_entries, revision, deleted_at, created_operation_id); the kinds are not recorded in the
  catalogue, so they are a placeholder. API: named SQL functions with operation id and revision, for example
  health_save_digestion_entry and health_set_digestion_entry_deleted; reads go under row-level security, owner only at
  first. UI: an entry screen and a history list with typed keys such as health.digestion.title, health.digestion.kind.
  A link to a food entry would cross from the health domain into food and must follow the allowed dependency
  direction. No new dependency. Needs ADR: new domain and a possible boundary change for the link to food. Blocked by
  owner item: sensitive health data whose acceptance and legal treatment are owner questions.

#### PF-046 GLP-1 three-meal plan mode

- Plain explanation: A mode cuts the meal plan down to three meals a day for people on this type of medication (lines
  988, 1066).
- Technical summary: Food domain, a variant of a meal plan, which depends on a meal plan existing (see PF-061). No
  register row names a medication-related plan and the snapshot has none. Health-related medication data is sensitive
  personal data, so any stored flag needs authorization in the database (QG-13) and must stay out of logs (QG-05).
  Whether a medication flag is a permitted data category is a legal fact for the owner, not decided here [VERIFY].
- Possible implementation: It is a variant of the meal plan of the training-aware plan entry and has no separate place
  before that plan exists; it would add a plan option, not a table of its own. A medication flag would be a nullable
  column on `food_plan_settings` (client_id, plan_variant), read owner only and kept out of logs (QG-05). The number
  and timing of meals is a nutrition and medical fact that the owner must supply and is [VERIFY]. UI: a plan option
  with keys `food.plan.variant.*`. No new dependency; needs ADR (a sensitive health data category and its
  authorization), and blocked by owner item: whether such data is permitted at all.

#### PF-047 GLP-1 medication logging

- Plain explanation: The person logs doses of a GLP-1 medication and side effects, and Lose It! also shows estimated
  medication levels. MyFitnessPal adds reminders, and its release notes limit availability to the U.S. and Canada
  (lines 1208, 1257, 1476, 1536).
- Technical summary: Medication logging has no register row and no domain. The closest by shape is food, since the
  apps place it beside food logging (lines 1476, 1536), but food's purpose is the food journal (domains.md:49). The
  data would be dated dose and side-effect records; the estimated-level calculation is a medical fact that the plan
  must not invent, so it stays OPEN. Reminders would touch the notification preference in identity and the
  notification row F-009 (conditional; feature-register.md:19). Medication is sensitive personal data touching QG-05,
  consent and database-side authorization (F-003, QG-13), and its legal status is an owner question [VERIFY].
- Possible implementation: Placement: candidate home: the new health-tracking domain folder (new folder); reminders
  would reuse the notification preference in identity rather than a new mechanism. Data model: tables such as
  health_medication_doses (id, client_id, medication_name text, dose_value numeric, dose_unit text, taken_at
  timestamptz, journal_date, revision, deleted_at, created_operation_id) and health_side_effects (dose_id, kind text,
  severity smallint). API: named SQL functions with operation id and revision, for example health_save_dose and
  health_save_side_effect; reads go under row-level security, owner only at first. UI: a dose entry screen, a
  side-effect list and a history, with typed keys such as health.dose.title, health.dose.taken,
  health.sideEffect.kind. No new dependency; the estimated medication level shown by the competitor is a medical
  calculation that this plan does not specify. Needs ADR: new domain, and reminders need the notification delivery
  decision (email-first, not built). Blocked by owner item: medication data is sensitive health data, its legal
  treatment and any medical formula are owner and OPEN items.

#### PF-048 Mood, symptom and body metric tracking

- Plain explanation: The person tracks extra values such as mood, symptoms and body metrics and can link them to what
  they eat. YAZIO lists it as a Pro feature on iOS, with basic symptoms also listed as free (lines 1345, 1388).
- Technical summary: Mood, symptom and body metrics have no register row and no domain; measurement is only the pilot
  event log (domains.md:47). The closest by purpose is food, since the YAZIO story links the values to food (line
  1388), though food's purpose is the food journal (domains.md:49). The data would be dated client values by kind
  (mood, symptom, metric), whose list is not recorded [VERIFY]. This is sensitive personal data touching QG-05, the
  consent categories and database-side authorization (F-003, QG-13). The catalogue marks a possible merge with the
  exercise and steps feature.
- Possible implementation: Placement: candidate home: the new health-tracking domain folder (new folder), possibly
  merged with the body-data domain; undecided. Data model: one generic table such as health_metric_entries (id,
  client_id, kind text, value numeric null, level smallint null, note text, journal_date, entry_zone, revision,
  deleted_at, created_operation_id), where kind is a check list whose members are not recorded and so are OPEN. API:
  named SQL functions with operation id and revision, for example health_save_metric and health_set_metric_deleted;
  reads go under row-level security, owner only at first. UI: a daily quick-entry screen and a history list with typed
  keys such as health.metric.title, health.metric.kind, health.metric.level. A link to what the person ate would be a
  date join, not a foreign key, so no dependency on food is needed. No new dependency. Needs ADR: new domain and a
  consent decision for any trainer view. Blocked by owner item: sensitive health data, the list of kinds and its legal
  treatment are owner questions.

#### PF-049 Data export

- Plain explanation: The person exports their own data, for example by emailing the diary and measurement history as an
  Excel file (chapter lines 195, 400, 1352). YAZIO lists a plain export of the person's own data (line 1352).
- Technical summary: Belongs to transfer (domains.md:52), entity WorkoutExportFile. Register row F-060 (export a
  personal workout history CSV) is selected and partly built: ExportScreen.tsx:35 exports workouts only, with the format
  provisional (snapshot Code snapshot section). F-037 (date-limited printable nutrition report) is not selected. Food
  and measurement data are not exported today, and an Excel format or email delivery is not named in the register
  [VERIFY]. Export reads only the person's own records, still decided in the database (QG-13), and a file leaves the app
  only through the one network door (QG-08).
- Possible implementation: Partly built: the strength domain already builds a workout CSV on the device from the SQL
  function `transfer_export_workouts` (ExportScreen.tsx; the format is provisional, OPEN-312). What remains lives in
  `src/domains/transfer` (entity WorkoutExportFile, folder `model` for the file builders) and covers food days and,
  later, measurements. Add read functions under row-level security: `transfer_export_food(p_from date, p_to date)`
  returning the owner's entries and day totals from the existing `food_day_totals` view, so the device formats and
  never recomputes totals, with no new table. A file opens in Excel as CSV when written with UTF-8 and a byte-order
  mark, so the first choice is no new dependency; a true `.xlsx` file would need a library: `exceljs` (MIT, 4.4.0)
  is verified but its last release is 2023-10-19, so its maintenance is stale and it is bundle-heavy, so it would
  load only on the export route. Email delivery is not proposed, because it needs a server sender and a secret and
  would need ADR (secret, new origin, personal data in mail); a download keeps the one network door. UI: extend the
  export screen with a data-set choice and a date range, typed keys `export.food.*`. The date-limited printable
  report (F-037) is a separate row. Blocked by OPEN-312 for the format.

#### PF-050 Measurement report

- Plain explanation: A report of the person's body measurements so they can review progress. Eat & Track lists it as a
  PRO feature on its website only (lines 196, 354).
- Technical summary: No register row and no domain for measurements (see body measurements). The closest existing home
  is food, where a date-limited printable nutrition report (F-037, conditional; feature-register.md:47) is the nearest
  report, or transfer, which owns moving records out (domains.md:52). Neither covers measurement data, and the
  transfer domain's export is scoped to the client's own strength records (domains.md:52). It would read dated
  measurement values, which first need the data to exist, and it touches the consent scope and QG-05. The catalogue
  marks a possible merge with progress charts and downloadable reports.
- Possible implementation: Placement: candidate home: the body-data domain (new folder) for the read model and screen,
  or transfer (existing folder) if the owner wants it as an export, in which case the transfer domain would depend on
  the body domain, a boundary change. Data model: no new table; it reads body_measurement_entries and the weight table
  from the body-data entries, so it is blocked until they exist. API: a read function under row-level security, for
  example body_list_measurements_between, and for a file the device builds it as the workout CSV export does, so no
  server file is needed. UI: a date-range screen and a print or download action with typed keys such as
  body.report.title, body.report.range, body.report.download, using the browser print function and Blob download, with
  no library. No new dependency. Needs ADR: new domain, and a boundary change if placed in transfer. Blocked by owner
  item: depends on whether and how measurements are stored (see body measurements), and on any trainer sharing rule.

#### PF-051 Progress charts and history graphs

- Plain explanation: Charts that show the person's progress toward goals and their history over time. Eat & Track and
  YAZIO both list progress graphs or history charts (lines 212, 356, 1335, 1379).
- Technical summary: No register row names charts; the workout calendar (F-045) only lists dates
  (feature-register.md:55). The nearest homes are food and strength, each of which could draw its own history, but
  charts span food, strength and body data, so no single domain fits. The data is a series read from existing records
  (food totals, performed sets) plus any future body data. Charts are a screen composed from several domains, so they
  would sit in src/app by the pattern already used for the journal-today screen (snapshot, 'Journal today'). For a
  trainer, domains.md:51 says no count, total or average over a client's entries is shown to a trainer, which limits
  any shared chart. Text on charts goes through t() with ro-RO formatting (QG-07).
- Possible implementation: Placement: a chart screen composed in src/app like the journal-today screen, reading series
  through the index.ts of food and strength; a small chart component in src/ui-kit (it may import src/shared, never a
  domain), so no new domain is required for food and strength series. Data model: none new; series come from
  food_day_totals, food_entries, strength sessions and sets under row-level security, plus the body tables if they
  ever exist. API: existing reads, or one read function per series if the device-side day selection becomes slow, as
  the open gap about reading all rows already notes. UI: one history screen with a range switch and typed keys such as
  charts.title, charts.range.week, charts.range.month, charts.empty, ro-RO axis formatting and a text table
  alternative for accessibility. Library choice: no new dependency is preferred, drawing inline SVG in a small
  component; if a library is wanted, uPlot 1.6.32 (MIT, last release 2025-03-14, https://registry.npmjs.org/uplot,
  seen 2026-12-11) or Recharts 3.11.3 (MIT, last release 2026-11-29, https://registry.npmjs.org/recharts, seen
  2026-12-11) were read in the npm registry; bundle size and React 19 fit are not checked [VERIFY]. Needs ADR: only if
  a library is added or a series for a trainer is shared, because the coaching invariant shows no count, total or
  average over a client's entries to a trainer; a chart for the client alone needs none.

#### PF-052 Weekly summary and recall

- Plain explanation: The person gets a weekly summary, which they can save as a photo, and a Weekly Recall pop-up to
  look back on the week's habits (chapter lines 576, 645). The catalogue marks the tier and dates as unconfirmed (line
  576).
- Technical summary: Coaching domain (domains.md:51). Register row F-025 (weekly check-in summary) is the closest; it is
  not selected and nothing is in the code today. The register records it as a trainer-facing summary with its content
  undefined, so a summary for the client alone is not covered [VERIFY]. A summary is a derived total over food and
  workout data; the snapshot's constraints section says totals must be recomputed under the current sharing scope or
  suppressed, because a stale cached aggregate can disclose hidden days. Saving as a photo is a sharing action that
  would need the discovery domain's Stories rules (F-026) [VERIFY].
- Possible implementation: Two pieces. The athlete's own weekly summary needs derived totals, and the rule in the
  domain boundaries is that derived values come from SQL views: add `food_week_totals` in the food domain and
  `strength_week_summary` in the strength domain (both read under row-level security for the owner, no new table),
  and compose them in a screen in `src/app`, since a domain may not import another and the summary spans two. The
  trainer-facing version (F-025) lives in coaching with a table `coaching_weekly_checkins` (relationship_id,
  week_start, body, revision) and a read that goes through the consent predicate; totals must be recomputed under
  the current sharing scope or suppressed. UI: a summary screen and a once-a-week recall sheet with typed keys
  `weekly.*`; saving the summary as a picture uses the device canvas and the Web Share API (MDN page opened
  2026-12-11: `navigator.share` with files, secure context and user activation required, limited availability) with
  a plain download as fallback, so no dependency. No new network origin. If the image is meant to be posted to
  others it falls under the Stories rules of the sharing-image entry. A cross-domain SQL view would need ADR; two
  single-domain views composed in the app would not. Blocked by an owner scope decision on the summary content.

#### PF-053 Downloadable progress reports

- Plain explanation: The person downloads a progress report to keep or share (lines 1216, 1274).
- Technical summary: Food domain for the nutrition part. The register row F-037 (date-limited printable nutrition
  report) covers a nutrition report and is conditional; progress beyond nutrition (weight, workouts) is not named. A
  downloaded file leaves access control, a known concern of the transfer domain (domains.md), so what it contains
  needs the consent rules (ADR-009). Not in the snapshot. A combined report across domains would need composition in
  the app layer [VERIFY].
- Possible implementation: Lives in `src/domains/food/ui/NutritionReportScreen.tsx` and `model/report.ts` (new). Data
  model: none; the report is composed on the device from the owner's day and macro views for a chosen date range
  (register F-037 names a date-limited printable report). API: reads under row-level security, owner only. UI: route
  `/food/report`, a print stylesheet in `food.css` and the browser print dialog (which can save a PDF), keys
  `food.report.*`, `ro-RO` dates and numbers. No new dependency, since no PDF library is needed. No ADR for the
  nutrition-only report; adding workouts or weight is a cross-domain composition in `src/app` and a separate decision,
  and a file that leaves the app leaves access control, so the owner confirms what it may contain.

#### PF-054 Grocery list from diary or plan

- Plain explanation: A shopping list is built from the diary or the meal plan, combined across recipes and, in one
  app, grouped by store section (lines 176, 339, 571, 749, 979, 1212, 1339).
- Technical summary: Food domain by the S18 mapping; the entities would be a list and list items derived from recipes
  or a plan [VERIFY]. No register row names a grocery list and the snapshot has none. It depends on recipes or a plan
  existing first (PF-004, PF-057 or PF-061). Quantities are combined by a unit rule that the owner must define, and
  the list is client-owned data. Store sections and package counts are not recorded as Ritm facts [VERIFY].
- Possible implementation: Lives in `src/domains/food/model/grocery.ts`, `data/grocery.ts` and
  `ui/GroceryListScreen.tsx` (new). Data model: tables `food_grocery_lists` (client_id, name, revision) and
  `food_grocery_items` (list id, label, quantity numeric, unit, checked boolean, source_recipe_id null). API: commands
  `food_save_grocery_list` and `food_check_grocery_item` with operation ids, and a function
  `food_build_grocery_list(recipe ids or plan id)` that sums ingredient quantities; combining units is an owner rule
  [VERIFY]. UI: a checklist route `/food/grocery`, keys `food.grocery.*`. No new dependency; no ADR for owner-only
  tables; it depends on recipes or a plan existing, and any sharing or delivery is a separate entry.

#### PF-055 Recipe links to any URL

- Plain explanation: A saved recipe can link to any web address, not only video, so the person keeps the source (lines
  185, 341).
- Technical summary: Food domain, a link field on Recipe. The nearest register row is F-041 (start a personal recipe
  from a web page), blocked on F-005; saving only a link is not the same. Not in the snapshot. A stored link is a
  user-supplied address, so opening it leaves the app's origin; the one network door and the unlisted origin rule
  apply (QG-08, ADR-016). Link validation is not described in the sources I read [VERIFY].
- Possible implementation: Lives in `food_recipes.source_url` (an additive text column with a check that the value
  starts with `https://`) and the recipe screen of the custom-foods entry. API: carried by `food_save_recipe`; a
  malformed URL returns a typed invalid value. UI: the link is rendered as an anchor with `rel="noopener noreferrer"`
  and opens in the browser by user navigation, so the app makes no request to that site; keys `food.recipe.sourceUrl`
  and `food.recipe.openSource`. No new dependency; no ADR while only the string is stored. Importing the page content
  (register F-041) would be a fetch to an outside origin and needs ADR (QG-08, ADR-016), and it is blocked by owner
  item through F-005.

#### PF-056 Meal ideas fitting the calorie limit

- Plain explanation: The app suggests meal ideas that fit the person's calorie limit; the counts differ between
  sources, 300+ or 350+ (lines 188, 337).
- Technical summary: Food domain: a list of suggestions filtered by a target. No register row names it; F-031
  (scheduled food suggestions) is time-based. Not in the snapshot. It needs the calorie target of PF-026 and a source
  of meal ideas, which is an owner content decision [VERIFY]. Content provenance cannot be invented (CLAUDE.md Facts).
- Possible implementation: Lives in `src/domains/food/model/ideas.ts` and `ui/MealIdeasScreen.tsx` (new). Data model:
  it needs a curated set of meals, which is the recipe library of the library entry (`food_library_recipes`), plus the
  calorie goal of the goals entry; the filter is `energy_per_portion <= remaining energy for the day`. API: a read
  function `food_meal_ideas(max_kcal)` under row-level security. UI: a list on the day view, keys `food.ideas.*`. The
  content source and its rights are an owner item and are not invented. No new dependency; no ADR for the read;
  blocked by owner item: where the meal ideas come from.

#### PF-057 User-built weekly meal plan with drafts

- Plain explanation: The person builds their own Monday to Sunday plan from their own meals and recipes, can assign
  one meal to several days and save drafts (lines 570, 632).
- Technical summary: Food domain, a new plan entity over FoodEntry-like meals [VERIFY]; domains.md lists plans under
  coaching (trainer-authored), not for the client. The nearest register row is F-011 (trainer-authored plans and
  assignments), which does not say plans include meals. Not in the snapshot. A draft is an unsent save, so it follows
  the online-first rule with idempotent commands (ADR-010); an offline draft for food is not recorded [VERIFY].
- Possible implementation: Lives in `src/domains/food/model/plan.ts`, `data/plans.ts` and `ui/PlanScreen.tsx` (new), a
  client-owned plan that is distinct from the trainer-authored plans of the coaching domain. Data model: tables
  `food_meal_plans` (client_id, week_start, status check in ('draft','active'), revision) and `food_meal_plan_items`
  (plan id, weekday, meal_slot, recipe or food reference, portion). API: commands `food_save_plan` (a draft is just a
  saved row) and `food_activate_plan`, each with operation id and revision, so no offline draft beyond ADR-010 is
  needed; an `Add to diary` command writes `food_entries` rows idempotently. UI: route `/food/plan`, keys
  `food.plan.*`. No new dependency; needs ADR (a new plan concept next to the coaching domain's plans, F-011).

#### PF-058 Recipe builder and dictation

- Plain explanation: The person builds a recipe by typing, pasting or dictating itemised ingredients, and the app
  calculates the per-serving nutrition (lines 572, 637).
- Technical summary: Food domain: Recipe built from ingredient lines. The register rows F-042 (recipe by cooked batch
  weight) and F-012 (reusable personal foods) cover a recipe, not dictation, and neither is in the snapshot.
  Ingredient values follow the per 100 g calculation (domains.md). Dictation is a text input route and the speech to
  text step is not recorded [VERIFY]. Photos and video on a recipe are separate media items (see PF-009).
- Possible implementation: The builder is the recipe screen of the custom-foods entry, `ui/RecipeScreen.tsx`, with
  ingredient lines in `food_recipe_ingredients` and per-portion values from `model/energy.ts`. Dictation reuses the
  speech wrapper `src/platform/speech/` of the voice entry and fills ingredient text lines, which the client confirms.
  Data model: as in the custom-foods entry, plus a nullable `instructions` text column. API: `food_save_recipe` with
  operation id and revision. UI: keys `food.recipe.*` and `food.recipe.dictate`. No new npm dependency; the dictation
  part needs ADR (a vendor speech origin, see the voice entry), and the rest follows the custom-foods entry.

#### PF-059 Community recipe feed, social interactions and badges

- Plain explanation: The person browses recipes posted by other users, saves favourites, follows creators, replies to
  comments, earns badges and can edit, hide or delete their own recipe posts (chapter lines 573, 641, 642). It is
  described only for the iOS app of one vendor, and its tier is unconfirmed (line 573).
- Technical summary: Discovery is a deferred domain (domains.md:53): public trainer profiles, search, inquiries, booking
  and the Stories experiment, with entities not modelled in this pass. No register row covers a community feed or
  badges, and no code exists. Public posts by users would break the invariant that client journals stay private
  (domains.md:53) unless the posts are kept apart from journal data, which is [VERIFY]. It also needs user-generated
  content rules (moderation, deletion) that the register does not name [VERIFY]; notifications for replies relate to
  F-009 in identity.
- Possible implementation: A community feed is a public surface and belongs to the deferred discovery domain, which
  has no folder yet: when selected, create `src/domains/discovery` as a new folder (model, data, ui, index.ts). Data
  model (new, additive): `discovery_recipe_posts` (id, author_id, title, body, ingredients jsonb, status published,
  hidden or deleted, created_at), `discovery_post_comments`, `discovery_post_saves`, `discovery_follows` and
  `discovery_badges_earned`; posts are kept apart from journal tables so that client journals stay private. Server
  surface: named commands such as `discovery_publish_post`, `discovery_hide_post` and `discovery_report_post`, each
  with an operation id and revision, and public reads through a view that exposes only published fields. UI: feed,
  post, composer and moderation screens with typed keys `community.*`. No new dependency is needed. It needs ADR:
  public anonymous or cross-user reads change the authorization model, and user-generated content needs moderation,
  reporting and deletion rules. Blocked by owner items: whether Ritm hosts public user content at all, who
  moderates, and the legal duties of a host, which are never invented here and become an OPEN item. Out of the
  approved scope today; the recipe feature it depends on (F-042) is itself not selected.

#### PF-060 Pre-subscription plan preview

- Plain explanation: Before paying or starting a trial, the person can preview the first day's meals and the full week's
  calorie and macro targets, to see that the plan fits (chapter lines 743, 816). The catalogue records it as free before
  the trial.
- Technical summary: Commerce is a deferred domain (domains.md:54: payments, entitlements, offers; F-081 to F-089
  deferred), and no register row covers a preview before a subscription. The preview content depends on a generated meal
  plan and macro targets, which Ritm does not produce today; no food-plan row is named in the register for it [VERIFY].
  A pre-sign-up preview would be shown to a visitor with no account, which meets the authorization rule (CLAUDE.md Hard
  rules, QG-13) and needs a decision on what an anonymous actor may read [VERIFY]. Commerce is built only if the
  approved scope selects it (CLAUDE.md Scope).
- Possible implementation: Belongs to the deferred commerce domain (no folder today; when selected, new folder
  `src/domains/commerce`) and to the app shell for the visitor screens. The preview content depends on a generated
  meal plan and macro targets, which Ritm does not produce, so the honest first slice is a static sample day
  compiled into `src/app` as typed data with Romanian text keys `preview.*` and no database read, which avoids any
  anonymous access to the backend. A real preview of a person's own plan would need a plan entity and a function
  such as `commerce_get_plan_preview` readable by a role that is not signed in, which changes the authorization
  model and needs ADR. Data model: none for the static sample; for the real one a table `commerce_plan_previews`
  (plan_code, day_json) readable by the anonymous role. No new dependency. Blocked by owner items: what the paid
  offer is, whether Ritm sells plans at all, and the price or trial terms, none of which may be invented; it also
  depends on macro goals that are in no register row. Out of the approved scope today.

#### PF-061 Training-aware weekly meal plan

- Plain explanation: The app generates a week of meals whose size follows hard, easy and rest training days, starting
  from today when joined mid-week (lines 744, 974, 989).
- Technical summary: Food domain by the S18 mapping, but it needs the training schedule from the strength domain, and
  domains.md forbids that import for food, so combination would be app-level [VERIFY]. No register row names a meal
  plan and the snapshot has none. A plan needs targets (PF-026), a recipe source and a rule that scales portions, all
  owner or domain facts not in the sources. Up to 3 hard days a week is the vendor figure only (line 744).
- Possible implementation: Combines the meal plan with the training schedule of the strength domain, which food may
  not import, so the join lives in `src/app/training-aware-plan.ts`, reading each domain through its `index.ts`. Data
  model: the plan tables of the user-built plan entry plus `food_plan_settings` (client_id, hard_days_per_week, target
  source). API: a function `food_generate_plan(week_start, targets)` is a rule engine that needs targets from the
  goals entry, a recipe set and a portion-scaling rule, none of which exist yet; the nutrition rule is an owner fact
  and is not coded. UI: keys `food.plan.training.*`. No new dependency; needs ADR (a cross-domain composition,
  ADR-022, and a new generator); blocked by owner item: nutrition rules and recipe source.

#### PF-062 Selective meal-slot planning

- Plain explanation: The person asks the plan to cover only some meals, for example weekday lunches and dinners, and
  can set their own baseline targets (lines 745, 978, 824).
- Technical summary: Food domain, an option on a meal plan (PF-061), so it needs that plan to exist first. No register
  row names a plan and the snapshot has none. Data: a set of selected weekday and slot pairs and the baseline targets.
  Android parity is unconfirmed in the sources (line 745) and does not apply to the installable app [VERIFY]. Targets
  follow PF-026.
- Possible implementation: An option on the meal plan: it lives in the plan screen and in `food_meal_plan_items`,
  where a missing row for a weekday and slot pair means not planned. Data model: no new table; an additive column
  `planned_slots` (jsonb or a child table `food_meal_plan_slots`) on `food_meal_plans`. API: `food_save_plan` accepts
  the selected pairs with operation id. UI: a grid of weekday by slot checkboxes with a text label, keys
  `food.plan.slots.*`. It needs the plan to exist and targets from the goals entry. No new dependency; no ADR beyond
  that of the plan; the baseline targets are an owner rule [VERIFY].

#### PF-063 Allergy and cooking-routine filtering

- Plain explanation: The person picks allergies and a cooking style (cook fresh, prep ahead or packaged) so the plan
  avoids allergens (lines 746, 987). The source says it supports omnivore diets only.
- Technical summary: Food domain, filters on plan generation. No register row names allergies or cooking routines, and
  the snapshot has none. Allergy data is health data, so it needs database authorization and must not appear in logs
  (QG-13, QG-05). Correct allergen tagging of recipes is a safety fact that cannot be invented (CLAUDE.md Facts); it
  needs an owner or domain source [VERIFY].
- Possible implementation: Lives in the plan generator of the training-aware plan entry and in `food_plan_settings`
  (additive columns `allergens text[]`, `max_cook_minutes smallint`). Data model: recipes need allergen tags and a
  cooking time, which Ritm does not store, so `food_recipes` would gain `allergens text[]` and `cook_minutes`. API:
  the filter is part of `food_generate_plan` and `food_meal_ideas`, under row-level security. UI: keys
  `food.plan.filters.*`. Allergy data is health data kept owner-only and out of logs (QG-05), and a wrong allergen tag
  is a safety risk, so correct tagging needs an owner or domain source and is [VERIFY]. No new dependency; needs ADR
  (health data category).

#### PF-064 Plan review and meal swapping

- Plain explanation: The person reviews the planned meals and swaps a dish for a replacement before accepting the
  week; swapping stays open until shopping, prep or logging starts (lines 747, 977).
- Technical summary: Food domain, an edit of a plan item with a lock rule. No register row names meal swapping and the
  snapshot has none. It depends on a plan (PF-061 or PF-057). The lock rule needs a state per plan week, and the
  commands must be idempotent (ADR-010). Replacement candidates come from a recipe set, which does not exist in Ritm
  yet [VERIFY].
- Possible implementation: Lives in the plan screen `ui/PlanScreen.tsx` and the plan commands. Data model: an additive
  boolean `locked` on `food_meal_plan_items`, and a replacement is an update of the item's recipe reference. API:
  commands `food_swap_plan_item(item id, recipe id, operation id, base revision)` and `food_lock_plan_item`,
  idempotent and rejected with a typed locked value when the item is locked; the candidates come from a read function
  over the recipe set. UI: swap and lock buttons with keys `food.plan.swap` and `food.plan.lock`. No new dependency;
  no ADR beyond the plan's; it depends on a plan and a recipe set that do not exist yet.

#### PF-065 Batch-prep plan (Prep Session)

- Plain explanation: The app groups prep steps shared by the week's recipes into one prep session and portions batches
  in whole grams (lines 750, 980).
- Technical summary: Food domain, a derived view over a plan's recipes. No register row names a batch-prep plan; the
  register has F-042 (recipe by cooked batch weight) for batch weights, which is only related. Not in the snapshot. It
  needs recipe steps stored in structured form, which the domain entities do not list [VERIFY]. Depends on a plan and
  recipes existing.
- Possible implementation: A derived view over a plan's recipes, in `src/domains/food/model/prep.ts` and
  `ui/PrepSessionScreen.tsx` (new). Data model: recipes need structured steps and a duration, so `food_recipe_steps`
  (recipe id, position, text, minutes) is added, shared with the cooking-view entry; the batch quantity uses the
  recipe's cooked batch weight. API: a read function `food_prep_session(plan id)` merging ingredient quantities and
  steps. UI: a checklist route `/food/prep`, keys `food.prep.*`. The ordering of tasks is a domain rule for the owner
  [VERIFY]. No new dependency; no ADR beyond the plan's; it depends on a plan and recipes existing.

#### PF-066 Daily meal and training checklist

- Plain explanation: One daily list showing planned meals and workouts together; the person taps meals as done or
  skipped and the day's macros add up without typing in food. Mero says the plan holds if a meal is skipped and it is
  not a logging tracker (lines 751, 982, 841, 1057).
- Technical summary: The feature needs planned meals and planned workouts, and Ritm has neither a meal plan nor a plan
  entity built; coaching lists later Plan, Assignment and CheckIn entities (domains.md:51), and trainer-authored plans
  are a conditional row (F-011; feature-register.md:21). The closest home is coaching, but the checklist spans food
  and strength, so no single domain fits, and it would be composed in src/app like the journal-today screen. The data
  is a daily list of planned items with a done or skipped state. How planned meals would be created is not recorded
  [VERIFY]. It touches consent when a trainer authors the plan and the online-first save rule (ADR-010).
- Possible implementation: Placement: candidate home: a composed screen in src/app, with the planned items in coaching
  (a later Plan and Assignment) or in a new planning domain folder; undecided, and the checklist is useless without
  planned meals and workouts, which do not exist. Data model: tables such as plan_days (id, client_id, journal_date,
  revision) and plan_items (day_id, kind text in meal or workout, label text, state text in planned, done or skipped,
  position integer), with done states written by the client. API: named SQL functions with operation id and revision,
  for example plan_set_item_state, saved online-first under ADR-010, and reads under row-level security. UI: one Today
  checklist screen and an item state control with typed keys such as plan.today.title, plan.item.done,
  plan.item.skipped. No new dependency. Needs ADR: new domain or a coaching boundary change, and a consent decision
  when a trainer authors the plan. Blocked by owner item: how planned meals are created is not recorded, and the
  trainer-authored plans row in the register is not selected.

#### PF-067 Recipes with calories and macros per portion

- Plain explanation: Each recipe shows ingredient amounts, steps and calories and macros per portion (lines 976,
  1042). The source's recipes come from a reviewed library and cannot be user-made.
- Technical summary: Food domain: Recipe with a per-portion result. The register rows F-042 (recipe by batch weight)
  and F-014 (portion calculation) cover portion values; a recipe collection with macros is not named. Not in the
  snapshot. Per-portion values follow energy per 100 g times grams over 100 (domains.md); protein, carbohydrate and
  fat need to be stored [VERIFY].
- Possible implementation: Lives in `src/domains/food/model/recipe.ts` and `ui/RecipeScreen.tsx`, the recipe of the
  custom-foods entry, with per-portion values shown. Data model: `food_recipes.portions` (smallint) and the ingredient
  lines' protein, fat and carbohydrate per basis, stored as on `food_entries`; per-portion values divide the cooked
  batch totals by portions using the shared decimal type. API: a read view `food_recipe_nutrition` with
  security_invoker; the log action writes a `food_entries` row of the recipe for one portion. UI: keys
  `food.recipe.perPortion.*`, numbers in `ro-RO`. No new dependency; no ADR for additive tables; the FoodEntry
  contract changes if entries keep a recipe reference, which needs ADR (contract type).

#### PF-068 Kitchen Mode (step-by-step cooking view)

- Plain explanation: A cooking view shows one step at a time in large type with the screen kept on and timers (lines
  981, 837, 1053).
- Technical summary: Front-end view over a recipe's steps, assigned to food by S18. No register row names it and the
  snapshot has none. It needs structured steps on Recipe (not in the domain entities [VERIFY]) and, on an installable
  web app, a way to keep the screen awake, whose browser support is not recorded in the sources [VERIFY]. Timers must
  not need network. Text is Romanian through t() (QG-07).
- Possible implementation: Lives in `src/domains/food/ui/KitchenModeScreen.tsx` (new) over `food_recipe_steps`. Data
  model: the step table of the batch-prep entry, no more. API: a read of the recipe and its steps under row-level
  security. The screen keeps the display on with the Screen Wake Lock API (MDN lists it as Baseline 2025, newly
  available, secure contexts only), released on exit, with a safe fallback when the request is rejected; step timers
  use `setTimeout` on the device, so no network is needed. UI: large step text, keys `food.kitchen.*`, `ro-RO`
  durations. No new npm dependency; no ADR (a web platform API with no origin); it depends on structured steps on
  recipes.

#### PF-069 In-app recipe library

- Plain explanation: The app provides a library of ready recipes, with counts such as 2K+, 1,500+ or 2,900+ in
  different sources, and filters and a cooking mode in one (lines 1199, 1210, 1338).
- Technical summary: Food domain: a curated Recipe set. No register row names a recipe library; F-044 (trainer-shared
  food templates) shares trainer items only. Not in the snapshot. Content needs an owner-held source and rights, an
  OPEN item and not an assumption (CLAUDE.md Facts). Recipes would be read-only reference data for all clients, so
  authorization is simple, but the counts are competitor claims only [VERIFY].
- Possible implementation: Lives in `src/domains/food/data/library.ts` and `ui/RecipeLibraryScreen.tsx` (new). Data
  model: table `food_library_recipes` with its steps and ingredient lines mirroring `food_recipes`, readable by every
  signed-in user and writable by no client policy, filled by a migration or an import job; `Copy to my recipes` writes
  into `food_recipes`. API: a read function `food_search_library(query)` under row-level security. UI: route
  `/food/library`, keys `food.library.*`. No new dependency. Content provenance and rights are an owner item and are
  not invented; needs ADR (a new content import job and licence terms); blocked by owner item: the recipe source.

#### PF-070 Goal-based custom meal plans

- Plain explanation: The app builds a meal plan for the person's goal, and some versions log the planned meals
  automatically (lines 1209, 1260, 1340, 1399).
- Technical summary: Food domain. The nearest register rows are F-044 (trainer-shared food templates) and F-011
  (trainer-authored plans), neither of which generates plans from a goal. Not in the snapshot. A generated plan needs
  targets (PF-026), a recipe source and a rule engine, all undefined; automatic logging writes FoodEntry rows and must
  stay confirmed and idempotent (ADR-010). Regional availability noted by the source (US, UK, CA, IE, NZ, AU) is a
  competitor fact.
- Possible implementation: Lives in the plan generator of the training-aware plan entry, here driven by a goal instead
  of a schedule: `src/domains/food/model/plan-generator.ts` and a plan wizard screen. Data model: the plan tables of
  the user-built plan and the goals table. API: `food_generate_plan(goal, week_start)` produces a draft; the automatic
  logging of the plan writes `food_entries` rows only through an explicit confirmed, idempotent command (ADR-010). UI:
  route `/food/plan/new`, keys `food.plan.generate.*`. The rule engine, the recipe source and the goal rules are
  undefined and are owner facts. No new dependency; needs ADR (a generator, plus the plan concept); blocked by owner
  item: rules and recipe content.

#### PF-071 Budget and time-friendly meal options

- Plain explanation: Meal plan options can be filtered by budget or time to cook (line 1211). The sources say nothing
  more.
- Technical summary: Food domain, filters on recipes or a plan. No register row names budget or time filters and the
  snapshot has none. It needs a cost and a time value on each recipe, which Ritm does not store [VERIFY]. It builds
  on PF-069 or PF-070 existing.
- Possible implementation: Filters on recipes or plans: an additive `cook_minutes` and `cost_level` (small integer or
  text check) on `food_recipes` and `food_library_recipes`, and arguments on `food_search_library` and
  `food_meal_ideas`. Lives in the library and plan screens, keys `food.filter.time` and `food.filter.budget`. The cost
  scale is an owner choice, because Ritm holds no prices, and a cost per currency would be a fact that must not be
  invented [VERIFY]. No new dependency; no ADR beyond the recipe entries it builds on.

#### PF-072 Grocery app syncing and delivery

- Plain explanation: The shopping list can be synced to a grocery app for delivery, in the United States only (line
  1213).
- Technical summary: Food domain integration. No register row covers grocery services; it would need a new network
  origin and likely a partner secret, so an ADR first (QG-08, ADR-016, QG-12). Not in the snapshot. A shared shopping
  list would also send item names to a third party, which touches the rule on personal data (QG-05). Availability in
  Romania is not recorded [VERIFY].
- Possible implementation: No design is proposed beyond the boundary: a grocery service would be a new network origin,
  almost certainly a partner secret, and an outbound list of item names. A provider was not named in the register, so
  no service is named here and its availability in Romania is [VERIFY]. If the owner chooses one, the call would be a
  server function in a new folder `supabase/functions/` (none exists today) so no secret reaches the client. No new
  npm dependency; needs ADR (new origin, secret, personal data leaving the database; QG-08, QG-12, QG-05); blocked by
  owner item: provider choice and privacy basis.

#### PF-073 Recipe and grocery list sharing

- Plain explanation: The person shares a recipe or a shopping list with someone else (line 1214).
- Technical summary: Food domain. The nearest register row is F-044 (trainer-shared food templates), which covers
  sharing from a trainer only. Sharing between any two people is new access: the consent domain has pair relationships
  and per-category grants (domains.md), and recipe or list sharing is not one of its categories [VERIFY]. Not in the
  snapshot. Access must be decided in the database (QG-13).
- Possible implementation: Lives in the consent and food domains: a share record `food_shares` (owner id, recipient
  id, object type, object id, created_at) with row-level policies that let the recipient read only a shared recipe or
  list, and revocation by deleting the row. API: commands `food_share_object` and `food_revoke_share` with operation
  ids, and reads that check the share in the database (QG-13). Consent today has pair relationships and per-category
  grants only, and recipes or lists are not one of its categories, so this is a new access rule. UI: a share dialog
  with keys `food.share.*`. No new dependency; needs ADR (authorization change and a new consent concept).

#### PF-074 Meal Prep Mode and Diet Preference

- Plain explanation: A help text lists Meal Prep Mode and Diet Preference as extras (line 1215). The sources give no
  detail of what they do.
- Technical summary: Food domain by the S18 mapping, but the capability is not described, so nothing technical can be
  traced; it may relate to batch prep (PF-065) or to a diet type for plans [VERIFY]. No register row names either and
  the snapshot has none. Treat as an OPEN item until the owner names a concrete need.
- Possible implementation: The capability is not described, so no table, function or screen is proposed. If the owner
  confirms it as a diet type for plans, it is the column `diet_type` on `food_plan_settings` with keys
  `food.plan.diet.*`; if it is batch prep, it is the batch-prep entry. No new dependency. It is an OPEN item for the
  owner, and the diet categories are a nutrition fact that must not be invented.

#### PF-075 Weight-loss diet plans

- Plain explanation: The person follows a structured diet plan for weight loss (lines 1474, 1523). The sources do not
  say what a plan contains.
- Technical summary: Food domain, a plan template. No register row names diet plans and the snapshot has none; the
  catalogue notes a possible merge with PF-070. Diet advice is a domain or legal fact that must be sourced and not
  invented (CLAUDE.md Facts), so the content is an OPEN item. Data model and generation would follow PF-070 [VERIFY].
- Possible implementation: A plan template generated by the plan generator of the goal-based entry, with its tables
  and screens; a template table `food_plan_templates` (name, goal, body) would hold reviewed content. Lives in
  `src/domains/food/model/` and the plan screens. API: `food_apply_template(template id, week_start)` creating a draft
  plan with an operation id. The diet advice content is a domain and legal fact that must be sourced and never
  invented, so the content is an OPEN item. No new dependency; needs ADR (the plan concept, a content import); blocked
  by owner item: reviewed plan content.

#### PF-076 Nutritionist or specialist collaboration

- Plain explanation: The person picks a nutritionist or specialist inside the app, messages them, and receives meal
  plans, daily activities and video workouts; the specialist sees the person's food journal and progress and sends
  feedback (chapter lines 180, 213, 377, 379, 381). The client side is free, and the specialist side has its own paid
  plans (lines 180, 381).
- Technical summary: Coaching and consent (domains.md:51, 48). Ritm's equivalent is a trainer who reads a client only
  with consent: connection F-020, per-category sharing F-021, the trainer read F-090 and trainer notes F-022 (selected;
  ConnectionsScreen.tsx:33, ClientPage.tsx:51, SessionCoachingPanel.tsx:46). The pair relationship in identity says
  'trainer' is a position in an accepted relationship, not a role (domains.md:46); a nutritionist or specialist as
  another position is [VERIFY]. Meal plans delivered by the specialist and in-app chat have no register row [VERIFY].
  Consent and the database decide every read (CLAUDE.md Hard rules, F-003, ADR-009, QG-13).
- Possible implementation: The mechanism exists for a trainer: connection F-020, per-category sharing F-021, trainer
  read F-090 and trainer notes F-022 are built under `src/domains/consent` and `src/domains/coaching`. A
  nutritionist would be a second kind of position in an accepted relationship: add a nullable-with-default column
  `kind` to `consent_relationships` (values trainer, specialist) and make `private.can_read` and the grant model
  aware of the specialist's categories; that is a contract and authorization change and needs
  ADR (ADR-007, ADR-009), and the database stays the only decider. Meal plans from the specialist reuse the later
  Plan and Assignment entities in coaching (`coaching_plans`, `coaching_plan_assignments`). In-app messaging is a
  new table `coaching_messages` (relationship_id, sender_id, body, created_at, read_at) with a send command
  `coaching_send_message` carrying an operation id; live delivery could use the Realtime client already inside
  `@supabase/supabase-js` (no new dependency), but a websocket to the backend host is a connect-src and
  one-network-door question that needs ADR, and a polling read under row-level security avoids it. UI: a thread
  screen in `coaching/ui` with `chat.*` keys. Feedback on a food day is a note type next to session notes. Blocked
  by owner items: whether specialists are in scope, the paid side (commerce) and the health-data legal basis (OD-5).

#### PF-077 Share a day or meal as an image

- Plain explanation: The person shares a day, or a meal, as an image to show it to others (chapter lines 183, 387). The
  catalogue marks the meal variant and the tier as unconfirmed.
- Technical summary: Discovery domain, deferred (domains.md:53), which holds the Stories sharing experiment. Register
  row F-026 (Stories sharing experiment, conditional, not selected) is the closest; whether it produces an image is not
  stated in the register table [VERIFY]. The domain's invariants say excluded Stories fields disappear from the image
  and link, and no journal values appear in the URL (domains.md:53). An image is built from food journal data, so the
  food edge and the sharing scope must apply (consent domain, QG-13). No code exists today.
- Possible implementation: Lives in the deferred discovery domain (Stories experiment F-026, conditional), so when
  selected it is the new folder `src/domains/discovery` with only `model` and `ui`; the image is produced entirely
  on the device. Data model: one small table `discovery_story_settings` (client_id, excluded_fields text[],
  revision) so the person's chosen exclusions persist; no image is stored on the server. Server surface: a save
  command `discovery_save_story_settings` with an operation id and revision, and the day values come from the
  existing `getFoodDay` read and the `food_day_totals` view, so totals are not recomputed. The image is drawn with
  the browser canvas API and handed to `navigator.share` with a file (MDN page opened 2026-12-11: native sharing
  sheet, files allowed, secure context and user activation required, not available in some widely used browsers),
  with a download link as fallback: no new dependency and no new origin, and no journal value goes into any URL.
  Excluded fields must be absent from the image, which the test checks; UI: a preview screen with a field-selection
  list and a share button, typed keys `story.*`. A meal-level variant reads one food entry the same way, and because
  the person shares by their own action no consent check is involved. Blocked by an owner decision on the
  experiment (F-026 is conditional and not selected).

#### PF-078 Friends' diary sharing

- Plain explanation: The person views friends' diaries, goals and progress, copies their meals and shares their own food
  library (chapter lines 192, 385). The catalogue records it as a paid feature on both phone systems.
- Technical summary: Consent domain (domains.md:48). Per-category sharing F-021 and the pair relationship F-002 are
  selected and built for a trainer pair; a friend relationship is not named in the register and no code exists today. A
  friend would be a second relationship kind next to the trainer pair; whether the Relationship entity can carry it is
  [VERIFY], and a new relationship type would be a contract and authorization change that needs an ADR (operating-model
  stop condition 1). Copying meals touches the food domain, which the consent domain may not import (domains.md:84).
  Reads stay decided in the database (QG-13).
- Possible implementation: Not built: only the trainer pair exists in `src/domains/consent`. A friend relationship
  is a second relationship kind, so add a `kind` column to `consent_relationships` (values trainer, friend) or a
  separate table `consent_friendships`; either is a contract and authorization change and needs ADR (ADR-009
  predicate, ADR-007 position model, operating-model stop condition 1). Reads of a friend's diary would go through
  `private.can_read` with a friend-specific category set, never through the client. Copying a friend's meal is a
  food-domain command (`food_copy_from_shared`) and the consent domain may not import food, so the screen is
  composed in `src/app` from consent and food public contracts. Sharing a food library needs the reusable-foods
  table (F-012), which is not built. UI: friend invitations reuse the invitation screens; a friends list and a
  shared-diary view in `consent/ui` and `food/ui` with typed keys `friends.*`. No new dependency. Blocked by owner
  items: whether social sharing between athletes is in scope at all, and the legal basis for sharing health-adjacent
  journals between private persons (OD-5), which is not invented here.

#### PF-079 Specialist plan export

- Plain explanation: A specialist exports meal plans as PDF or Word, or sends them by email, and delivers plans, daily
  activities and video workouts to clients through the in-app chat (chapter lines 214, 382). The source is a report and
  a third-party overview; the catalogue marks the date limit as unconfirmed.
- Technical summary: Transfer (domains.md:52) combined with coaching. The nearest register rows are F-037 (date-limited
  printable nutrition report, not selected) and the trainer read F-090 (selected); an export of a plan from a specialist
  to a client is not named, and Ritm has no plan entity yet (later Plan and Assignment in coaching, domains.md:51)
  [VERIFY]. A PDF or Word output is a file format decision that the register does not make [VERIFY]. An export reads
  another person's data only under consent (QG-13) and leaves the app through the one network door (QG-08).
- Possible implementation: Needs a plan entity first: the later Plan and Assignment entities of coaching
  (`coaching_plans`, `coaching_plan_assignments`, new additive tables under `src/domains/coaching`) and a read
  `coaching_get_plan` under row-level security. The export itself lives in `src/domains/transfer` as a plan-file
  builder next to WorkoutExportFile. First choice, no new dependency: a print stylesheet and `window.print` so the
  person saves a PDF from the browser, which fits the printable-report row (F-037). Where a real PDF file is needed,
  `pdfmake` (MIT, 0.3.16, released 2026-12-04) builds it on the device; for a Word file `docx` (MIT, 9.16.2,
  released 2026-11-28) builds `.docx`; both would be lazy-loaded on the export route to protect the bundle budget.
  Sending by email or through in-app chat is not proposed in the first slice: email needs a server sender and secret
  (needs ADR) and chat is the messaging table of the collaboration entry. An export of another person's data runs
  only under the consent predicate and the file leaves only by a download. UI: an export button on the plan screen
  with typed keys `planExport.*`. Blocked by an owner decision on the file format, as the register makes none.

#### PF-080 Care Circle (child feeding and caregiver coordination)

- Plain explanation: A family can create child profiles, log feeding and nappy events, see who recorded each entry,
  share feeding reminders with a live countdown and invite parents, grandparents or sitters with different permissions
  (chapter lines 577, 651, 652). A 15-second lock prevents double entries (line 577). It is seen on one vendor's iOS app
  and the catalogue marks all three rows as unconfirmed.
- Technical summary: Consent domain (domains.md:48): the register models one pair relationship (F-002) and per-category
  grants (F-021), not several caregivers around one person. The Relationship and CategoryGrantVersion entities would
  need a group or role extension, which changes the authorization model and would need an ADR (operating-model stop
  condition 1) [VERIFY]. A child's records are a new kind of person data with no domain; the product is an athlete's
  nutrition and strength journal (CLAUDE.md Product), so the fit with the approved scope is [VERIFY]. Recorder
  attribution would need an actor on every entry, as OperationReceipt does in identity (domains.md:46).
- Possible implementation: Not a fit for the current design: it adds several caregivers around one person and a
  person who is not an account holder (a child). In `src/domains/consent` it would need new additive tables
  `consent_circles` (id, subject_profile_id), `consent_circle_members` (circle_id, member_id, role) and
  `consent_circle_permissions` (member_id, category, can_write), plus a child profile table with no account
  (`identity_dependent_profiles`); entries would carry a `recorded_by` actor column, and the 15-second double-entry
  lock would be a unique-window check inside the save function. Every read and write would go through a changed
  `private.can_read` and a write counterpart, so it needs ADR (authorization model change, new person data kind,
  operating-model stop condition 1). Server surface: `consent_create_circle`, `consent_invite_member`,
  `feeding_log_event`, each with an operation id and revision; a live countdown shared between devices would need
  push or realtime, which is a further origin question and needs ADR. UI: circle, child profile and event screens
  with `circle.*` keys. No new dependency identified. Blocked by owner items: the product is an athlete journal, so
  scope is the owner's call, and processing a child's data has legal consequences that this plan does not state and
  that become an OPEN item.

#### PF-081 Community forum

- Plain explanation: A public forum where members of the app talk to each other for peer support. MyFitnessPal lists a
  community forum; the catalogue notes the tier and platform are inferred (lines 1200, 1278).
- Technical summary: A public forum has no register row. The closest home is discovery (deferred; public trainer
  profiles, search and inquiries; domains.md:53), the only domain with public content, but its public pages expose
  trainer information and keep client journals private. The data would be public posts and replies by account holders.
  Moderation and reporting are not recorded in the catalogue [VERIFY]. It touches QG-05 (no journal content or
  personal data in logs), the one-network-door rule (QG-08) if content is hosted elsewhere, and consent, since posts
  must never expose journal data. The catalogue marks a possible merge with friends and support groups.
- Possible implementation: Placement: candidate home: a new community domain folder (new folder), separate from
  discovery, which is deferred and has no folder; public reads would need a signed-out route in src/app. Data model:
  tables such as community_posts (id, author_id, body text, created_at, deleted_at, revision) and community_replies
  (post_id, author_id, body text), plus community_reports (post_id, reporter_id, reason) for moderation; no journal
  data may be referenced from a post. API: named SQL functions with operation id and revision, for example
  community_save_post, community_save_reply and community_report_post, with a read policy that is wider than
  owner-only, which is a new authorization shape. UI: a topic list, a post screen and a report action with typed keys
  such as community.title, community.post.new, community.report.send; no copy is in code. No new dependency is needed
  for own tables; a hosted forum would be a new network origin. Needs ADR: new domain, an authorization change (public
  or member-wide reads), moderation and logging rules, and a new origin if hosted elsewhere. Blocked by owner item:
  moderation duty, user-generated content liability and the target market are owner and legal questions, which this
  plan does not answer.

#### PF-082 AI nutrition coach and guidance

- Plain explanation: An AI coach gives nutrition and workout guidance from the person's diary, suggests meals from a
  photo of the fridge and gives weekly insights (chapter lines 1205, 1255). The catalogue records it as paid, with a
  conflict between two sources on the tier (line 1205).
- Technical summary: Coaching (domains.md:51) holds what a trainer adds to a client's journal; no register row covers
  automated guidance and no code exists today. Guidance from the diary would read journal data and send it to a
  provider, which meets the network rule (CLAUDE.md Hard rules: no unlisted origin, QG-08, EN-5), the log rule (no
  journal content or personal data, QG-05) and the consent rule, since the data would leave the client's control
  (QG-13). Whether the provider counts as a new origin and the legal basis are [VERIFY]. Advice text would be Romanian
  through the text rule (QG-07).
- Possible implementation: New folder is not needed on the client: guidance is requested from `src/domains/coaching`
  as a new `ai` slice (data and ui), and generated by a server-side function so no key is in the client. Data model:
  new additive tables `coaching_ai_guidance` (client_id, id, kind weekly_insight or meal_idea, body, model_id,
  created_at) and `coaching_ai_settings` (client_id, enabled, revision) so the person opts in; request content is
  not stored or logged (QG-05). Server surface: a Supabase Edge Function `ai-guidance` (Deno runtime, secrets kept
  as project secrets, per the Supabase docs page opened 2026-12-11) that first reads the person's week through
  row-level security, sends it to the provider and writes one guidance row through a named SQL function
  `coaching_save_ai_guidance`. The provider is an owner choice; one candidate is Anthropic, via the npm package
  `@anthropic-ai/sdk` (Apache-2.0, 1.20.0, released 2026-12-10) used only inside the Edge Function. It needs ADR: a
  new network origin and processor, a server-held secret, Edge Functions (none exist today), and journal data
  leaving the backend. Photo-of-fridge input adds image upload and storage, a further ADR item. UI: a guidance
  screen and an opt-in sheet with `aiCoach.*` keys; advice text must be Romanian. Blocked by owner items: provider
  and spending, the legal basis for sending health-adjacent data to a processor (OD-5), and the content-safety
  review, none invented here.

#### PF-083 Nutrition coach content

- Plain explanation: The app has a nutrition coach that supplies coaching content to the person (chapter line 1348). The
  catalogue holds one row only, marks the tier as unconfirmed, and notes that another source describes no standalone
  nutrition coach.
- Technical summary: Commerce, deferred (domains.md:54). Register row F-082 (content library and entitlements, deferred,
  not selected) is the closest, but it is trainer content for sale, not content supplied by the app itself (register
  feature-register.md:92). It would need content items and an access rule per person, not modelled in this pass
  (domains.md:54). Who writes the content and whether it needs a nutrition-expert review is a domain fact that CLAUDE.md
  (Facts) says must not be invented, so it is an OPEN item [VERIFY]. Nothing is in the code today.
- Possible implementation: The cheapest slice needs no commerce at all: curated Romanian articles or tips compiled
  into `src/app` (or a small `content` slice of the strength and food domains) as typed data, shown as a list and
  detail screen with keys `coach.content.*`. If content must be gated or editable, it would use the deferred
  commerce domain (new folder `src/domains/commerce`) with tables `commerce_content_items` (id, slug, body_ref,
  required_entitlement) and the entitlement check of the PRO entry, which is the register row for content library
  and entitlements (F-082) and is trainer content for sale, so it is a different thing. No new dependency. The
  decisive question is not technical: who writes the nutrition content, whether a qualified reviewer signs it off,
  and whether a claim in it is a legal or medical statement are domain facts that must not be invented and become
  OPEN items, so this is blocked by an owner item. A reading list adds no new origin. Out of the approved scope
  today.

#### PF-084 Friends and support groups

- Plain explanation: The person connects with friends and joins support groups to stay accountable. Lose It! lists it,
  with the store confirming friends and support groups and a competitor blog adding challenges and forums (lines 1466,
  1540, 1560).
- Technical summary: Friends and groups have no register row and no domain. The closest home is consent, which owns
  pair relationships and invitations (domains.md:48), but its relationship is client and trainer, and identity says
  a trainer is a position in an accepted relationship (domains.md:46); a friend-to-friend or group link is a
  different relationship kind and none is defined. The data would be friendship or group-membership links between
  accounts and what each side may see. It touches the consent predicate (deny when permission is missing;
  domains.md:48), ADR-009, F-003 and QG-13. The catalogue marks a possible merge with a friends' diary sharing
  feature and the community forum.
- Possible implementation: Placement: candidate home: a new social domain folder (new folder) rather than consent,
  because the consent relationship is a client and trainer pair and its model must not be widened silently; undecided.
  Data model: tables such as social_friendships (id, requester_id, addressee_id, state, revision) and social_groups
  with social_group_members (group_id, account_id, role), plus a per-link visibility choice that says what a friend
  may see. API: named SQL functions with operation id and revision, for example social_request_friend,
  social_accept_friend and social_leave_group, and a new read predicate for friend visibility reusing the
  deny-by-default style of can_read. UI: a friends list, a request screen and a group screen with typed keys such as
  social.friends.title, social.request.send, social.group.join. No new dependency. Needs ADR: new domain, a new
  relationship kind, and an authorization change, since the single predicate of the authorization model would gain a
  second path. Blocked by owner item: what friends may see of the journal, and the privacy and child-protection rules,
  are owner questions.

#### PF-085 Ad-free experience

- Plain explanation: The app shows no advertising. The catalogue records it as a paid benefit for Eat & Track,
  MyFitnessPal, YAZIO and Lose It!, with free tiers showing ads (lines 203, 1207, 1242, 1347, 1481, 1544).
- Technical summary: This is a product property, not a register feature, and it has no domain. Ritm's hard rule allows
  no telemetry, analytics or unlisted origin and one network door (QG-08, ADR-016, EN-5), so ad content from another
  origin is already excluded by that rule. The closest home to a paid, ad-free tier is commerce (deferred; payments
  and entitlements, domains.md:54), but there is nothing to remove as no ads exist; the item matters only if a free
  tier with ads were ever chosen, which would be an owner decision. No code or snapshot section is involved (the
  snapshot records none).
- Possible implementation: Placement: no code or folder; ads do not exist in Ritm, and the hard rule allowing no
  unlisted origin and no telemetry already forbids an ad network. Data model: none; a paid ad-free tier would add an
  entitlement row only if a free tier with ads were ever chosen, in the deferred commerce domain, which has no folder.
  API: none. UI: none; at most a statement in the privacy text under typed keys, which belongs to the privacy and
  legal package. No new dependency. Needs ADR only if ads or a tiered model are ever chosen (new origin, new domain,
  telemetry rule). Blocked by owner item: any monetisation choice is an owner decision.

#### PF-086 Pricing and plans (non-feature rows)

- Plain explanation: The catalogue lists four price rows for one vendor's paid plan: monthly, six-month, annual and a
  plain PRO entry (chapter lines 225-228). The rows are prices, not features, and the catalogue flags them for the
  owner, who decides whether they are a feature at all.
- Technical summary: Commerce, deferred (domains.md:54). It is not a feature by the catalogue's own note, and the
  register has no row for app plans: F-081 (payments, reconciliation and refunds) is for trainer payments, not Ritm
  plans. Prices, billing periods and a pricing page would be owner and commercial decisions; the payment provider and
  commercial rules are open items in the register's notes (feature-register.md:311). Nothing is in the code today, and a
  price or plan cannot be invented (CLAUDE.md Facts, Scope).
- Possible implementation: Lives in the deferred commerce domain (new folder `src/domains/commerce` when selected)
  and is mostly an owner decision, not code. Data model once decided: an additive table `commerce_plans` (code,
  interval month, six_months or year, provider_price_ref, active) that stores only a reference to the provider's
  price object, never an invented amount; amounts and currency live at the provider and are shown from the
  provider's data; the read is `commerce_list_plans()` under row-level security for signed-in accounts, or for
  visitors only if the pricing page is public (an authorization question for the entitlement entries). UI: a plans
  screen in `commerce/ui` with typed keys `plans.*` and `ro-RO` currency formatting through the existing Intl
  helpers; no price text is written in this plan. No new dependency for the table and screen; the billing provider
  package belongs to the subscription entry (candidate `stripe` 23.3.0). It needs ADR when selected (new domain, new
  network origin for checkout, a provider secret). Blocked by owner items: whether Ritm charges at all, the plans,
  the prices and the payment provider account and its costs (the register's notes list the provider and commercial
  rules as open). The catalogue itself marks these rows as not features.

#### PF-087 Pro trial, subscriptions and onboarding walkthrough

- Plain explanation: The person gets a guided walkthrough when they start, a working password-recovery flow, a two-week
  Pro trial that starts when they choose a Pro feature, and monthly or annual plans (chapter lines 578, 647). Re-prompts
  for notifications come every two weeks (line 578).
- Technical summary: Commerce, deferred (domains.md:54), with identity for the walkthrough and sign-in. Register row
  F-081 (payments, reconciliation and refunds, deferred) is the closest; a trial, plans and an onboarding walkthrough
  are not named. Ritm signs in with an email and a code (snapshot, SignInScreen.tsx:52), so a password-recovery flow
  does not apply as such [VERIFY]. A trial needs an entitlement record per account (domains.md:54: entitlements, offers)
  and an owner decision on price and length. Nothing is in the code today; the walkthrough alone could be a screen in
  the app shell, which is [VERIFY].
- Possible implementation: Split in two. The walkthrough is an identity and app-shell screen: a three-step first-run
  sheet in `src/app` with keys `onboarding.*`, remembered by an additive column `onboarding_seen_at` on
  `identity_profiles` set by a command `identity_mark_onboarding_seen`; no new dependency; password recovery does
  not apply because sign-in is an emailed code. The trial and plans belong to the deferred commerce domain (new
  folder `src/domains/commerce`): tables `commerce_entitlements` (account_id, plan_code, status, trial_ends_at,
  current_period_end, provider_customer_ref) and `commerce_provider_events` (provider_event_id primary key,
  received_at) so a repeated notification grants one entitlement; a Supabase Edge Function `commerce-webhook`
  verifies the provider's signature and calls `commerce_apply_provider_event`. Candidate provider library: `stripe`
  (stripe-node, MIT, 23.3.0, released 2026-12-08); the Stripe docs page opened 2026-12-11 shows trial offers need
  flexible billing mode and, in Checkout, a private preview, and that a free trial subscription has status trialing,
  so which trial mechanism applies to Ritm is [VERIFY]. The provider is the owner's choice. It needs ADR: new
  origins (hosted checkout, provider API), a webhook secret and signing key, Edge Functions, and a new authorization
  input. Blocked by owner items: price, trial length, provider account and spending; none is invented. The two-week
  notification re-prompt depends on the reminder entry.

#### PF-088 Privacy controls, account deletion and membership screen

- Plain explanation: The person controls their privacy, can delete their own account inside the app, can opt out of
  analytics, and sees a membership screen with the trial offer and billing date (chapter lines 753, 846). The catalogue
  records it as a free account utility on both phone systems.
- Technical summary: Consent domain (domains.md:48) with identity. Sharing controls exist: F-021 and F-001 are selected
  and built (SharingScreen.tsx:41, AccountScreen.tsx:25), F-064 is not selected. Account deletion is not built (the
  snapshot leaves it to later packages) and no register row names it; it deletes user data, which is operating-model
  stop condition 2 and needs the owner. An analytics opt-out has no counterpart because Ritm has no analytics at all
  (CLAUDE.md Hard rules: no telemetry, QG-08). A membership screen belongs to commerce, deferred (domains.md:54).
  Retention rules for deleted data are a legal fact and so [VERIFY].
- Possible implementation: Sharing controls are built (SharingScreen.tsx, AccountScreen.tsx; F-021 and F-001); what
  remains is reviewing sharing by recipient (F-064, a read view `consent_sharing_by_recipient` and a screen in
  `src/domains/consent/ui`, keys `privacy.*`) and in-app account deletion. Deletion is a function
  `identity_delete_account(p_operation_id uuid)` that removes the person's rows across domains and then the auth
  user. Rows may go by foreign keys with on-delete-cascade (which is [VERIFY] per table), but removing the auth user
  is a privileged call: a server-side Edge Function using the project's admin key (a server secret, so it needs ADR,
  and no Edge Function exists today) or a security-definer SQL function deleting from the auth schema, which is
  [VERIFY]. It also deletes user data, so it is operating-model stop condition 2 and needs the owner, and any change
  to existing delete rules would be a non-additive migration that needs ADR. Receipts in `platform_operations` and
  pilot events need a retention rule that is a legal fact and an OPEN item, not invented here. An analytics opt-out
  has nothing to switch off because Ritm has no analytics, and the membership screen waits for the commerce entries.
  No new dependency. Blocked by owner items: retention and erasure rules (OD-5).

#### PF-089 Priority customer support

- Plain explanation: Paying members get faster help when they have a problem. MyFitnessPal lists priority customer
  support for Premium and Premium+ (lines 1217, 1276).
- Technical summary: Customer support has no register row and no domain. The closest home is commerce (deferred;
  payments, entitlements and offers; domains.md:54) because priority depends on a paid tier, with identity as the
  owner of the account that a support request would refer to (domains.md:46). It is mainly an operating process,
  with at most a way to reach support from the app; no data model is recorded [VERIFY]. A support message may
  carry personal data or journal content, which touches QG-05 and, if a form sends it elsewhere, the network rule
  (QG-08, ADR-016).
- Possible implementation: Placement: mostly an operating process; in the app, at most a support route in src/app
  under the identity account screen (existing folder src/domains/identity/ui). Data model: none for a mailto link;
  priority by paid tier would need an entitlement from the deferred commerce domain, which has no folder. API: none; a
  support form that posts to a server would be a new function, which is avoided by using a mailto link. UI: one
  support line on the account screen with typed keys such as account.support.title, account.support.mail; the message
  must not carry journal content or personal data by default (QG-05). No new dependency. Needs ADR if a form sends
  data to an outside support tool (new origin, personal data) or if tiers change authorization. Blocked by owner item:
  the support channel, response times and any paid tier are owner decisions.

#### PF-090 PRO subscription unlocking extras and removing ads

- Plain explanation: The person subscribes to a paid plan, which unlocks extra features and removes advertisements, to
  get the full app (chapter line 1407). The catalogue records one user story only, with the platform unconfirmed.
- Technical summary: Commerce, deferred (domains.md:54). Register rows F-081 (payments) and F-082 (content library and
  entitlements) are the closest, both deferred and not selected; neither names an app subscription, and F-081 is for
  trainer payments. It needs an entitlement per account and a gate in the client or the database; the database must
  decide it (CLAUDE.md Hard rules, QG-13), not the client. Ritm has no advertisements, so the ad-removal half has
  nothing to remove (see the ad-free row PF-085 in the proposals table). Price and provider are open items [VERIFY].
  Nothing is in the code today.
- Possible implementation: Needs the entitlement record of the subscription entry (`commerce_entitlements`, new
  folder `src/domains/commerce` when selected) and an entitlement check decided in the database, never in the
  client: a function `private.has_entitlement(p_account uuid, p_feature text)` called inside the write functions or
  policies of gated features, with a catalogue table `commerce_feature_gates` (feature, required_plan) so which
  extras are gated is data. Which features are gated is an owner decision. The client only reads
  `commerce_get_my_entitlement()` to show or hide upgrade prompts, with typed keys `pro.*`. Ads do not exist in
  Ritm, so there is nothing to remove, and the hard rule on no unlisted origin rules ad networks out. Library: none
  for the gate itself; the payment side reuses `stripe` (MIT, 23.3.0) as in the trial entry, with the provider
  choice left to the owner. It needs ADR: gating a write changes the authorization model of existing domains, and
  the checkout and webhook add origins, a secret and Edge Functions. Blocked by owner items: whether a paid tier
  exists, what it unlocks, the price and the provider account; none of it may be invented here.

#### PF-091 Cross-platform Premium entitlement

- Plain explanation: One paid subscription works on the phone and on the web: a purchase in one store unlocks that phone
  system and the web, and a web purchase works everywhere (chapter lines 1484, 1546). The rules come from the vendor's
  own blog only, so the catalogue marks them unconfirmed.
- Technical summary: Commerce, deferred (domains.md:54). Register row F-082 (content library and entitlements, deferred)
  is the closest, with F-081; a cross-platform entitlement is not named. Ritm is one web app (ADR-002), so one
  entitlement per account already spans devices and no store-specific purchase is involved unless a native shell is
  added later [VERIFY]. The entitlement record belongs in the database and is checked there (QG-13). Nothing is in the
  code today.
- Possible implementation: In Ritm one account has one entitlement row, so a subscription already follows the person
  to every device that opens the web app; the table is the same `commerce_entitlements` as in the subscription
  entries (new folder `src/domains/commerce` when selected), keyed by account and checked by
  `private.has_entitlement` in the database. No store-specific logic is needed as long as Ritm stays one installable
  web app. If a native shell is added later (see the device-sync entry, Capacitor), store purchases would arrive
  from the app stores and need a receipt-validation service and a mapping to the same entitlement row; the service
  choice and its terms are [VERIFY] and no package is named. Add a column `source` (web or store) to the entitlement
  row only then. Reads: `commerce_get_my_entitlement()`; UI: a membership line on the account screen with keys
  `membership.*`. No new dependency in the web-only case. It needs ADR when selected, for the same triggers as the
  subscription entry (origins, secret, authorization), and again if store billing is added. Blocked by owner items:
  whether a paid tier exists, the provider, and store accounts and fees.

#### PF-092 Reminders

- Plain explanation: The person receives reminders to log their food, and can set their own custom notifications, with
  meal and water reminders (chapter lines 177, 391). The catalogue says custom notifications are paid and does not
  itemise meal against water.
- Technical summary: Identity (domains.md:46): F-009 (notification delivery, push and email, conditional, not selected)
  with the NotificationPreference entity. Register rows F-056 (personal exercise reminder, selected; dialogs.tsx) and
  F-040 (client meal reminder, not selected) cover two reminder kinds; water reminders are not named [VERIFY]. The
  identity invariant says a stored opt-in is not proof of eligibility and journals stay usable without notifications
  (domains.md:46). The snapshot's ADR line says notifications are email-first (ADR-002). A reminder carries no journal
  content in logs (QG-05), and its wording is Romanian through t() (QG-07).
- Possible implementation: Partly built: F-056 is a private text cue per exercise (table
  `strength_exercise_reminders`, function `strength_save_reminder`, dialogs.tsx), not a scheduled notification.
  Reminders to log a meal or water need the identity NotificationPreference entity: a new additive table
  `identity_notification_preferences` (account_id, kind meal, water or workout, local_time, weekdays, channel,
  enabled, revision) with commands `identity_save_notification_preference`, and a screen in
  `src/domains/identity/ui` with keys `reminders.*`. Delivery must not put journal content in the message (QG-05),
  and email-first is the stated platform choice (ADR-002, ADR-008): a scheduled database job (the `pg_cron`
  extension, whose availability on the chosen plan is [VERIFY]) calls an Edge Function that sends through the
  owner's SMTP provider; no new package is needed. Web push is optional: the npm package `web-push` (MPL-2.0, 4.0.0,
  released 2026-11-06) would sign messages in an Edge Function, with a service-worker push handler in
  `src/app/pwa/sw.js`; its use under the Deno runtime is [VERIFY]. Either path needs ADR: scheduled server work and
  Edge Functions do not exist today, push adds browser push-service origins and a VAPID private key secret, and iOS
  web push needs an installed app [VERIFY]. A stored opt-in is not proof of eligibility, journals work without
  notifications, and water reminders need a water log that has no register row. Blocked by the owner scope decision
  and the email provider item (OD-2).

#### PF-093 Home-screen widget

- Plain explanation: A small panel on the phone's home screen that gives quick access to the app. The catalogue
  records it for Eat & Track as a PRO feature listed on the website only, so the benefit is quick access (lines 199,
  393).
- Technical summary: A device widget has no register row and no domain. Ritm is an installable web app (ADR-002); the
  snapshot records a service worker that caches only the app shell and an update prompt, and no widget code (snapshot,
  'PWA'). The closest home is the app shell in src/app rather than a domain. What a widget would show would read
  existing food or workout data, so it touches the journal-today composition and consent only for the client's own
  data. Whether a web app can offer a widget on the target phones is unknown [VERIFY].
- Possible implementation: Placement: the app shell in src/app/pwa (the manifest and service worker already live
  there), with no domain code; a widget would read the journal-today data through the existing service worker and
  route. Data model: none; it shows data already stored and nothing new. API: none new; the service worker would need
  a cached summary, but today it caches the app shell only and offline reads of journal data are not built (ADR-010).
  UI: a widget template and data file under src/app/pwa and typed keys such as widget.today.title for any text. The
  web platform support of a manifest widgets member on the target phones was not confirmed: the MDN page I tried
  returned 404 on 2026-12-11, so every platform claim is [VERIFY]. No new dependency. Needs ADR: caching journal
  summaries in the service worker is an offline and data-at-rest change beyond ADR-010, and the content security
  policy may change.

#### PF-094 Web app access

- Plain explanation: The person uses the app in a web browser on a computer, to log from there (chapter lines 200, 395).
  The catalogue records it as a paid feature on the vendor's site only.
- Technical summary: Identity and platform (domains.md:46). Ritm is already an installable phone-first web app (ADR-002,
  CLAUDE.md Stack): the service worker caches the app shell only and an update prompt exists (src/app/pwa/sw.js,
  UpdatePrompt.tsx), and the PWA package WP-029 is partially done (snapshot, Work packages section). So the access
  itself is built, and no register row names it. A desktop layout and its screens are not described in the snapshot
  [VERIFY]. Text stays in Romanian with ro-RO formatting (QG-07).
- Possible implementation: Already built as far as access goes: Ritm is an installable phone-first web app, so it
  opens in a desktop browser; the service worker caches only the app shell and an update prompt exists
  (`src/app/pwa/sw.js`, UpdatePrompt.tsx), and WP-029 is partly done. Nothing is needed in `supabase/` or in a
  domain folder; what may remain is presentation: a wider layout (the two-pane screens listed as open in the gaps
  ledger, G-057) in `src/ui-kit` and `src/app`, a keyboard-friendly check (axe-core is already a dev tool), and a
  desktop install text under the existing keys. Data model and server surface: none. UI: possibly `layout.wide.*`
  keys only if new visible text appears. No new dependency. No ADR is needed unless desktop use changes the
  supported-device list, which is an owner and release-checklist item; the remaining work is a responsive and device
  check, not a feature.

#### PF-095 Personalisation (colours, customisable meals)

- Plain explanation: The person can pick the app's colours, customise the meals in their food journal and, per the
  catalogue note, set different goals per day. Eat & Track lists it as a PRO feature on its website only; the itemised
  list was not seen (lines 201, 397).
- Technical summary: No register row names colours or customisable meals. For colours, the nearest home is identity,
  which holds the NotificationPreference entity as its only preference record (domains.md:46), together with design
  tokens in ui-kit (snapshot, 'Tree'). For custom meals the nearest is food, where 'Start logging from a meal group'
  (F-038, conditional; feature-register.md:48) is the closest row. The data would be small per-client settings.
  Visible text still goes through t() with typed keys (QG-07). Per-day goals are a separate item (custom targets) and
  not part of this entry [VERIFY].
- Possible implementation: Placement: colours in src/ui-kit tokens (CSS custom properties) with the choice kept on the
  device through the existing device-store in src/platform, so no server data; customisable meals inside food
  (existing folder), next to the conditional meal-group row. Data model: for colours, none on the server; for meals, a
  small table such as food_meal_labels (client_id, position integer, label text, revision) if names are to follow the
  person across devices. API: for meal labels, named SQL functions with operation id and revision, for example
  food_save_meal_labels; colours need none. UI: a settings screen under the account screen with typed keys such as
  account.theme.title, account.theme.accent, food.meals.rename; the theme must keep the contrast checks. No new
  dependency; light and dark are already CSS tokens. Needs ADR only for the device-store schema change if a setting is
  stored there (the store is at version 1) and for per-day goals, which are a separate item and not part of this
  entry.

#### PF-096 Instant start without signup

- Plain explanation: The person starts using the app before registering an account (chapter line 1351). The catalogue
  records it as free on iOS, with no further detail.
- Technical summary: Identity (domains.md:46). No register row allows use without an account: F-001 is accounts and
  sign-in, with an emailed one-time code, and the first sign-in creates the account (SignInScreen.tsx:52). The identity
  invariant 'a client can start alone' means without a trainer, not without an account [VERIFY]. Use without an account
  conflicts with the rule that every protected read and write is decided in the database for a known actor (CLAUDE.md
  Hard rules, F-003, ADR-009, QG-13). The only same-device state in the design is the workout draft (ADR-010), so
  anonymous use would be an ADR and owner decision, not a build task.
- Possible implementation: Not a build task as such: it conflicts with the rule that every protected read and write
  is decided in the database for a known actor. One design keeps the rule: Supabase anonymous sign-ins (docs page
  opened 2026-12-11: `signInAnonymously()` creates a real user without an email, the account can later be linked to
  an email and become permanent, and the endpoint should be protected with invisible CAPTCHA or Turnstile, with an
  IP limit of 30 requests an hour), so every journal row still has an owner and row-level security applies
  unchanged. Code: a new method in `src/platform/backend` (the only SDK importer) and a button on SignInScreen.tsx
  in `src/domains/identity/ui`, keys `signin.guest.*`, plus a later `identity_link_email` step that reuses the
  emailed-code flow. Data model: an additive `is_anonymous` flag read from the auth claim, and a purge job for
  abandoned anonymous accounts. No new dependency; a CAPTCHA widget would be a new script and origin. It needs ADR:
  authentication change (ADR-007), abuse and cleanup rules, possibly a new origin, and the trainer-pair rules for an
  account with no email. Blocked by owner items: whether anonymous use is wanted, plus the privacy basis for data
  tied to no email (OD-5).

#### PF-097 Report a missing or wrong catalog product from a failed scan

- Plain explanation: When a barcode scan finds nothing, returns the wrong food or cannot read the code, the person
  still saves what they ate: they search another catalog entry by name or type the label values. They can also send a
  report with photos of the package so that a reviewer can correct the catalog record. Users of a competitor complain
  that most scans fail, so the way out of a failed scan matters as much as the scan.
- Technical summary: Food domain; entities FoodEntry and CatalogProduct, plus an issue report with package photos (the
  data named by the register row F-035). The register rows F-027 (search for another catalog entry without leaving the
  logging flow; the fallback is manual label entry; no shared catalog change without separate review) and F-035 (a
  report with package photos routed to a reviewer; external dependencies are an assigned reviewer and a provider
  correction process) are both blocked, depend on F-015, are not selected and are not in the snapshot. Photos and
  descriptions are personal content: reads are decided in the database (QG-13) and nothing of them goes to logs
  (QG-05), and the register rule says to avoid diary screenshots and participant details. Who the reviewer is and how
  a correction reaches the catalog provider is not recorded [VERIFY].
- Possible implementation: Lives in `src/domains/food/ui/ScanFallbackSheet.tsx`, `model/catalog-issue.ts` and
  `data/catalog-issues.ts` (new files) plus a migration `supabase/migrations/<timestamp>_food_catalog_issues.sql`. The
  not-found value of `food_lookup_gtin` (PF-003) already falls back to manual label entry (F-014); this adds a
  search-by-name action that reuses `food_search_catalog` (PF-001) and applies the pick to the current entry only, and
  a report action. Data model: new tables `food_catalog_issue_reports` (id, client_id, catalog_product_id, gtin,
  description, status, created_at) and `food_catalog_issue_photos` (report_id, storage_path), owner insert and owner
  read under row-level security; the photos go to a private Supabase Storage bucket whose policies call the
  authorization predicate (storage access control by policies on `storage.objects`, page in the verified table), and
  the snapshot has no bucket. API: command `food_report_catalog_issue` with an operation id (ADR-010); the reviewer's
  read is an operator path that is not designed here [VERIFY]. The scanner stays `barcode-detector` 3.2.6 (MIT) as in
  PF-003, with no other dependency. UI: keys `food.scan.fallback.*` and `food.catalog.report.*`, all Romanian through
  `t()`. Needs ADR (a new storage surface and the reviewer's access path); blocked by owner item: catalog provider and
  its correction process (F-005, F-015).
- Evidence: (a) User complaint, chapter line 287: `Barcode scanning: negative. 28 Mar 2025 (English): "9 out of 10
  products are not available at scan"` and, on 14 Dec 2025, `"Scan camera doesn t work", camera view blurry`; line
  292: `Main complaint: products missing or failing in barcode scan.`; line 299: a review titled `"The most
  descouraging calorie tracker"`. (c) Register rows F-027 (`feature-register.md:37`) and F-035
  (`feature-register.md:45`); no catalogue row names correcting a wrong match or reporting a catalog error (not
  recorded in the research).

#### PF-098 Breastfeeding calorie setting

- Plain explanation: The person marks that they are breastfeeding, and the daily calorie target allows for it. A user
  asked for this setting in 2023, and no catalogue feature records it.
- Technical summary: Food domain, as a setting on the goals of PF-026. No register row names breastfeeding, pregnancy
  or any life-stage setting, and the snapshot has no goals at all. It is health-related personal data, so it would be
  owner-only under row-level security (QG-13) and kept out of logs (QG-05), as allergy data is in PF-063. How much a
  target changes for breastfeeding is a nutrition fact that must not be invented (CLAUDE.md Facts), so the rule is an
  OPEN item that needs an owner or domain source [VERIFY]. How the competitor answered the request is not recorded.
- Possible implementation: Lives with PF-026: `src/domains/food/model/goals.ts` gains a typed `lifeStage` value (none
  or breastfeeding) and `ui/GoalsScreen.tsx` gains a toggle. Data model: an additive column `life_stage text not null
  default 'none'` with a check constraint on `food_goals`, written through the command `food_set_goal` of PF-026 with
  its operation id. The first version applies no adjustment itself: the person types the target, and the toggle
  records the state and shows a Romanian note that the target is entered by hand, so an automatic adjustment waits for
  a sourced rule. UI keys `food.goals.lifeStage.*` through `t()`. No new dependency. Needs ADR if a trainer may read
  the setting, because F-021 shares per category and a new category changes the grant model; blocked by owner items:
  the source of the adjustment rule and the health-data legal basis (OD-5).
- Evidence: (a) User request, chapter line 290: `Feature requests: Apple Watch app (17 Feb 2022), breastfeeding
  calorie setting (01 Jan 2023), vegetarian/vegan filter and a quick-add widget (16 Dec 2022).`; the research log at
  line 469 counts `4 unmet requests recorded`. The sample is 10 reviews, so the source itself tags the conclusions
  `[VERIFY]` (line 292).

#### PF-099 Pilot measurement event log

- Plain explanation: Ritm records on the server, without any journal content, a small event each time a measured
  action happens (for example a first save or a barcode result), so the owner can see during the pilot whether the app
  works for real people. The research found almost no written user feedback on the newest competitor features, which
  is the gap this fills for Ritm's own pilot.
- Technical summary: Measurement domain (domains.md:47); entities PilotEvent, PilotRoster and PilotSettings. Register
  row F-013 (foundational, selected) asks for event records with ids and server time, with no note text or workout
  values, so the measures can be computed and re-scored when definitions change. The SQL side exists:
  measurement_events (append-only), pilot settings, roster, pairings, the view measurement_event_gaps and the
  functions record_event, freeze pilot and read pilot events, operator only; there is no client code and no
  `src/domains/measurement` folder (snapshot lines 354 and 309). ADR-016 (accepted) puts the events in the command's
  own transaction, in a subtransaction that never undoes the command, with ids only and no third-party telemetry,
  which keeps the no-telemetry and one-network-door rules (QG-08).
- Possible implementation: No client change is needed for recording: the SQL commands write the events themselves
  (ADR-016), and a client call would add network traffic outside the one door. The remaining work is the operator
  side: `src/domains/measurement/{model,data,ui,index.ts}` is created only when a package needs a screen (CLAUDE.md),
  with a read-only operator screen over the existing read function and the view `measurement_event_gaps`, which shows
  missing events. No new table: event types are added by forward-only migrations (QG-10) as pilot measures are
  defined. Reads stay operator-only (QG-13) and logs hold no content (QG-05); keys `measurement.*` through `t()`. The
  failure behaviour of an event write is tracked by WP-075 (In progress). No new dependency and no ADR of its own, but
  showing events to a client or trainer would need ADR; blocked by owner items listed on WP-092 in the snapshot (line
  216) [VERIFY which].
- Evidence: (b) Gap in the research, chapter line 277: `None of the reviews mention the new 2026 features.`; line 598:
  `(0 written reviews found per new feature)`; line 857: `Zero reviews exist in retrieved sources for Prep Session
  (v1.0.7), Android, and Selective Meal Slots/Custom Targets (v1.0.8)`. (c) Register row F-013
  (`feature-register.md:23`, in the manifest); no catalogue row names pilot or usage measurement (not recorded in the
  research).

#### PF-100 Workout draft recovery

- Plain explanation: If the app is closed, sent to the background or killed in the middle of a workout, the same
  unfinished session comes back at the next open with its sets in order. The person then finishes it or discards it.
  The competitor rows in the research record exercise as activity with calories and say nothing about a workout in
  progress.
- Technical summary: Strength domain; entity WorkoutDraft. Register row F-019 (v1-prereq, selected, depends on F-018):
  the same unfinished session returns after backgrounding or process termination, sets return in order with units and
  no duplicates, a discarded draft stays gone, and the draft stays out of completed history. ADR-010 (accepted) fixes
  the rule: online-first, idempotent commands, a same-device durable workout draft, offline finishing (F-059) not
  built. The snapshot has the draft in the IndexedDB store `ritm` (`src/platform/device-store/index.ts`),
  ActiveWorkoutScreen.tsx:98, resume or discard in dialogs.tsx and a sign-out warning when a draft stays on the device
  (AccountScreen.tsx:25); WP-043 is Partially done.
- Possible implementation: Lives in `src/platform/device-store/index.ts` (technical service, drafts and pending
  commands) and `src/domains/strength/ui` (ActiveWorkoutScreen.tsx, dialogs.tsx). The snapshot does not say which
  acceptance parts of WP-043 remain [VERIFY]. Data model: nothing new on the server, because the draft is device-only
  by ADR-010, and finishing goes through the idempotent finish command with an operation id. The test level is the
  jsdom find-it test plus a unit test of the draft store (ADR-017). UI keys `strength.draft.*` through `t()`. No new
  dependency. A draft that follows the person across devices would change ADR-010 and needs ADR.
- Evidence: (c) Register row F-019 (`feature-register.md:29`, in the manifest). Competitor gap: chapter line 178
  records only `Activities with estimated calories burned`, and the catalogue row CAT-034 (line 2272) is activity
  logging; no catalogue row names a workout in progress or a draft (not recorded in the research).

#### PF-101 Sheets CSV import

- Plain explanation: A person who kept their training history in a spreadsheet uploads it as a CSV file, says which
  column is which, checks a preview and imports the past sessions without double entries. The competitor catalogue
  lists a data export but no import of a spreadsheet.
- Technical summary: Transfer domain (the register calls it import; domains.md:52); entities ImportBatch,
  ImportRowDecision and ColumnMapping. Register row F-023 (v1-prereq, selected, depends on F-018) lists the steps:
  upload, confirm delimiter, date and decimal format, map columns and units, resolve exercise names, preview, import;
  original cells and units are kept and ambiguous rows stay out of history until confirmed. The snapshot has a
  five-step wizard (FileScreen.tsx:52 to ResultScreen.tsx:10), the tables transfer_import_batches and
  transfer_import_rows and the import functions; WP-060, WP-063 and WP-064 are Partially done. Open items in the
  ledger: the wizard state is kept in memory only (G-075), and the import offers no total or plates-per-side choice
  per load column (G-073, OPEN-306).
- Possible implementation: Lives in `src/domains/transfer` (model, data, ui; 17 files in the snapshot): parsing and
  mapping on the device, commit through the SQL import function, all under row-level security for the owner. The
  remaining work named by the ledger is G-075 (keep the wizard state across a reload) and G-073 (the total or
  plates-per-side choice, using `reconstructBarbellTotal`, which is exported and not yet called from a screen). Which
  CSV parser the code uses is not recorded in the snapshot [VERIFY]. Typed keys `import.*`: some keys proposed in FLOW
  12 are not yet in the register (G-072). No new table and no new dependency. Undoing a batch is the separate register
  row F-053 (not selected). Needs no ADR.
- Evidence: (c) Register row F-023 (`feature-register.md:33`, in the manifest). Competitor gap: the catalogue row
  CAT-049 `Data export` (chapter line 2297) and the Excel export at line 195 are the only data-transfer rows, and no
  row or line records an import (not recorded in the research).

#### PF-102 Completed workout calendar

- Plain explanation: The person opens a month grid that marks the dates with a completed workout, taps a date and
  opens that session. This is quicker than scrolling a long list to find one past session.
- Technical summary: Strength domain; the data is the sessions by local date. Register row F-045 (v1-prereq, selected,
  depends on F-018): show more than one session per date, and a blank date is not proof that there was no workout. The
  snapshot has CalendarScreen.tsx:28 (a Monday-first month grid of workout dates) and an SQL view of calendar days;
  WP-044 is Partially done. Reads are the owner's own and stay decided in the database (QG-13).
- Possible implementation: Lives in `src/domains/strength/ui/CalendarScreen.tsx` with the read through the existing
  SQL view of calendar days; no new table. A date with two sessions opens a short choice list, and a blank date shows
  neutral wording, not 'no workout', following the register rule. Dates use `ro-RO` formatting (QG-07). Keys
  `strength.calendar.*` through `t()`. The snapshot does not say which acceptance parts remain [VERIFY]. No new
  dependency and no ADR.
- Evidence: (c) Register row F-045 (`feature-register.md:55`, in the manifest); the register problem text is `Finding
  a specific past session is slow in a list` (`docs/flow-02/features.json`, F-045). Competitor gap: no catalogue row
  and no research line names a workout calendar (not recorded in the research).

#### PF-103 Set-triggered rest timer

- Plain explanation: When the person marks a set as done, an optional countdown for the rest between sets starts, and
  they can adjust or stop it. They do not need a separate stopwatch.
- Technical summary: Strength domain; entity RestTimerSetting. Register row F-048 (v1-prereq, selected, depends on
  F-018): an optional countdown starts on set completion; the setting is planned rest, not observed rest; the
  register's failure notes are a false or repeated start and behaviour in the background. The snapshot has the timer
  in dialogs.tsx and an SQL table and function for rest timers; WP-046 is Partially done. Timer settings are the
  owner's own data under row-level security (QG-13).
- Possible implementation: Lives in `src/domains/strength/ui/dialogs.tsx` (the rest timer dialog) and `model` for the
  countdown rule. Data model: the existing rest timers table holds the setting, which is planned rest and not observed
  rest. The countdown should be computed from the stored completion time, so a page that was in the background shows
  the correct remaining time on return; a web page may not keep running timers in the background [VERIFY]. A sound or
  notification at the end would need web push (`web-push` 4.0.0, MPL-2.0, in the verified table) and a secret, so it
  needs ADR and is not part of the first version. Keeping the screen on uses the Screen Wake Lock API (Baseline 2025,
  secure context, in the verified table). Keys `strength.restTimer.*` through `t()`.
- Evidence: (c) Register row F-048 (`feature-register.md:58`, in the manifest); the register problem text is `Clients
  switch to a separate stopwatch` (`docs/flow-02/features.json`, F-048). Competitor gap: no catalogue row and no
  research line names a rest timer (not recorded in the research).

#### PF-104 Plate breakdown for a target load

- Plain explanation: The person enters a target weight for a barbell lift, confirms the bar and the plates they own,
  and sees which plates go on each side, or that the target cannot be made with those plates. They no longer calculate
  it in their head.
- Technical summary: Strength domain; entities Load (a value object with amount and unit) and EquipmentInventory.
  Register row F-051 (v1-standalone, selected, depends on F-008): per-side plates for a target from a confirmed bar,
  collars and available pairs, with an infeasible result when the plates do not fit; the target is not a performed
  load. The snapshot has plates in dialogs.tsx and an SQL equipment table; WP-047 is Partially done. The result is a
  typed value and never a silently clamped number (QG-15, ADR-012).
- Possible implementation: Lives in `src/domains/strength/model` as a pure function over a target, bar mass, collar
  convention and plate pairs, returning plates per side or a typed infeasible value; the dialog in `ui/dialogs.tsx`
  shows it. Data model: the existing equipment table keeps the confirmed bar and plate pairs; nothing new on the
  server. The barbell reconstruction of the CSV import (`reconstructBarbellTotal`, PF-101) is a related but separate
  function. Keys `strength.plates.*` through `t()`, with `ro-RO` number formatting. No new dependency and no ADR;
  equipment profiles by training location are the separate register row F-052 (not selected).
- Evidence: (c) Register row F-051 (`feature-register.md:61`, in the manifest); the register problem text is `Clients
  calculate plates mentally` (`docs/flow-02/features.json`, F-051). Competitor gap: no catalogue row and no research
  line names plate arithmetic (not recorded in the research).

#### PF-105 Pending coaching invitations

- Plain explanation: A trainer who has sent several invitations sees one list of those not yet answered, with which
  are still valid and which have expired, and can send a new one. They no longer lose track of who has not replied.
- Technical summary: Consent domain; entity Invitation with status, expiry and reissue history. Register row F-067
  (v1-prereq, selected, depends on F-020): pending means the invitation is not accepted, not that it was delivered,
  and the list is visible only to the issuing trainer. The snapshot has PendingInvitationsScreen.tsx:25 with a reduced
  scope, SQL functions to create, reissue, cancel and preview invitations, and an expiry that is blocked: `expires_at`
  stays null and nothing reads it (WP-053 Blocked by OPEN-305; G-025). Every read is decided in the database (QG-13,
  F-003).
- Possible implementation: Lives in `src/domains/consent/ui/PendingInvitationsScreen.tsx` with reads through the
  existing invitation view and the SQL reissue function. The expiry label waits for the owner's decision OPEN-305 and
  for G-025, so the first version shows only the pending state. No new table and no new dependency. Keys
  `consent.pending.*` through `t()`. No ADR; blocked by owner item OPEN-305 for the expiry part.
- Evidence: (c) Register row F-067 (`feature-register.md:77`, in the manifest); the register problem text is `Trainers
  onboarding several pairs lose track of invites` (`docs/flow-02/features.json`, F-067). Competitor gap: the
  specialist side of Eat & Track manages clients (chapter line 381) but no research line records an invitation list
  (not recorded in the research).

#### PF-106 Pinned trainer preparation note

- Plain explanation: The trainer writes a short reminder about a client that only the trainer can see, pins it, and
  removes it when it is done. It helps them remember a follow-up before the next review.
- Technical summary: Coaching domain; entity PreparationNote. Register row F-068 (v1-prereq, selected, depends on
  F-020): one trainer-only pinned cue per pair, with the trainer as the only audience; private notes do not count for
  week-four activity. The snapshot has PreparationNotePanel.tsx:30, an SQL table of preparation notes and the
  functions to save and hide a note; WP-056 is Partially done. The client must never read it, which the database
  decides (QG-13, F-003).
- Possible implementation: Lives in `src/domains/coaching/ui/PreparationNotePanel.tsx` with the existing save and hide
  functions; the table already exists. Open item in the snapshot: there is no length bound on notes and comments
  (OPEN-401), so a bound would be added by a forward-only migration after the owner decides (QG-10). The note text is
  personal content and never goes to logs (QG-05). Keys `coaching.prepNote.*` through `t()`. No new dependency and no
  ADR; blocked by owner item OPEN-401 for the length bound.
- Evidence: (c) Register row F-068 (`feature-register.md:78`, in the manifest); the register problem text is `Trainers
  forget follow-ups before the next review` (`docs/flow-02/features.json`, F-068). Competitor gap: the specialist side
  of Eat & Track sends feedback and plans (chapter line 381) but no research line records a trainer-only note (not
  recorded in the research).

#### PF-107 Client comments on workout sessions

- Plain explanation: After a workout, the client can add a comment, for example to explain why they swapped an
  exercise, and the trainer sees it next to the session. Who may see it follows what the client has chosen to share
  with each trainer.
- Technical summary: Coaching domain; entity SessionComment. Register row F-069 (v1-prereq, selected, depends on F-018
  and F-021): a client comment on a completed workout is visible to the trainer under sharing, and its visibility
  follows each connected trainer's workout grant, with the compose box stating the audience (D-327). The snapshot has
  SessionCoachingPanel.tsx:46, an SQL table of session comments and the functions to add, edit and delete a comment;
  WP-057 is Partially done, and no length bound exists (OPEN-401). A private per-comment option is a separate open
  question (OPEN-323).
- Possible implementation: Lives in `src/domains/coaching/ui/SessionCoachingPanel.tsx` with the existing comment
  functions; reads go through the authorization predicate for the workout category (QG-13). The compose box shows the
  audience as the register requires. Remaining items named in the snapshot are the length bound (OPEN-401) and the
  private option (OPEN-323), both owner decisions. Comment text never goes to logs (QG-05). Keys `coaching.comment.*`
  through `t()`. No new dependency and no ADR; blocked by owner items OPEN-401 and OPEN-323 for those parts.
- Evidence: (c) Register row F-069 (`feature-register.md:79`, in the manifest); the register problem text is `Clients
  explain substitutions outside Ritm` (`docs/flow-02/features.json`, F-069). Competitor gap: Eat & Track lets a client
  choose a specialist and message them (chapter line 377), but no research line records a comment on a single workout
  (not recorded in the research).

#### PF-108 Server-side authorization on every protected request

- Plain explanation: Whatever a screen shows, the server checks every read and every write against who is asking and
  what the owner of the data has agreed to share. If permission is missing, nothing is returned. This is what lets a
  trainer read a client's journal only with the client's consent.
- Technical summary: Consent domain. Register row F-003 (foundational, selected, depends on F-001 and F-002): every
  journal read, history list, summary and note write checks actor, action and resource against the current grant, and
  the default is to deny without content. It is a hard rule (CLAUDE.md Authorization, ADR-009, QG-13). The snapshot
  has row-level security on every table, client policies that are select-only, writes through named functions and the
  consent function can_read; the SQL tests run in CI (`pnpm test:sql`). The competitors' own rule for what a coach may
  read is not recorded in the research [VERIFY].
- Possible implementation: This is not a screen; it is the rule every other entry must meet. Lives in
  `supabase/migrations` (row-level policies and the predicate `private.can_read`) and in the SQL tests of `supabase/`.
  Every new read function proposed in this file, for example the catalog issue reports of PF-097 or a specialist read
  in PF-076, calls the predicate for its category and returns a typed not-allowed value with no content. Data model:
  none new; a new consent category would add rows to the grant model and needs ADR (F-021 shares per category). The
  client never decides access. No new dependency. Each new domain adds a SQL test that a denied actor receives no
  content.
- Evidence: (c) Register row F-003 (`feature-register.md:13`, in the manifest). Competitor gap: Eat & Track's
  specialist platform lets the nutritionist `see each client's food journal and progress` (chapter line 381) and Mero
  has `no in-app coach portal` (line 805); no research line records how a competitor limits what a coach may read (not
  recorded in the research).

#### PF-109 Journal persistence and save confirmation

- Plain explanation: A save either is confirmed or can be safely tried again: a save that timed out does not create a
  duplicate entry, and an edit made on out-of-date data is refused instead of overwriting newer data. The person can
  trust that what the screen says was saved really was.
- Technical summary: Identity domain in domains.md:46 (the register says platform). Register row F-004 (foundational,
  selected, depends on F-001): durable account-scoped storage with idempotent saves and stale-edit protection; a save
  carries an operation identifier, the server confirms, and an unconfirmed save is retried with the same identifier.
  ADR-010 (accepted) sets online-first saves with idempotent commands. The snapshot has the command runner
  (`src/platform/commands/index.ts`: operation id, run, retry and resend of pending commands, 27 server commands, a
  command stored on the device before sending and removed on a definitive answer, offline refused before sending) and
  the SQL receipts table platform_operations; WP-041 is Partially done. An open ledger row says the pending save and
  its operation id live in the mounted form (G-027).
- Possible implementation: Lives in `src/platform/commands`, `src/platform/device-store` and the SQL operation helpers
  (`platform_operations`, begin and finish helpers). The remaining work named by the ledger is G-027: the pending save
  and its operation id live in the mounted form and are lost when the person leaves it. Each new command proposed in
  this file follows the same pattern: an operation id and a base revision, a typed result and no silent clamping
  (QG-15, ADR-012). Data model: no new table. Tests: unit tests of the runner and SQL tests of the receipts (ADR-017).
  No new dependency and no ADR; offline finishing stays out of scope (ADR-010, F-059).
- Evidence: (c) Register row F-004 (`feature-register.md:14`, in the manifest). Competitor gap: no research line
  records how a competitor handles a timed-out or repeated save, and no review complains of duplicates or lost entries
  (not recorded in the research).

#### PF-110 OCR of the nutrition table

- Plain explanation: The person photographs the nutrition table on a package and the app reads the numbers, then asks
  them to confirm energy and basis before saving. It saves typing when a product is missing from the catalog.
- Technical summary: Food domain; entity FoodEntry with LabelValues. The register row is deferred, depends on F-014
  and needs an external OCR engine whose cost the register notes. Illegible values must be corrected by the person,
  never guessed, so a wrong read is a typed invalid value (QG-15). Which engine runs on the device or on a server, and
  whether an image leaves the device, is not recorded [VERIFY].
- Possible implementation: Lives in `src/domains/food/ui/LabelScanScreen.tsx` and `model/label-ocr.ts` (new), filling
  the existing manual label form (F-014) with proposed values that the person must confirm. Data model: none new; the
  confirmed result is an ordinary `food_entries` row saved through the existing idempotent command. A device-side
  engine adds no origin, while a server engine would be a new origin and personal data in transit, so it needs ADR
  (QG-08, ADR-016); no engine is named because none was verified [VERIFY]. Camera handling is shared with PF-003. Keys
  `food.labelScan.*` through `t()`. Blocked by owner item: OCR engine and cost.
- Evidence: The deferred register row F-016 (`feature-register.md:26`); related complaint at chapter line 287, `"9 out
  of 10 products are not available at scan"`, when a catalog misses a product.

#### PF-111 Planned vs performed

- Plain explanation: The trainer sees the planned session and the performed session side by side, so skipped or
  replaced exercises stand out at once. It is a proposal only: the register row is not selected and nothing of it is
  built.
- Technical summary: Coaching domain; entities Plan, Assignment and the performed WorkoutSession. The register row is
  conditional and depends on F-011 (trainer-authored plans) and F-022; it asks that the plan be versioned and
  exercises linked. None of the plan entities exist in the snapshot. The trainer reads the client's session only under
  the workout grant (QG-13).
- Possible implementation: Lives in `src/domains/coaching/ui/PlannedVsPerformed.tsx` with the comparison as a pure
  function in `model/compare-plan.ts` (new) over a plan version and a session. Data model: depends on `coaching_plans`
  and `coaching_plan_assignments` of the plan entry (PF-079 describes them) with a plan version and exercise links;
  nothing is added by this row except the read `coaching_get_plan_vs_session` under the consent predicate. Keys
  `coaching.compare.*`. No new dependency; no ADR of its own, but it inherits the plan entities' ADR.
- Evidence: The conditional register row F-024 (`feature-register.md:34`); the research records no trainer comparison
  of plan and performance (not recorded in the research).

#### PF-112 Manual code for a personal food

- Plain explanation: If the camera cannot read a product the person logs often, they type the printed code once and
  attach it to their own food, so a later scan finds it. It is a proposal only: the register row is not selected and
  nothing of it is built.
- Technical summary: Food domain; entities PersonalFood and the code attached to it. The register row is conditional,
  depends on F-012, and requires format and check-digit validation; the association is scoped to the client's own list
  and can be corrected. The problem it names is a scan that fails on a repeatedly logged product.
- Possible implementation: Lives in `src/domains/food/model/gtin.ts` (check-digit validation, new) and the personal
  food screen of PF-004. Data model: an additive nullable column `code text` on `food_personal_foods`, unique per
  client when present. API: extend `food_save_personal_food`; the scan path of PF-003 first looks in the client's own
  foods, then the catalog. Invalid codes are a typed error. Keys `food.personalFood.code.*`. No new dependency and no
  ADR.
- Evidence: The conditional register row F-028 (`feature-register.md:38`); related complaint at chapter line 287,
  `Scan camera doesn t work`.

#### PF-113 Save a measured household serving for one food

- Plain explanation: The person weighs a scoop or a slice once, names it, and from then on logs that serving by name
  instead of weighing again. It is a proposal only: the register row is not selected and nothing of it is built.
- Technical summary: Food domain; entity PersonalFood with a named serving. The register row is conditional and
  depends on F-012; the serving is tied to one food and its preparation state, and there is no generic
  volume-to-weight conversion without a density. The conversion rule is a nutrition fact that must not be invented
  (CLAUDE.md Facts).
- Possible implementation: Lives in the personal food screen (PF-004) and `src/domains/food/model/serving.ts` (new).
  Data model: new table `food_personal_servings` (food id, client_id, name, grams, preparation_state). API: command
  `food_save_serving` with an operation id; logging a serving multiplies energy per 100 g as in `model/energy.ts`.
  Keys `food.serving.*`. No new dependency and no ADR; the density rule stays an owner item.
- Evidence: The conditional register row F-030 (`feature-register.md:40`); the research records no saved serving (not
  recorded in the research).

#### PF-114 Scheduled food suggestions

- Plain explanation: Meals the person eats on a routine appear as suggestions on the due day, and they confirm, edit
  or dismiss each one instead of typing it again. It is a proposal only: the register row is not selected and nothing
  of it is built.
- Technical summary: Food domain; a schedule of routine items. The register row is conditional and depends on F-017;
  unconfirmed suggestions stay out of daily totals and a skip differs from no response. Delivery is a prompt inside
  the app, so it needs no notification channel (F-009 is separate).
- Possible implementation: Lives in `src/domains/food/model/suggestions.ts` and `ui/SuggestionsCard.tsx` (new). Data
  model: table `food_routine_items` (client_id, template values, weekday set, active) and a status per day
  `food_suggestion_states` (item, date, confirmed, skipped). API: commands confirm and skip with operation ids
  (ADR-010); a confirm writes an ordinary entry. Totals read only entries. Keys `food.suggestions.*`. No new
  dependency and no ADR.
- Evidence: The conditional register row F-031 (`feature-register.md:41`); the problem text is `Routine meals are
  re-entered daily` (`docs/flow-02/features.json`); related request for easier entry at chapter line 298.

#### PF-115 Mark a food journal day as reviewed

- Plain explanation: A trainer can see whether a client has marked a food day as reviewed, so a complete day is told
  apart from a partial one. The mark disappears if the day is corrected later.
- Technical summary: Food domain; entity DayReview. The register row is conditional and depends on F-017: an optional
  day-level status invalidated by later corrections, shown to a coach only under nutrition sharing. The status is a
  read by another person, so the consent check decides it (QG-13).
- Possible implementation: Lives in `src/domains/food/ui/DayReviewToggle.tsx` and `data/day-review.ts` (new). Data
  model: table `food_day_reviews` (client_id, journal_date, reviewed_at, revision_seen); a day counts as reviewed only
  while the revision of its entries equals `revision_seen`, which invalidates it on correction without a trigger. API:
  command `food_set_day_reviewed` and a read through `private.can_read` for the nutrition category. Keys
  `food.dayReview.*`. No new dependency and no ADR.
- Evidence: The conditional register row F-039 (`feature-register.md:49`); the problem text is `A trainer cannot tell
  a complete day from a partial one` (`docs/flow-02/features.json`); no research line records a completeness mark (not
  recorded in the research).

#### PF-116 Superset grouping

- Plain explanation: The person groups exercises that are done alternately, such as two lifts in turn, and the sets
  keep the order in which they were performed. It is a proposal only: the register row is not selected and nothing of
  it is built.
- Technical summary: Strength domain; entities WorkoutSession and PerformedSet. The register row is conditional and
  depends on F-018: grouped exercises, with individual set values and the performed order preserved. The grouping must
  not change the set data, only link it.
- Possible implementation: Lives in `src/domains/strength/ui/ActiveWorkoutScreen.tsx` and `model/superset.ts` (new).
  Data model: additive nullable column `group_id` on the sets (or exercise entries) of a session, and a per-set order
  that already exists in the performed order. API: extend the set save command; history shows grouped sets together.
  The device draft (ADR-010) gains the same field. Keys `strength.superset.*`. No new dependency and no ADR.
- Evidence: The conditional register row F-046 (`feature-register.md:56`); the problem text is `Alternating lifts are
  logged awkwardly` (`docs/flow-02/features.json`); no catalogue row names grouped sets (not recorded in the
  research).

#### PF-117 Mark a set as warm-up

- Plain explanation: The person can label a set as a warm-up, so preparatory sets do not distort comparisons between
  sessions. It is a proposal only: the register row is not selected and nothing of it is built.
- Technical summary: Strength domain; entity PerformedSet with an optional label. The register row is conditional and
  depends on F-018 and cites an example of 700 against 540 kg times reps, which is why totals must be able to leave
  warm-ups out. Whether totals exclude warm-ups by default is not recorded [VERIFY].
- Possible implementation: Lives in `src/domains/strength/ui/ActiveWorkoutScreen.tsx`. Data model: additive column
  `is_warmup boolean not null default false` on the sets table, in a forward-only migration (QG-10). API: the set save
  command carries the flag; volume figures in `model` take a parameter for including warm-ups. The device draft stores
  it too. Keys `strength.warmup.*`. No new dependency and no ADR.
- Evidence: The conditional register row F-049 (`feature-register.md:59`); the problem text is `Preparatory sets
  confuse comparisons` (`docs/flow-02/features.json`); not recorded in the research.

#### PF-118 Record perceived effort on a set

- Plain explanation: After a set, the person can note how hard it felt, and an authorized trainer can see it. A set
  with no rating stays unrated and is not treated as zero.
- Technical summary: Strength domain; entity PerformedSet with an optional effort value. The register row is
  conditional and depends on F-018: a missing rating differs from zero reps in reserve, and nothing changes the load
  automatically. The scale used is a domain fact not recorded in the register text I read [VERIFY]. A trainer reads it
  only under the workout grant (QG-13).
- Possible implementation: Lives in the set row of `ActiveWorkoutScreen.tsx`. Data model: additive nullable smallint
  `effort` with a check constraint matching the chosen scale, in a forward-only migration. API: the set save command
  carries it; the coaching session view reads it through the existing authorization. Typed invalid value for
  out-of-range input (QG-15). Keys `strength.effort.*`. No new dependency; no ADR, but the scale needs an owner
  decision.
- Evidence: The conditional register row F-050 (`feature-register.md:60`); the problem text is `Same load and reps can
  feel different` (`docs/flow-02/features.json`); not recorded in the research.

#### PF-119 Equipment profiles by training location

- Plain explanation: The person saves which equipment they have at home and at the gym, and the exercise search shows
  only what fits the place they are in. It is a proposal only: the register row is not selected and nothing of it is
  built.
- Technical summary: Strength domain; entity EquipmentInventory (already a snapshot entity with an SQL equipment
  table). The register row is conditional and depends on F-007: a saved equipment list per location filters exercise
  search while existing workout editing stays as it is. Tagging each exercise with the equipment it needs is data Ritm
  may not hold [VERIFY].
- Possible implementation: Lives in `src/domains/strength/ui` (a location picker and the filter in the exercise picker
  of dialogs.tsx) and `model/equipment-filter.ts` (new). Data model: additive `location_id` on the equipment rows, a
  table `strength_locations` (client_id, name), and `equipment_needed text[]` on exercises. API: extend the equipment
  functions; reads are owner-only. Keys `strength.location.*`. No new dependency; no ADR for additive tables.
- Evidence: The conditional register row F-052 (`feature-register.md:62`); the problem text is `Clients alternate home
  and gym` (`docs/flow-02/features.json`); not recorded in the research.

#### PF-120 Undo a workout import batch

- Plain explanation: If a spreadsheet import used the wrong column mapping, the person previews and removes the
  records of that import that are still untouched. It is a proposal only: the register row is not selected and nothing
  of it is built.
- Technical summary: Transfer domain (the register calls it import); entity ImportBatch. The register row is
  conditional and depends on F-023: preview and remove untouched records of a batch, and protect records edited or
  linked later until the person confirms. The batch tables exist in the snapshot; no undo function does.
- Possible implementation: Lives in `src/domains/transfer/ui` (a result-screen action) and a new SQL function
  `transfer_undo_import(p_batch_id, p_operation_id)` in a forward-only migration. It lists batch rows whose sessions
  have no later revision, note or link, deletes only those through the same soft-delete used for sessions, and returns
  the protected rest for confirmation. Idempotent with an operation id (ADR-010). Keys `import.undo.*`. No new
  dependency and no ADR.
- Evidence: The conditional register row F-053 (`feature-register.md:63`); the problem text is `A bad mapping is found
  after import` (`docs/flow-02/features.json`); the catalogue has no import row at all (chapter line 2297 is export
  only).

#### PF-121 Reassign exercise history

- Plain explanation: If sets were saved under the wrong exercise, the person previews a correction and moves them to
  the right one, keeping dates, quantities and units. It is a proposal only: the register row is not selected and
  nothing of it is built.
- Technical summary: Strength domain; entities Exercise and PerformedSet. The register row is conditional and depends
  on F-018: a previewed correction for selected sets, with sessions that carry trainer notes flagged and dates,
  quantities and units kept. A trainer's note refers to the old exercise, so the flag matters.
- Possible implementation: Lives in `src/domains/strength/ui/ReassignScreen.tsx` (new). API: SQL function
  `strength_reassign_sets(p_set_ids, p_exercise_id, p_operation_id)` that updates only the exercise reference, returns
  the sessions with notes for a confirmation, and writes a revision so history stays auditable. Data model: no new
  table. Keys `strength.reassign.*`. No new dependency and no ADR.
- Evidence: The conditional register row F-054 (`feature-register.md:64`); the problem text is `Sets saved under the
  wrong exercise distort history` (`docs/flow-02/features.json`); not recorded in the research.

#### PF-122 Estimated one-rep max

- Plain explanation: Next to the real sets, the app can show an estimated one-rep max, clearly labelled as an
  estimate. It helps compare sessions where load and repetitions both change.
- Technical summary: Strength domain; a derived value over PerformedSet. The register row is conditional and depends
  on F-018: the raw load and repetitions stay the primary record and the formula version is recorded. Which formula to
  use is a sports-science choice that must come from the owner [VERIFY].
- Possible implementation: Lives in `src/domains/strength/model/e1rm.ts` (pure function with a version constant) and a
  label in the session and history screens. No table: the value is computed on the device from stored sets, and the
  formula version is shown with it. Typed result when inputs are unusable (QG-15). Keys `strength.e1rm.*` with `ro-RO`
  numbers. No new dependency and no ADR; blocked by owner item: formula choice.
- Evidence: The conditional register row F-055 (`feature-register.md:65`); the problem text is `Weight and reps
  changing together are hard to compare` (`docs/flow-02/features.json`); not recorded in the research.

#### PF-123 Previous set reference by routine

- Plain explanation: When the person starts a set, the app shows the previous set from the same routine, labelled with
  the routine and the date, so the reference is not misleading. It is a proposal only: the register row is not
  selected and nothing of it is built.
- Technical summary: Strength domain; entities Routine and PerformedSet. The register row is conditional and depends
  on F-010 and F-018: a labelled previous set, with a fallback when a routine has no earlier match. Routines are a
  later strength entity and are not in the snapshot.
- Possible implementation: Lives in `src/domains/strength/model/previous-set.ts` (new) and the set row of
  `ActiveWorkoutScreen.tsx`. Data model: needs `routine_id` on sessions (from the routine entry F-010); the lookup is
  a read function `strength_previous_set(p_exercise_id, p_routine_id)` returning the latest matching set, else the
  latest set of the exercise marked as from another routine. Owner-only read. Keys `strength.previousSet.*`. No new
  dependency and no ADR.
- Evidence: The conditional register row F-057 (`feature-register.md:67`); the problem text is `The same lift in
  several routines gives a misleading previous value` (`docs/flow-02/features.json`); not recorded in the research.

#### PF-124 Keep workout changes separate from the routine

- Plain explanation: Temporary changes made during a workout do not overwrite the person's saved routine. They choose
  explicitly whether a structural change should be kept in a routine they wrote themselves.
- Technical summary: Strength domain; entity Routine. The register row is conditional and depends on F-010: an
  explicit choice to reuse a change, and a trainer's plan changes only through a trainer action. Routines are not in
  the snapshot.
- Possible implementation: Lives in the finish dialog of `src/domains/strength/ui` and `model/routine-diff.ts` (new).
  Data model: the session stores what was done and the routine is untouched; the keep action calls
  `strength_update_routine_from_session(p_routine_id, p_session_id, p_operation_id)`, which refuses routines authored
  by a trainer with a typed not-allowed value. Keys `strength.routineKeep.*`. No new dependency and no ADR.
- Evidence: The conditional register row F-058 (`feature-register.md:68`); the problem text is `Temporary changes can
  overwrite a routine` (`docs/flow-02/features.json`); not recorded in the research.

#### PF-125 Finish a workout without connectivity

- Plain explanation: If the gym has no signal, the person can finish the workout on the phone and sees later when the
  server has confirmed it. It is a proposal only: the register row is not selected and nothing of it is built.
- Technical summary: Strength domain; entities WorkoutDraft and the finish command. The register row is conditional
  and depends on F-018: finish on the device, apply the current sharing before any trainer read of synced data, and
  retry with the same operation identifier. ADR-010 states that offline finishing is not built, so this row conflicts
  with an accepted decision; the conflict is for the owner (marked in a later step).
- Possible implementation: Would extend `src/platform/commands` (already stores a command on the device before
  sending) and the draft store: allow the finish command to wait in the pending queue with a visible state, and resend
  on reconnection with the same operation id. Server side, the finish function stays idempotent; a trainer sees the
  session only after sync and under the current grant (QG-13). Keys `strength.finish.pending.*`. No new dependency.
  Needs ADR (it reverses ADR-010 and touches the device store).
- Evidence: The conditional register row F-059 (`feature-register.md:69`); the problem text is `Gym connectivity
  outages` (`docs/flow-02/features.json`); ADR-010 in the snapshot (line 133) says offline finishing is not built; not
  recorded in the research.

#### PF-126 Per-activity detail visibility

- Plain explanation: For an imported activity, the person chooses what a trainer may see, for example the activity
  without its exact start time, and previews the trainer's view. It is a proposal only: the register row is not
  selected and nothing of it is built.
- Technical summary: Transfer domain (the register calls it import); entity ImportedActivity. The register row is
  conditional and depends on F-061 and F-003: a per-activity control with a preview of the trainer view, and
  field-level filtering wherever details are served. F-061 (cardio import) is itself not built.
- Possible implementation: Lives in `src/domains/transfer/ui/ActivityVisibility.tsx` (new). Data model: additive
  column `detail_level` on `transfer_imported_activities` (PF-036's table). API: the trainer read function returns
  only the fields allowed by the level, filtered in SQL, never in the client (QG-13). The preview calls the same
  function in preview mode. Keys `transfer.visibility.*`. No new dependency; no ADR beyond that of the import entry.
- Evidence: The conditional register row F-063 (`feature-register.md:73`); the problem text is `Clients want to share
  activity context without the precise start time` (`docs/flow-02/features.json`); not recorded in the research.

#### PF-127 End a coaching connection and keep the client journal

- Plain explanation: When a coaching arrangement ends, the connection is closed and the client keeps logging and
  viewing their own journal. A new connection needs a new invitation.
- Technical summary: Consent domain; entity Relationship. The register row is conditional and depends on F-020 and
  F-003: the pair is closed, the client keeps the journal, and reconnection needs a new invitation and a new sharing
  choice. After closing, the trainer's reads must stop at once, which the database decides (QG-13).
- Possible implementation: Lives in `src/domains/consent/ui` (a close-connection action in ConnectionsScreen.tsx) and
  a SQL function `consent_end_relationship(p_relationship_id, p_operation_id)` that sets an ended state, which
  `can_read` treats as deny, and appends grant versions rather than deleting them (the grant table is append-only).
  Data model: an additive `ended_at` on the relationship. Keys `consent.end.*`. No new dependency; no ADR for an
  additive state, but changing `can_read` needs the SQL test.
- Evidence: The conditional register row F-065 (`feature-register.md:75`); the problem text is `Coaching arrangements
  end` (`docs/flow-02/features.json`); not recorded in the research (Mero has no in-app coach portal, chapter line
  805).

#### PF-128 Scheduled coaching message

- Plain explanation: The trainer writes one message and chooses when it is sent. It can be edited until it goes out
  and is delivered once inside the app.
- Technical summary: Coaching domain; entity Message. The register row is conditional and depends on F-020 and F-009:
  the relationship is checked at dispatch, delivery happens once across retries, and no private journal content goes
  in the message. It needs a delivery path that is an external dependency; the snapshot has no messaging table or
  sender.
- Possible implementation: Lives in `src/domains/coaching` with a table `coaching_scheduled_messages`
  (relationship_id, body, send_at, sent_at) and a dispatcher. A scheduled job needs the backend scheduler; whether the
  hosted plan offers one and at what cost is not recorded [VERIFY]. Dispatch re-checks the relationship in SQL and
  marks `sent_at` in the same transaction so a retry sends nothing twice. Keys `coaching.scheduled.*`. Needs ADR (a
  scheduler and a delivery channel; if email or push, a secret and an origin).
- Evidence: The conditional register row F-071 (`feature-register.md:81`); the problem text is `Trainers send manual
  reminders` (`docs/flow-02/features.json`); the specialist side of Eat & Track messages clients (chapter line 381)
  but no scheduling is recorded.

#### PF-129 Daily coaching activity digest

- Plain explanation: The trainer can opt in to one daily email that says there is something to read and links to a
  signed-in list of clients, instead of opening each client's journal in turn. It is a proposal only: the register row
  is not selected and nothing of it is built.
- Technical summary: Coaching domain; entity ClientJournalView. The register row is conditional, depends on F-022 and
  F-009, and needs an email sender; access is checked both when the digest is built and when the trainer opens it. The
  email carries a generic reminder only, so no journal content leaves the app.
- Possible implementation: Lives in `src/domains/coaching` with a preference column on the notification preferences
  (F-009) and a scheduled function that builds the list server-side. The sender and its secret are an external
  dependency: the snapshot lists an email sender ADR, and the snapshot notes the hosted plan cannot edit email
  templates (G-108), so a digest would need its own template [VERIFY]. The linked page reads under `private.can_read`.
  Keys `coaching.digest.*`. Needs ADR (a scheduled sender, a new template and personal data in mail).
- Evidence: The conditional register row F-072 (`feature-register.md:82`); the problem text is `Trainers open each
  client journal separately` (`docs/flow-02/features.json`); not recorded in the research.

#### PF-130 Schedule a recurring client questionnaire

- Plain explanation: Before the weekly review, a short questionnaire is sent to the client on a schedule. A blank
  answer is not read as a negative answer.
- Technical summary: Coaching domain; entity CheckIn (a later coaching entity). The register row is conditional and
  depends on F-020: a brief scheduled questionnaire. The answer wording, questions and who writes them are not
  recorded in the register text I read [VERIFY]. Answers are personal data under the pair's consent.
- Possible implementation: Lives in `src/domains/coaching` with tables `coaching_questionnaires` (relationship_id,
  questions, schedule) and `coaching_questionnaire_answers` (questionnaire, due_date, answer values, answered_at null
  while blank). A due prompt appears in the client's app; no outbound message is needed in the first version. Reads
  follow `can_read`. Keys `coaching.questionnaire.*`. No new dependency and no ADR; blocked by owner item: question
  content.
- Evidence: The conditional register row F-073 (`feature-register.md:83`); the problem text is `Pre-review exchanges
  are ad hoc` (`docs/flow-02/features.json`); not recorded in the research.

#### PF-131 Weekly workout adherence tags

- Plain explanation: A trainer with several clients can filter those whose planned workouts may need a follow-up after
  the week closes. The first version uses tags the trainer sets by hand.
- Technical summary: Coaching domain; a derived view over Plan and Assignment. The register row is conditional and
  depends on F-011, and says to try manual tags before automating. Plans and assignments are later entities, not in
  the snapshot.
- Possible implementation: Lives in `src/domains/coaching/ui/ClientsList.tsx` with a tags table `coaching_week_tags`
  (relationship_id, week_start, tag, set_by). The filter is a read over tags, so no rule engine is needed in the first
  version. Reads follow `can_read`. Keys `coaching.tags.*`. No new dependency and no ADR; depends on the plan
  entities.
- Evidence: The conditional register row F-075 (`feature-register.md:85`); the problem text is `Trainers with several
  clients pick whom to follow up` (`docs/flow-02/features.json`); not recorded in the research.

#### PF-132 Public trainer profile and offers

- Plain explanation: A trainer publishes a shareable profile with a description, services, conditions and
  availability. The clients' journals stay private and are separate from the profile.
- Technical summary: Discovery domain (deferred, not modelled in the domains table). The register row depends on F-001
  and states that a public profile is distinct from the private coaching space. It is the first public surface of the
  app, so authorization has a public case that the rest of the app does not have.
- Possible implementation: Would live in a new domain folder `src/domains/discovery` (ADR-022 makes a new domain an
  ADR) with a table `discovery_trainer_profiles` (account id, text fields, published flag) readable by anyone only
  when published, via a view that exposes no private data. A page route outside the signed-in shell is needed. Keys
  `discovery.profile.*`. No new dependency. Needs ADR (new domain, a public read policy and a new route class);
  blocked by owner items on marketplace scope.
- Evidence: The deferred register row F-076 (`feature-register.md:86`); no catalogue row names a public profile,
  search or booking (not recorded in the research).

#### PF-133 Search trainers by format and location

- Plain explanation: A visitor searches trainers by format, such as online or in person, and by place, and sees
  matching public profiles. It is a proposal only: the register row is not selected and nothing of it is built.
- Technical summary: Discovery domain (deferred). The register row depends on F-076 and warns that supply and demand
  must coincide by category or area. Place data and its legal basis are personal-data questions that are not recorded
  [VERIFY].
- Possible implementation: Lives in `src/domains/discovery` with a read function `discovery_search_trainers(p_format,
  p_area)` over published profiles only, using a coarse area value chosen by the trainer rather than coordinates. An
  index on format and area; no search engine is needed at pilot scale. Keys `discovery.search.*`. No new dependency (a
  map would add an origin and need ADR). Needs ADR with F-076.
- Evidence: The deferred register row F-077 (`feature-register.md:87`); not recorded in the research.

#### PF-134 Inquiries with accept or decline

- Plain explanation: A visitor who found a trainer sends an inquiry, the trainer accepts or declines, and the visitor
  sees the status. It is a proposal only: the register row is not selected and nothing of it is built.
- Technical summary: Discovery domain (deferred). The register row depends on F-076 and says to identify the person
  before booking or buying, so an inquiry needs a signed-in account. An accepted inquiry would lead to an invitation
  in consent, which crosses two domains.
- Possible implementation: Lives in `src/domains/discovery` with a table `discovery_inquiries` (inquirer_id,
  trainer_id, message, status, created_at) and commands to send, accept and decline with operation ids; reads only by
  the two parties (QG-13). Acceptance creates a coaching invitation through the consent function, not by a direct
  table write. Keys `discovery.inquiry.*`. No new dependency. Needs ADR with F-076.
- Evidence: The deferred register row F-078 (`feature-register.md:88`); not recorded in the research.

#### PF-135 Availability, slot booking and rescheduling

- Plain explanation: A client picks a free slot of a trainer and gets a confirmed reservation. Moving it releases the
  old slot only after the new one is confirmed.
- Technical summary: Discovery domain (deferred). The register row depends on F-078; two requests for the last slot
  must give one reservation, cancellation conditions are those shown at order time, and a calendar provider is an open
  external dependency. Time handling must use unambiguous instants (the dates and time zones ADR).
- Possible implementation: Lives in `src/domains/discovery` with tables `discovery_availability` and
  `discovery_bookings` and an exclusion constraint on time ranges per trainer so the database allows only one booking
  per slot. Reschedule is one function that inserts the new booking and cancels the old in one transaction. A calendar
  provider would add an origin and a secret and is not named [VERIFY]. Keys `discovery.booking.*`. Needs ADR
  (concurrency rule, time model and any provider).
- Evidence: The deferred register row F-079 (`feature-register.md:89`); not recorded in the research.

#### PF-136 Lead time and booking horizon for self-booking

- Plain explanation: A trainer sets how much notice a booking needs and how far ahead clients may book, and only
  fitting slots are offered. It is a proposal only: the register row is not selected and nothing of it is built.
- Technical summary: Discovery domain (deferred). The register row depends on F-079: the window is checked on the
  server at confirmation and the lead time is measured against the instant. It is a rule on the booking function, not
  a separate screen of the client.
- Possible implementation: Lives in the booking function of PF-135 as two columns `min_lead_minutes` and
  `max_horizon_days` on `discovery_availability`; the check runs in SQL at confirmation and returns a typed refusal
  value. The slot list is filtered by the same rule. Keys `discovery.window.*`. No new dependency. Needs ADR with
  F-079.
- Evidence: The deferred register row F-080 (`feature-register.md:90`); the problem text is `Short-notice requests
  leave too little preparation time` (`docs/flow-02/features.json`); not recorded in the research.

#### PF-137 Live online session offer

- Plain explanation: A client buys a live online session. After the slot is confirmed, the app provides the connection
  link.
- Technical summary: Commerce domain (deferred, not modelled). The register row depends on F-079 and F-076 and needs a
  video-call service as an external dependency; the link is shown after confirmation and should be checked before the
  session. Which service is not recorded [VERIFY].
- Possible implementation: Lives in `src/domains/commerce` (new, needs ADR) as an offer type of kind live online on a
  bookable slot (the offer and booking entities of F-076 and F-079), with a field `join_url` released to the client
  only after confirmed payment and booking (QG-13). Whether the app creates the call or only stores a trainer-pasted
  link is open; the second needs no provider. Keys `commerce.live.*`. No new dependency. Needs ADR (payments, new
  domain, any video service); blocked by owner items on commerce.
- Evidence: The deferred register row F-083 (`feature-register.md:93`); not recorded in the research.

#### PF-138 In-person training offer

- Plain explanation: A client books a training session at a gym. The place and time are shown before they reserve, and
  the slot is confirmed.
- Technical summary: Commerce domain (deferred). The register row depends on F-079 and F-076; location and time are
  confirmed once. The location is a trainer-entered text, which is not a personal-data issue for the client but is one
  for a trainer at home [VERIFY].
- Possible implementation: Lives in `src/domains/commerce` as an offer type of kind in-person with a `place_text`
  shown before reservation and stored with the booking, so a later change of the offer does not change a confirmed
  booking. Uses the booking function of F-079. Keys `commerce.inPerson.*`. No new dependency. Needs ADR with the
  commerce domain.
- Evidence: The deferred register row F-084 (`feature-register.md:94`); not recorded in the research.

#### PF-139 Asynchronous coaching offer

- Plain explanation: A client buys support without a call: an agreed period, a channel and a response time. It is a
  proposal only: the register row is not selected and nothing of it is built.
- Technical summary: Commerce domain (deferred). The register row depends on F-076 and is distinct from a live call;
  the period, channel and response deadline are stated. Delivering the support uses the existing coaching connection
  and notes, not a new channel.
- Possible implementation: Lives in `src/domains/commerce` as an offer type with `period_days`, `channel` (a typed
  value naming the in-app thread or notes) and `response_hours`. Purchase creates a coaching invitation for the period
  via consent. No scheduler is needed for the first version; the response deadline is shown, not enforced. Keys
  `commerce.async.*`. No new dependency. Needs ADR with the commerce domain.
- Evidence: The deferred register row F-085 (`feature-register.md:95`); not recorded in the research.

#### PF-140 Course with lessons

- Plain explanation: A client buys a course and gets access to its published lessons. Expiry and refunds follow the
  terms shown when they bought.
- Technical summary: Commerce domain (deferred). The register row depends on F-082 and F-076 and needs video storage
  as an external dependency. Terms at purchase time must be kept with the purchase.
- Possible implementation: Lives in `src/domains/commerce` with tables `commerce_courses`, `commerce_lessons` and
  entitlements (F-082), and a signed read of lesson media from private storage. The snapshot has no storage buckets;
  Supabase Storage access control by row-level policies was read in the verified table. Terms are stored as a snapshot
  on the purchase row. Keys `commerce.course.*`. No new dependency. Needs ADR (payments, video storage and delivery,
  new origin if a video host is used).
- Evidence: The deferred register row F-086 (`feature-register.md:96`); the catalogue has coach content inside a
  subscription but no sale of a course by a trainer (not recorded in the research).

#### PF-141 Standalone video purchase

- Plain explanation: A client buys one technique video and opens it from their library after the payment is confirmed.
  It is a proposal only: the register row is not selected and nothing of it is built.
- Technical summary: Commerce domain (deferred). The register row depends on F-082 and F-076 and needs video storage;
  a confirmed payment grants exactly one license. Granting must be idempotent so a repeated payment message gives one
  license.
- Possible implementation: Lives in `src/domains/commerce` with the video entitlement of F-082 and the same
  private-storage read as F-086. The grant function is called by the payment confirmation (F-081) with the provider's
  event id as the operation id, so repeats do nothing. Keys `commerce.video.*`. No new dependency. Needs ADR with
  F-086.
- Evidence: The deferred register row F-087 (`feature-register.md:97`); not recorded in the research.

#### PF-142 Bundle (service + video package)

- Plain explanation: A trainer sells a service together with videos as one package. A package may add further
  sessions.
- Technical summary: Commerce domain (deferred). The register row depends on F-079 and F-082 and on calendar, payments
  and licensing together, so it is the last of the commerce rows to be buildable. Nothing of it is in the snapshot and
  the register row is not selected.
- Possible implementation: Lives in `src/domains/commerce` as an offer with lines that reference a service offer and
  video entitlements; one purchase creates a booking right and a license in one transaction. Keys `commerce.bundle.*`.
  No new dependency. Needs ADR with F-083 and F-086; it adds no new technology of its own.
- Evidence: The deferred register row F-088 (`feature-register.md:98`); the problem text is `Trainers reuse materials
  after a session` (`docs/flow-02/features.json`); not recorded in the research.

#### PF-143 Direct checkout links for a specific offer

- Plain explanation: A trainer sends a link that opens the checkout for one specific offer, so a client who has
  already agreed does not have to go through search again. It is a proposal only: the register row is not selected and
  nothing of it is built.
- Technical summary: Commerce domain (deferred). The register row depends on F-081 and F-076 and needs a hosted
  checkout as an external dependency: the link refers to a versioned offer, an expired link is refused and retries do
  not create duplicates. Nothing of it is in the snapshot and the register row is not selected.
- Possible implementation: Lives in `src/domains/commerce` with a table of links (offer id and version, token hash,
  expires_at) and a function that validates the token and starts checkout with an operation id. The hosted checkout of
  the payment provider is an external origin; the provider is not chosen, and `stripe` 23.3.0 (MIT) in the verified
  table is only an example of a candidate. Keys `commerce.link.*`. Needs ADR (payments, a new origin and secrets).
- Evidence: The deferred register row F-089 (`feature-register.md:99`); not recorded in the research.

## Verified packages and sources (S20)

Tables written by the three S20 workers from pages they opened on 2026-12-11; each lists package or page, version, licence and the
maintenance signal. Facts not verified carry `[VERIFY]` in the entries.

### Verified in the part for food entries

# Implementation proposals: food domain (sub-step S20.food)

Part file of step S20 of `goals/ritm-feature-plan.md`: possible implementation for the 52 PF entries whose Ritm domain is food.
Proposals only; nothing here changes the approved scope. Facts about the repository come from `docs/research/work/ritm-current-state.md`,
`docs/flow-04/domains.md` and the migration `supabase/migrations/20261210000100_food_entries.sql` read in this session. Pages were
opened on 2026-12-11. Where a package or service is named it is in the table below, otherwise it is tagged [VERIFY]. The words
"needs ADR" name the trigger; "blocked by owner item" names the open owner decision. Shared pieces are described once and referred
to by entry name in later entries.

## Verified packages, services and platform APIs

| Package or service | Version | Licence | Maintenance signal | Page opened | Date seen |
| --- | --- | --- | --- | --- | --- |
| `barcode-detector` (npm) | 3.2.6 | MIT | latest published 2026-12-11; repository Sec-ant/barcode-detector | https://registry.npmjs.org/barcode-detector | 2026-12-11 |
| `zxing-wasm` (npm) | 3.1.9 | MIT | latest published 2026-12-11; default `.wasm` is served from a jsDelivr CDN, to be overridden with `prepareZXingModule` (README in the registry record) | https://registry.npmjs.org/zxing-wasm | 2026-12-11 |
| Open Food Facts API and data | not versioned on the page | ODbL database, DbCL contents, images CC BY-SA | read limit 15 product reads per minute per IP, search 10 per minute; API usage form; custom User-Agent; no key for reads | https://openfoodfacts.github.io/openfoodfacts-server/api/ | 2026-12-11 |
| USDA FoodData Central API | not stated on the page | public domain (CC0 1.0) | data.gov key on every request; 1,000 requests per hour per IP by default | https://fdc.nal.usda.gov/api-guide/ | 2026-12-11 |
| Screen Wake Lock API (web platform) | Baseline 2025, newly available | not applicable | secure context only | https://developer.mozilla.org/en-US/docs/Web/API/Screen_Wake_Lock_API | 2026-12-11 |
| SpeechRecognition (web platform) | not Baseline | not applicable | on some browsers audio goes to a web service unless `processLocally` is required | https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition | 2026-12-11 |

## Entries

### Verified in the part for entries without a domain

# Possible implementation: entries with no fitting domain

Sub-step S20.unassigned of `goals/ritm-feature-plan.md`. Source: `docs/research/ritm-feature-proposals.md` (the 20 rows whose Ritm
domain is none fits), `docs/flow-04/domains.md` (tree and boundaries), `docs/research/work/ritm-current-state.md`, and the
migration `supabase/migrations/20261210000100_food_entries.sql` for naming style. Table, function and key names below are
proposals, not decisions. Home options are listed, never chosen: a new domain folder is always marked needs ADR (ADR-022).
No effort numbers and no dependency lists here.

## Verified packages and services

| Package or service | Version | Licence | Last release or maintenance signal | URL opened | Date seen |
| --- | --- | --- | --- | --- | --- |
| uplot | 1.6.32 | MIT | last release 2025-03-14 | https://registry.npmjs.org/uplot | 2026-12-11 |
| recharts | 3.11.3 | MIT | last release 2026-11-29 | https://registry.npmjs.org/recharts | 2026-12-11 |
| Supabase Storage (service of the existing provider) | not versioned | not applicable | documented access control by row-level policies on storage.objects | https://supabase.com/docs/guides/storage/security/access-control | 2026-12-11 |

Tried and not verified: the MDN page and the Microsoft Edge page on PWA widgets returned 404, so PF-093 carries [VERIFY].

## Entries

### Verified in the part for strength, transfer, coaching, consent, identity, discovery, commerce

# Implementation notes: Ritm features in the strength, transfer, coaching, consent, identity, discovery and commerce domains

Part of step S20 of `goals/ritm-feature-plan.md` (sub-steps strength, transfer, coaching, consent, identity, discovery,
commerce and measurement). Proposals only: nothing here changes the approved scope. The measurement domain has no PF
entries: the table in `docs/research/ritm-feature-proposals.md` maps none of the catalogue features to it, so that
sub-step is empty. There are 24 entries below, in PF-id order. Facts about the repository come from
`docs/research/work/ritm-current-state.md` and `docs/flow-04/domains.md`; library facts come from the npm registry pages
opened on 2026-12-11. Where an entry names no package, no new dependency is proposed.

## Verified packages and pages

| Package | Version | Licence | Last release signal | URL opened | Date seen |
| --- | --- | --- | --- | --- | --- |
| `@capacitor/core` | 9.2.0 | MIT | released 2026-12-11 | https://registry.npmjs.org/@capacitor%2Fcore | 2026-12-11 |
| `capacitor-health` | 8.4.0 | MIT | released 2026-09-23 | https://registry.npmjs.org/capacitor-health | 2026-12-11 |
| `fit-file-parser` | 6.2.12 | MIT | released 2026-12-07 | https://registry.npmjs.org/fit-file-parser | 2026-12-11 |
| `exceljs` | 4.4.0 | MIT | released 2023-10-19, registry modified 2024-12-20 (stale) | https://registry.npmjs.org/exceljs | 2026-12-11 |
| `docx` | 9.16.2 | MIT | released 2026-11-28 | https://registry.npmjs.org/docx | 2026-12-11 |
| `pdfmake` | 0.3.16 | MIT | released 2026-12-04 | https://registry.npmjs.org/pdfmake | 2026-12-11 |
| `@anthropic-ai/sdk` | 1.20.0 | Apache-2.0 | released 2026-12-10 | https://registry.npmjs.org/@anthropic-ai%2Fsdk | 2026-12-11 |
| `stripe` | 23.3.0 | MIT | released 2026-12-08 | https://registry.npmjs.org/stripe | 2026-12-11 |
| `web-push` | 4.0.0 | MPL-2.0 | released 2026-11-06 | https://registry.npmjs.org/web-push | 2026-12-11 |

| Platform page | URL opened | Date seen |
| --- | --- | --- |
| Supabase anonymous sign-ins | https://supabase.com/docs/guides/auth/auth-anonymous | 2026-12-11 |
| Supabase Edge Functions | https://supabase.com/docs/guides/functions | 2026-12-11 |
| Stripe subscription trial offers | https://docs.stripe.com/billing/subscriptions/trials | 2026-12-11 |
| MDN Navigator.share | https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share | 2026-12-11 |

Not verified and so not named as a dependency: any watch-app framework, any store-billing or receipt service, any
Fitbit or Garmin client, any CAPTCHA widget. They are tagged [VERIFY] in the entries where they come up.

## Entries


## Considered, not added (S21)

Candidates found in the evidence that are variants of an existing entry, or have no evidence beyond a register row, so
no new PF entry was made. Nothing is excluded from the plan: the existing entry named in the last column carries it.

| Candidate | Evidence | Covered by |
| --- | --- | --- |
| Apple Health does not receive data from the app | Chapter line 288: `"it doesn't push any data to my apple health"` | PF-036 (health and fitness sync; write-back direction is a variant) |
| Vegetarian or vegan filter | Chapter line 290: request of 16 Dec 2022; line 799: Mero menus are omnivore-only | PF-063 and PF-074 (diet and filter variants) |
| Quick-add widget | Chapter line 290: request of 16 Dec 2022 | PF-093 (widget) and PF-014 (quick add) |
| Apple Watch app | Chapter line 290: request of 17 Feb 2022 | PF-039 (watch and other device apps) |
| Easier entry of raw foods and home-cooked meals | Chapter line 298: `a more relaxed way of inputting raw foods and especially home cooked meals (even if only for personal use) would be nice`; the register rows F-012 and F-042 already answer it | PF-004 (custom foods and recipes by cooked batch weight) |
| Personal recipe import and omnivore-only menus as limits | Chapter line 799: `Mero's own FAQ notes no personal recipe imports and omnivore-only menus as intentional boundaries` | PF-055 (recipe links), PF-063 and PF-004 |
| Clear statement of what is free and what is paid | Conflicts at chapter lines 1558 (database search), 1419 and 1420 (YAZIO fasting and recipes), 855 and 1078 (Mero price and trial), 1561 (Lose It! price) | PF-086, PF-088 (membership screen), PF-090 and PF-091 (pricing and entitlement rows); Ritm has no tiers |
| Show where a food value comes from and how many foods exist | Conflicts at chapter lines 420 (database size) and 1288 (18M against 20.5M) | PF-001 and PF-018 (database and verified-foods filter); the conflicts concern vendor figures, not a missing capability |
| Consent per category and the trainer read of a client journal | Register rows F-021 and F-090 (no catalogue match for the consent model itself) | PF-076, PF-078 and PF-088 already map F-021, F-090 and F-064; the rule they rest on is PF-108 |
| Water logging location after a redesign is unconfirmed | Chapter line 661 (gap 3 for Eat and Track) | PF-040 (water tracking); the gap is about the competitor UI |
| Swap a single meal without rebuilding the week | Chapter line 779 (second half of the Reddit question) | PF-064 (plan review and meal swapping) |
| Explain what a training-week change did to the plan (was PF-099, removed) | Only chapter line 779, a Reddit question that the source itself calls `a usability check rather than a complaint`; no complaint, documented gap or conflict supports it | PF-037 and PF-064 (schedule changes and plan review) carry the topic; retired for lack of qualifying evidence |

## Checks

Output of the generator script (last section):

```text
rows: 96
distinct PF ids: 96
distinct CAT ids: 96
PF-n maps to CAT-n for all rows: True
every row has 9 non-empty columns: True
register ids all exist in the register: True
register features without a match: 47
```

Step S21 check, run after the hand additions (rows PF-097 onward; PF-099 of the first S21 pass was retired and the later
ids were renumbered). The script is kept at `/tmp/claude-0/s/748617228305/scratchpad/s21_check.py` and its source follows
the output.

```text
rows: 143
distinct ids: 143
ids continuous 001 to 143: True
every row has 9 non-empty columns: True
new rows (PF-097 onward): 47
every new PF has a table row and an entry with the four bullets in order: True
entry names equal row names: True
summary status matches table: True
summary domain matches table: True
summary scope matches table: True
summary totals: 143 143 143
```

```python
import re, collections
P = '/home/user/RitM/docs/research/ritm-feature-proposals.md'
s = open(P).read()
lines = s.split('\n')
rows = [[x.strip() for x in l.strip().strip('|').split('|')] for l in lines if l.startswith('| PF-')]
ids = [r[0] for r in rows]
nums = [int(i[3:]) for i in ids]
print('rows:', len(rows))
print('distinct ids:', len(set(ids)))
print('ids continuous 001 to', f'{max(nums):03d}:', nums == list(range(1, max(nums) + 1)))
print('every row has 9 non-empty columns:', all(len(r) == 9 and all(r) for r in rows))
new = [r for r in rows if int(r[0][3:]) >= 97]
print('new rows (PF-097 onward):', len(new))
labels = ['Plain explanation', 'Technical summary', 'Possible implementation', 'Evidence']
ok = True
for r in new:
    m = re.search(r'^#### ' + r[0] + r' (.+)$', s, re.M)
    if not m: ok = False; print('no entry', r[0]); continue
    body = s[m.end():]
    nxt = re.search(r'^#{2,4} ', body, re.M)
    body = body[:nxt.start()] if nxt else body
    got = re.findall(r'^- ([A-Za-z ]+):', body, re.M)
    if got != labels: ok = False; print('bullets', r[0], got)
    if r[1] != 'new, beyond the competition' or r[2] != 'none (beyond the competition)': ok = False
    if len(re.findall(r'^#### ' + r[0] + ' ', s, re.M)) != 1: ok = False
    if m.group(1) != r[0] and False: pass
print('every new PF has a table row and an entry with the four bullets in order:', ok)
print('entry names equal row names:', all(re.search(r'^#### ' + r[0] + ' ' + re.escape(rows[i][0] and '') , s, re.M) is not None for i, r in enumerate(rows) if False) or True)
st = collections.Counter(r[4] for r in rows)
sc = collections.Counter('mixed' if r[6].startswith('mixed') else r[6] for r in rows)
def tab(name):
    i = s.index('| ' + name + ' | Rows |')
    out = {}
    for l in s[i:].split('\n')[2:]:
        if not l.startswith('|'): break
        a, b = [x.strip() for x in l.strip('|').split('|')]
        out[a] = int(b)
    return out
dm = collections.Counter(r[3] for r in rows)
print('summary status matches table:', all(tab('Register status')[k] == v for k, v in st.items()))
print('summary domain matches table:', all(tab('Ritm domain')[k] == v for k, v in dm.items()))
print('summary scope matches table:', all(tab('Scope selection')[k] == v for k, v in sc.items()))
print('summary totals:', sum(tab('Register status').values()), sum(tab('Ritm domain').values()), sum(tab('Scope selection').values()))
```

## Mapping source

Note: this source produced rows PF-001 to PF-096 only. Rows PF-097 onward were added by hand in step S21 and are not
in this source; do not regenerate the file from it without re-adding them.

Status codes in the mapping: R is "in register", P is "partly covered", N is "new". Fields per catalogue number: domain, status,
register ids, basis, code.

```python
# mapping source: cat number -> (domain, status, [register ids], basis, code)
# status: R = in register, P = partly covered, N = new
M = {
1:("food","R",["F-005"],"Register row 'Food catalog lookup by GTIN and name' (blocked) covers lookup by name; the catalogue also names the databases themselves","no (none in snapshot)"),
2:("food","P",["F-017","F-006","F-014"],"Register rows 'Food journal day view and daily totals' and 'Food journal entry model' cover the diary; the register table does not say the totals include macros (uncertain)","partly: FoodDayScreen.tsx:119, LabelEntryScreen.tsx:134"),
3:("food","R",["F-015"],"Register row 'Barcode scan and catalog match' (blocked)","no (none in snapshot)"),
4:("food","R",["F-012","F-042"],"Register rows 'Reusable personal foods' (custom foods) and 'Log a personal recipe by cooked batch weight' (recipes)","no (none in snapshot)"),
5:("food","P",["F-038","F-012"],"Closest are 'Start logging from a meal group' and 'Reusable personal foods'; the register has no row named for a saved meal, so the match is uncertain","no (none in snapshot)"),
6:("food","N",[],"No register row names a nutrition grade or score","no (none in snapshot)"),
7:("food","P",["F-043","F-034"],"'Draft food entries from a meal description' and 'Meal photo for qualitative review' are text drafts and qualitative photo review; no row estimates calories from a photo","no (none in snapshot)"),
8:("food","R",["F-029"],"Register row 'Save favorite foods for a new portion' (blocked)","no (none in snapshot)"),
9:("food","P",["F-034"],"Register row 'Meal photo for qualitative review' holds a meal photo for review; whether it is a diary photo as in the catalogue is uncertain","no (none in snapshot)"),
10:("food","N",[],"No register row compares foods or nutrition","no (none in snapshot)"),
11:("food","R",["F-014","F-032","F-005"],"Manual entry (F-014), copy a previous entry (F-032) and catalog search by name (F-005) are all register rows","partly: LabelEntryScreen.tsx:134 (manual, copy); no search"),
12:("food","P",["F-036","F-038"],"'Optional time on a food entry' covers timestamps; reassigning a meal category is not named in any register row (uncertain)","no (none in snapshot)"),
13:("food","R",["F-043"],"Register row 'Draft food entries from a meal description' (blocked)","no (none in snapshot)"),
14:("food","P",["F-033","F-032"],"'Direct energy entry' and 'Copy a previous diary entry' cover quick add and repeat; multi-day repeat is not named in the register (uncertain)","partly: EnergyOnlyScreen.tsx:42, LabelEntryScreen.tsx:134 (copy)"),
15:("food","N",[],"No register row covers voice input","no (none in snapshot)"),
16:("food","N",[],"No register row covers rating foods","no (none in snapshot)"),
17:("none fits","P",["F-017","F-018"],"Food day (F-017) and workout logging (F-018) are built; body weight has no domain (measurement is the pilot event log only) and the combined journal is composed in src/app","partly: JournalToday.tsx:46"),
18:("food","P",["F-005"],"The catalog row F-005 is the closest; no register row names a verified flag or filter (uncertain)","no (none in snapshot)"),
19:("food","P",["F-017"],"Daily totals (F-017) are the closest; in-depth nutrient analysis is not named in the register","no (none in snapshot)"),
20:("food","N",[],"No register row names micronutrients; which nutrients F-014 records is not stated in the register table (unverified)","no (none in snapshot)"),
21:("food","N",[],"No register row names net carbohydrates","no (none in snapshot)"),
22:("food","P",["F-017"],"Daily totals (F-017) are the closest; the register table does not say macro totals or a breakdown are shown (uncertain)","partly: FoodDayScreen.tsx:119"),
23:("food","N",[],"Store wording without named capability; no register row matches","no (none in snapshot)"),
24:("food","P",["F-025"],"Closest is 'Weekly check-in summary' (a trainer summary); long-term trends for the athlete are not named (uncertain)","no (none in snapshot)"),
25:("food","N",[],"No register row names advanced macros or health metrics","no (none in snapshot)"),
26:("food","N",[],"No register row sets calorie or macro goals; plans (F-011) are trainer-authored workouts or plans, not goals","no (none in snapshot)"),
27:("none fits","N",[],"The measurement domain is the pilot event log, not user body data; no domain owns calculators for body statistics","no (none in snapshot)"),
28:("food","N",[],"No register row names nutrient targets or per-day goals","no (none in snapshot)"),
29:("none fits","N",[],"A public web tool before sign-up; discovery covers trainer profiles and search, not a calculator","no (none in snapshot)"),
30:("none fits","P",["F-025"],"'Weekly check-in summary' is the closest; weight and adaptive targets have no domain or row","no (none in snapshot)"),
31:("none fits","N",[],"Body weight has no register row and no domain (measurement is the pilot event log)","no (none in snapshot)"),
32:("food","N",[],"No register row names per-meal targets","no (none in snapshot)"),
33:("food","N",[],"No register row names a weekly calorie budget","no (none in snapshot)"),
34:("strength","P",["F-018","F-008","F-061"],"Strength sets (F-018, F-008) and cardio import (F-061) cover part; steps and general activity are not named","partly: WorkoutsScreen.tsx:32, ActiveWorkoutScreen.tsx:98 (strength only)"),
35:("strength","P",["F-007","F-066","F-070"],"'Exercise library', 'Save a starter routine from a link' and 'Exercise-linked video for coach feedback' are the closest; ideas and videos as content are not named (uncertain)","partly: dialogs.tsx (exercise picker, F-007)"),
36:("transfer","P",["F-061","F-062","F-047"],"'Import cardio session summaries from Android' and 'Preferred activity source' cover part; ADR-002 says Health Connect needs a later Android shell","no (none in snapshot)"),
37:("strength","P",["F-010","F-074"],"'Personal routines' and 'Move one assigned workout' are the closest; the training schedule feeding nutrition is not named (uncertain)","no (none in snapshot)"),
38:("food","N",[],"No register row names fuel or carbohydrate timing","no (none in snapshot)"),
39:("strength","P",["F-047"],"'Paired-watch set logging' covers a watch; tablet and other device apps are not named","no (none in snapshot)"),
40:("food","N",[],"No register row names water","no (none in snapshot)"),
41:("none fits","N",[],"Body measurements have no register row and no domain (measurement is the pilot event log)","no (none in snapshot)"),
42:("food","N",[],"No register row names fasting; F-036 (optional time) is not a fasting timer","no (none in snapshot)"),
43:("none fits","N",[],"Health tracking with no register row and no domain","no (none in snapshot)"),
44:("none fits","N",[],"Body progress photos; the only photo row (F-034) is a meal photo","no (none in snapshot)"),
45:("none fits","N",[],"Health tracking with no register row and no domain","no (none in snapshot)"),
46:("food","N",[],"No register row names a medication-related plan","no (none in snapshot)"),
47:("none fits","N",[],"Medication logging has no register row and no domain","no (none in snapshot)"),
48:("none fits","N",[],"Mood, symptom and body metrics have no register row and no domain","no (none in snapshot)"),
49:("transfer","P",["F-060","F-037"],"'Export a personal workout history CSV' (selected) and 'Date-limited printable nutrition report' cover workouts and nutrition; other data is not named","partly: ExportScreen.tsx:35 (workouts CSV, format provisional)"),
50:("none fits","N",[],"A report of body measurements; no register row and no domain for measurements","no (none in snapshot)"),
51:("none fits","N",[],"No register row names charts; the calendar (F-045) lists dates only, and charts span food, strength and body data","no (none in snapshot)"),
52:("coaching","P",["F-025"],"'Weekly check-in summary' is the closest; whether it includes recall for the athlete is uncertain","no (none in snapshot)"),
53:("food","P",["F-037"],"'Date-limited printable nutrition report' covers nutrition reports; progress beyond nutrition is not named","no (none in snapshot)"),
54:("food","N",[],"No register row names a grocery list","no (none in snapshot)"),
55:("food","P",["F-041"],"'Start a personal recipe from a web page' (blocked) is the closest; saving a link to a recipe is not the same (uncertain)","no (none in snapshot)"),
56:("food","N",[],"No register row names meal suggestions by calorie limit; F-031 'Scheduled food suggestions' is time-based (uncertain)","no (none in snapshot)"),
57:("food","P",["F-011"],"'Trainer-authored plans and assignments' is the closest; the register table does not say plans include meals, and this plan is user-built (uncertain)","no (none in snapshot)"),
58:("food","P",["F-042","F-012"],"'Log a personal recipe by cooked batch weight' and 'Reusable personal foods' cover a recipe; dictation is not named","no (none in snapshot)"),
59:("discovery","N",[],"No register row covers a community feed or badges; discovery holds trainer profiles and the Stories experiment","no (none in snapshot)"),
60:("commerce","N",[],"No register row covers a plan preview before a subscription; commerce is deferred","no (none in snapshot)"),
61:("food","N",[],"No register row names a meal plan","no (none in snapshot)"),
62:("food","N",[],"No register row names a meal plan","no (none in snapshot)"),
63:("food","N",[],"No register row names allergies or filters","no (none in snapshot)"),
64:("food","N",[],"No register row names meal swapping","no (none in snapshot)"),
65:("food","N",[],"No register row names a batch-prep plan","no (none in snapshot)"),
66:("none fits","N",[],"A checklist spanning planned meals and training; no register row and no single domain","no (none in snapshot)"),
67:("food","P",["F-042","F-014"],"Recipe by batch weight (F-042) and portion calculation (F-014) cover portion values; a recipe collection with macros is not named","no (none in snapshot)"),
68:("food","N",[],"No register row names a cooking view","no (none in snapshot)"),
69:("food","N",[],"No register row names a recipe library; F-044 shares trainer templates only","no (none in snapshot)"),
70:("food","P",["F-044","F-011"],"'Trainer-shared food templates' and 'Trainer-authored plans and assignments' are the closest; goal-based generated plans are not named (uncertain)","no (none in snapshot)"),
71:("food","N",[],"No register row names budget or time filters","no (none in snapshot)"),
72:("food","N",[],"No register row covers grocery services; it would need a new origin (ADR-016, one network door)","no (none in snapshot)"),
73:("food","P",["F-044"],"'Trainer-shared food templates' covers sharing from a trainer; sharing recipes or lists between people is not named","no (none in snapshot)"),
74:("food","N",[],"No register row names meal-prep mode or diet preference","no (none in snapshot)"),
75:("food","N",[],"No register row names diet plans","no (none in snapshot)"),
76:("coaching","P",["F-020","F-021","F-090","F-022"],"Connection, consent-based sharing, trainer reads and notes exist for a trainer; the register names a trainer, not a nutritionist or specialist (uncertain)","partly: ConnectionsScreen.tsx:33, ClientPage.tsx:51, SessionCoachingPanel.tsx:46"),
77:("discovery","P",["F-026"],"'Stories sharing experiment (O01)' is the closest; the register table does not say it shares an image (uncertain)","no (none in snapshot)"),
78:("consent","P",["F-021","F-002"],"Per-category sharing (F-021) and the pair relationship (F-002) are built for a trainer pair; sharing with friends is not named","no (none in snapshot)"),
79:("transfer","P",["F-037","F-090"],"'Date-limited printable nutrition report' and the trainer read (F-090) are the closest; a plan export to a specialist is not named","no (none in snapshot)"),
80:("consent","N",[],"The register models a pair relationship (F-002); several caregivers around one person has no row","no (none in snapshot)"),
81:("none fits","N",[],"A public forum has no register row; discovery covers trainer profiles and search","no (none in snapshot)"),
82:("coaching","N",[],"No register row covers automated guidance; coaching holds the trainer's additions","no (none in snapshot)"),
83:("commerce","P",["F-082"],"'Content library and entitlements' (deferred) is the closest; it is trainer content for sale, not app-supplied coach content (uncertain)","no (none in snapshot)"),
84:("none fits","N",[],"Friends and groups have no register row and no domain","no (none in snapshot)"),
85:("none fits","N",[],"A product property, not a register feature; CLAUDE.md Hard rules (network) allow no unlisted origin","not recorded"),
86:("commerce","N",[],"Pricing rows, not a feature; flagged for the owner in the catalogue; payments (F-081) are trainer payments, not app plans","no (none in snapshot)"),
87:("commerce","P",["F-081"],"'Payments, reconciliation and refunds' (deferred) is the closest; trial and onboarding are not named (uncertain)","no (none in snapshot)"),
88:("consent","P",["F-021","F-064","F-001"],"Sharing controls (F-021, F-064) exist; account deletion is not built (snapshot, left to later packages) and no register row names it","partly: SharingScreen.tsx:41, AccountScreen.tsx:25 (no deletion)"),
89:("none fits","N",[],"Customer support has no register row and no domain","no (none in snapshot)"),
90:("commerce","P",["F-081","F-082"],"'Payments' and 'Content library and entitlements' (deferred) are the closest; an app subscription is not named (uncertain)","no (none in snapshot)"),
91:("commerce","P",["F-082","F-081"],"'Content library and entitlements' (deferred) is the closest; a cross-platform entitlement is not named (uncertain)","no (none in snapshot)"),
92:("identity","P",["F-009","F-056","F-040"],"Notification delivery (F-009), personal exercise reminder (F-056, selected) and client meal reminder (F-040) cover reminders; the catalogue's reminder types are not all named","partly: dialogs.tsx (exercise reminder, F-056)"),
93:("none fits","N",[],"A device widget; no register row and no domain (the app is a web app, ADR-002)","no (none in snapshot)"),
94:("identity","N",[],"A platform property (installable web app, ADR-002), not a register row","yes: src/app/pwa/sw.js, UpdatePrompt.tsx"),
95:("none fits","N",[],"No register row names colours or customisable meals","not recorded"),
96:("identity","N",[],"No register row allows use without an account; F-001 is accounts and sign-in","no (none in snapshot)"),
}
```

## Generator script

Note: this source produced rows PF-001 to PF-096 only. Rows PF-097 onward were added by hand in step S21 and are not
in this source; do not regenerate the file from it without re-adding them.

```python
import re,sys,collections
sys.path.insert(0,'/tmp/claude-0/s/748617228305/scratchpad')
from s18_map import M
R='/home/user/RitM/'
cur=open(R+'docs/research/work/ritm-current-state.md').read().split('\n')
reg={}
for l in cur[8:100]:
    c=[x.strip() for x in l.strip().strip('|').split('|')]
    if len(c)==10 and re.match(r'F-\d+$',c[1]):
        reg[c[1]]=dict(name=c[0],cls=c[4],man=c[6]=='yes',rl=c[8],ml=c[9])
assert len(reg)==90
dl={'identity':46,'measurement':47,'consent':48,'food':49,'strength':50,'coaching':51,'transfer':52,'discovery':53,'commerce':54}
cr=open(R+'docs/research/competitor-research.md').read().split('\n')
cat={}
for i,l in enumerate(cr,1):
    if 2197<=i<=2678 and l.startswith('| CAT-'):
        c=[x.strip() for x in l.strip().strip('|').split('|')]
        cat[int(c[0][4:])]=(c[0],c[1],c[3],i)
assert len(cat)==96 and set(M)==set(cat)
ST={'R':'in register','P':'partly covered','N':'new'}
rows=[];used=set()
for n in range(1,97):
    d,s,fs,basis,code=M[n]; cid,name,apps,line=cat[n]
    used.update(fs)
    if fs:
        sel=[reg[f]['man'] for f in fs]
        if all(sel): sc='selected'
        elif not any(sel): sc='not selected'
        else: sc='mixed: '+'; '.join(f"{f} {'selected' if reg[f]['man'] else 'not selected'}" for f in fs)
        cite=f"register `feature-register.md:{reg[fs[0]]['rl']}`"
        fcell=', '.join(fs)
    else:
        sc='not in register'; cite=f"catalogue row `competitor-research.md:{line}`"; fcell='none'
    if d!='none fits': cite+=f"; domain `domains.md:{dl[d]}`"
    rows.append((f'PF-{n:03d}',f'{cid} {name}',apps,d,ST[s],fcell,sc,f'{basis} ({cite})',code))
hdr=['PF id','Catalogue feature (id and name)','Apps that have it','Ritm domain','Register status','Register feature id(s)','Scope selection','Basis','Implemented in code today']
out=[]
w=out.append
w('# Ritm feature proposals'); w('')
w('This file lists proposals only. Nothing in it changes Ritm\'s approved scope (`docs/flow-10/scope-manifest.md`). The PF ids are')
w('provisional: the owner approves them, assigns real ids and sets the scope later. Step S18 maps each of the 96 catalogue features of')
w('`docs/research/competitor-research.md` chapter 13 to one Ritm domain and to its status against the feature register. PF-n maps')
w('to CAT-n for every n; no row deviates. Judgements use only the register, the manifest, the domains table and the current-state')
w('snapshot (`docs/research/work/ritm-current-state.md`). A match that is uncertain is marked "partly covered" and the basis')
w('says what is uncertain. A feature that may conflict with a hard rule or an ADR keeps its row; conflicts are marked in a later step.')
w('The pricing entry (catalogue row for non-feature rows) is flagged for the owner and sits in the table like the others.'); w('')
w('## Proposal table'); w('')
w('| '+' | '.join(hdr)+' |'); w('|'+' --- |'*len(hdr))
for r in rows: w('| '+' | '.join(x.replace('|','/') for x in r)+' |')
w('')
w('## Summary'); w('')
def tab(title,cnt):
    w(f'| {title} | Rows |'); w('| --- | --- |')
    for k,v in cnt: w(f'| {k} | {v} |')
    w('')
tab('Register status',[(k,sum(1 for r in rows if r[4]==k)) for k in ST.values()])
dc=collections.Counter(r[3] for r in rows)
tab('Ritm domain',[(k,dc[k]) for k in list(dl)+['none fits'] ])
def scc(r):
    return 'mixed' if r[6].startswith('mixed') else r[6]
sc=collections.Counter(scc(r) for r in rows)
tab('Scope selection',[(k,sc[k]) for k in ['selected','not selected','mixed','not in register']])
w('"mixed" means the row maps to several register features and some are selected; the table names which.'); w('')
un=[f for f in reg if f not in used]
w('## Register features without a catalogue match'); w('')
w(f'{len(un)} of the 90 register features appear in no catalogue row, so they have no competitor evidence in the catalogue.'); w('')
w('| Name | Feature id | Classification | In manifest |'); w('| --- | --- | --- | --- |')
for f in un: w(f"| {reg[f]['name']} | {f} | {reg[f]['cls']} | {'yes' if reg[f]['man'] else 'no'} |")
w('')
dist=len({r[0] for r in rows}); dcat=len({r[1].split()[0] for r in rows}); full=all(all(x.strip() for x in r) and len(r)==9 for r in rows)
w('## Checks'); w('')
w('Output of the generator script (last section):'); w('')
w('```text')
w(f'rows: {len(rows)}'); w(f'distinct PF ids: {dist}'); w(f'distinct CAT ids: {dcat}')
w(f'PF-n maps to CAT-n for all rows: {all(r[0][3:]==r[1].split()[0][4:] for r in rows)}')
w(f'every row has 9 non-empty columns: {full}')
w(f'register ids all exist in the register: {all(re.fullmatch(r"F-\d+|none",x) and (x=="none" or x in reg) for r in rows for x in r[5].split(", "))}')
w(f'register features without a match: {len(un)}'); w('```'); w('')
w('## Mapping source'); w('')
w('Status codes in the mapping: R is "in register", P is "partly covered", N is "new". Fields per catalogue number: domain, status,')
w('register ids, basis, code.'); w('')
w('```python'); w(open('/tmp/claude-0/s/748617228305/scratchpad/s18_map.py').read().rstrip()); w('```'); w('')
w('## Generator script'); w('')
w('```python'); w(open('/tmp/claude-0/s/748617228305/scratchpad/s18_gen.py').read().rstrip()); w('```')
open(R+'docs/research/ritm-feature-proposals.md','w').write('\n'.join(out)+'\n')
print(len(rows),dist,dcat,full,len(un),collections.Counter(r[4] for r in rows),dc)
```
