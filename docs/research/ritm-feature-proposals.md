# Ritm feature proposals

This file lists proposals only. Nothing in it changes Ritm's approved scope (`docs/flow-10/scope-manifest.md`). The PF ids are
provisional: the owner approves them, assigns real ids and sets the scope later. Step S18 maps each of the 96 catalogue features of
`docs/research/competitor-research.md` chapter 13 to one Ritm domain and to its status against the feature register. PF-n maps
to CAT-n for every n; no row deviates. Judgements use only the register, the manifest, the domains table and the current-state
snapshot (`docs/research/work/ritm-current-state.md`). A match that is uncertain is marked "partly covered" and the basis
says what is uncertain. A feature that may conflict with a hard rule or an ADR keeps its row; conflicts are marked in a later step.
The pricing entry (catalogue row for non-feature rows) is flagged for the owner and sits in the table like the others.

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

## Summary

| Register status | Rows |
| --- | --- |
| in register | 6 |
| partly covered | 36 |
| new | 54 |

| Ritm domain | Rows |
| --- | --- |
| identity | 3 |
| measurement | 0 |
| consent | 3 |
| food | 52 |
| strength | 4 |
| coaching | 3 |
| transfer | 3 |
| discovery | 2 |
| commerce | 6 |
| none fits | 20 |

| Scope selection | Rows |
| --- | --- |
| selected | 7 |
| not selected | 27 |
| mixed | 8 |
| not in register | 54 |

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

## Mapping source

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
