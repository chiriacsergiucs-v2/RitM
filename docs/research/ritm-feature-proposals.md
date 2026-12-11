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

## Entries

Per PF entry (step S19): the plain explanation and the technical summary. Later steps add the possible implementation,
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

#### PF-002 Food diary with calorie and macro totals

- Plain explanation: A daily diary that adds up what the person ate into a calorie total and macro totals
  (carbohydrate, protein, fat). The person sees the intake for the day at a glance (lines 170, 320, 1186, 1327).
- Technical summary: Food domain: FoodEntry, LabelValues and the derived JournalDay. The register rows F-006 (entry
  model), F-014 and F-017 (day view and daily totals) cover most of it, and the snapshot shows FoodDayScreen.tsx:119
  (entries of a day with per-unit totals) and LabelEntryScreen.tsx:134. Daily totals use the client-confirmed journal
  date (domains.md food invariants). Whether the shown totals include protein, carbohydrate and fat is not stated in
  the register or snapshot [VERIFY]. A trainer reads the same day only through consent-checked reads (ADR-009, QG-13).

#### PF-003 Barcode scanning

- Plain explanation: The person points the phone camera at a product barcode and the food is found and added, with no
  typing. Several apps offer it (lines 172, 566, 1202, 1329, 1469).
- Technical summary: Food domain, entities CatalogProduct and FoodEntry. The register row F-015 (barcode scan and
  catalog match) is blocked because it depends on F-005 and the open catalog provider decision; the snapshot has no
  scanner. It needs camera access on the device and a lookup of the code in the catalog, so the network door rule
  applies for an external catalog (QG-08, ADR-016). Camera permission handling on an installable web app is not
  documented in the sources I read [VERIFY].

#### PF-004 Custom foods and recipes creation

- Plain explanation: The person creates their own foods and recipes, and the app works out the values per serving, so
  home dishes can be logged again later (lines 173, 322, 1198).
- Technical summary: Food domain: PersonalFood and Recipe (later entities in domains.md). Register rows F-012
  (reusable personal foods) and F-042 (a personal recipe by cooked batch weight) cover it; both are conditional and
  neither is in the snapshot. Calculation follows the food invariant that energy equals energy per 100 g times grams
  over 100, and an unknown basis needs correction, never a guess (domains.md). Data: name, values per 100 g, optional
  batch weight; owned by the client, so reads by others go through the consent check (ADR-009). Validation errors are
  typed values, never silent clamping (CLAUDE.md Errors).

#### PF-005 Saved (custom) meals

- Plain explanation: The person saves a whole meal once and adds it to a later day in one step (lines 174, 324, 1332).
- Technical summary: Food domain; a saved meal is not a named entity in domains.md [VERIFY], and the register has no
  row named for it. The closest rows are F-038 (start logging from a meal group, whose meal groups are undefined in
  the register notes) and F-012 (reusable personal foods). It would hold a set of Portion lines with their values and
  expand into FoodEntry rows on use. It is not in the snapshot. Expanding it must keep the idempotent save path
  (ADR-010) so a repeated tap does not log twice.

#### PF-006 Nutri-Score display

- Plain explanation: A food shows a simple quality grade (Nutri-Score) so the person can judge it at a glance (lines
  182, 315). The sources do not say where the grade comes from.
- Technical summary: Food domain; a derived display on CatalogProduct or PersonalFood. No register row names a grade,
  and the snapshot has no such code. The data needed (the inputs of the grade or the grade itself) is not recorded in
  the catalogue [VERIFY]. If it comes from an external catalog it falls under the one network door (QG-08, ADR-016).
  Any wording shown is Romanian through t() (QG-07).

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

#### PF-008 Favourites and favourite-food tagging

- Plain explanation: The person marks foods as favourites and tags them so they are easy to find again (lines 187,
  194, 330).
- Technical summary: Food domain: a flag or tag on CatalogProduct or PersonalFood per client. The register row F-029
  (save favourite foods for a new portion) covers it and is blocked on F-005; no code exists in the snapshot. Data:
  client id, food reference, tag, owned and read by the client; trainer reads need the consent check (ADR-009). How
  tagging differs from marking a favourite is not recorded [VERIFY].

#### PF-009 Meal photos in the diary

- Plain explanation: The person attaches photos to meals so the diary is visual (lines 191, 326).
- Technical summary: Food domain, entity MealPhoto (later entity in domains.md). The register row F-034 (meal photo
  for qualitative review) holds a meal photo for review, depends on F-017 and the consent feature F-021, and is
  conditional; the register notes say private media delivery and location metadata are open. Not in the snapshot. A
  photo is personal data: it needs storage access decided in the database (CLAUDE.md Authorization, QG-13) and never
  appears in logs (QG-05). Whether the catalogue's diary photo equals the register's review photo is uncertain
  [VERIFY].

#### PF-010 Food and nutrition comparison

- Plain explanation: The person compares two foods side by side to choose between them (lines 193, 215, 317).
- Technical summary: Food domain: a read-only view over two CatalogProduct or PersonalFood records. No register row
  covers comparison and the snapshot has none. It needs only the per-100 g values already stored for each food, so no
  new data. Which values are compared, and whether it includes Nutri-Score, is not recorded [VERIFY]. Visible text is
  Romanian through t() with ro-RO number formatting (QG-07).

#### PF-011 Search, previous-meal and manual-entry logging

- Plain explanation: The person adds a meal by searching foods, picking a previous meal, or typing serving size,
  calories and macros by hand, for breakfast, lunch, dinner or snacks (lines 564, 611).
- Technical summary: Food domain. Three register rows cover its three paths: F-014 (manual label entry and portion
  calculation), F-032 (copy a previous diary entry) and F-005 (catalog search, blocked). The snapshot has
  LabelEntryScreen.tsx:134 (add, edit, copy) but no search. The meal slot (breakfast, lunch, dinner, snack) is not a
  field named in the domain entities, so whether Ritm stores one is unclear [VERIFY]. Saves are online-first and
  idempotent (ADR-010).

#### PF-012 Meal category reassignment and entry timestamps

- Plain explanation: The person sees the time of each entry and can move a logged meal between breakfast, lunch,
  dinner and snacks by long-pressing it (lines 565, 613).
- Technical summary: Food domain, an edit of FoodEntry. The register row F-036 (optional time on a food entry) covers
  the time and is conditional, with journal-day attribution open in the register notes; F-038 (start logging from a
  meal group) is the nearest to a category, but no row names reassignment. Not in the snapshot. A correction moves the
  day total once (domains.md food invariant on date correction), so any category change must keep daily totals
  unchanged. The meal category field itself is not defined in the sources I read [VERIFY].

#### PF-013 Natural-language text meal description logging

- Plain explanation: The person describes a meal in plain text and the app turns it into entries with an estimate of
  nutrition, without a photo (lines 568, 621).
- Technical summary: Food domain: draft FoodEntry rows created from text. The register row F-043 (draft food entries
  from a meal description) covers it, is blocked on F-005 and has no code. A draft needs a text to food matching step
  and a confirmation by the client before saving. If matching is done outside the database it needs a new origin or
  secret and so an ADR (QG-08, ADR-016, QG-12), and the description is journal content that must stay out of logs
  (QG-05). Accuracy is not recorded [VERIFY].

#### PF-014 Quick add and multi-day repeat logging

- Plain explanation: The person quickly adds calories or macros for a meal without choosing a food, and can repeat a
  food over up to 7 days in one go (lines 1192, 1193, 1240).
- Technical summary: Food domain. The register rows F-033 (direct energy entry) and F-032 (copy a previous diary
  entry) cover quick add and repeat; the snapshot has EnergyOnlyScreen.tsx:42 and the copy action in
  LabelEntryScreen.tsx:134. Repeating over several days is not named in the register, so it would be an extension of
  copy that writes several FoodEntry rows, each with its own journal date and its own operation id (ADR-010). The 7
  day limit is the competitor's, not a Ritm rule [VERIFY].

#### PF-015 Voice logging

- Plain explanation: The person speaks what they ate and the app logs it, so no typing is needed (lines 1204, 1238,
  1468).
- Technical summary: Food domain, an input path that ends in draft FoodEntry rows, like PF-013 with speech as
  the source. No register row covers voice and the snapshot has none. Where speech is turned into text (on the
  device or elsewhere) is not recorded [VERIFY]; if it needs an outside origin or a secret it needs an ADR
  (QG-08, ADR-016, QG-12). Spoken content is journal content and must not be logged (QG-05).

#### PF-016 Food ratings

- Plain explanation: The person gives a rating to a logged food (line 1331). The sources record only this one line and
  say nothing more about how ratings are shown.
- Technical summary: Food domain, a field on FoodEntry or on a saved food [VERIFY]. No register row covers ratings and
  the snapshot has none. The only data would be a client id, a food or entry reference and a rating value, owned by
  the client; what the rating means (taste, health) is not recorded [VERIFY]. A trainer sees it only if the nutrition
  category is granted (domains.md food invariant, ADR-009).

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

#### PF-018 Verified-foods filter

- Plain explanation: The person limits the food search to foods marked as verified, so entries are more reliable
  (lines 1482, 1503).
- Technical summary: Food domain, a filter on CatalogProduct. The nearest register row is F-005 (catalog lookup,
  blocked); no row names a verified flag. It needs a source quality flag on each catalog record, which the sources do
  not describe [VERIFY]. Not in the snapshot. The filter is read-only and adds no network origin beyond the catalog's
  own (QG-08).

#### PF-019 Nutrient analysis and in-depth food analysis

- Plain explanation: The person gets a deeper look at what they eat, for example fibre, sugar, salt and saturated fat
  compared with recommendations (lines 197, 352, 1343, 1375).
- Technical summary: Food domain, derived from the same FoodEntry and LabelValues as the daily totals. The nearest
  register row is F-017 (day view and daily totals); the register does not name nutrient analysis. Which nutrients
  Ritm records beyond the label values is not stated in the sources I read [VERIFY], and the recommendation values are
  an outside fact that must become an OPEN item and not an invented figure (CLAUDE.md Facts). Not in the snapshot.

#### PF-020 Micronutrient tracking

- Plain explanation: The person tracks vitamins and minerals as well as macros each day (lines 1188, 1471, 1518).
- Technical summary: Food domain: more fields on LabelValues. No register row names micronutrients, and what F-014
  records beyond energy is not stated in the register [VERIFY]. It needs extra stored values per food and per entry,
  which changes the data model and so likely needs an ADR (CLAUDE.md stop condition on data model). Not in the
  snapshot. Totals would be computed the same way as energy (domains.md).

#### PF-021 Net carbs mode

- Plain explanation: A setting shows carbohydrate with fibre and sugar alcohol taken off, so the person tracks net
  carbs (lines 1191, 1248).
- Technical summary: Food domain, a derived view of LabelValues. No register row names net carbohydrates. It requires
  the fibre and sugar alcohol values to be stored per food, which the register does not confirm [VERIFY]. No code in
  the snapshot. It is a display choice per client, so a small stored setting; the rule for subtracting must be written
  down by the owner as a domain fact, not guessed (CLAUDE.md Facts).

#### PF-022 Macro totals and breakdown

- Plain explanation: The person sees how much carbohydrate, protein and fat they ate, in totals and as a breakdown
  (lines 1330, 1465, 1514).
- Technical summary: Food domain, derived from FoodEntry. The closest register row is F-017 (daily totals), and the
  snapshot FoodDayScreen.tsx:119 shows per-unit totals; whether those totals are macros is not stated [VERIFY]. A
  breakdown needs protein, carbohydrate and fat stored in LabelValues, and the rounding and formatting must follow
  ro-RO (QG-07). A trainer sees it only with the nutrition grant (ADR-009).

#### PF-023 Advanced calorie tools (store wording)

- Plain explanation: The store text of one app promises extra calorie tools, with no feature named (line 1341). The
  sources give no detail of what the person sees.
- Technical summary: Food domain by the S18 mapping; the capability is unknown, so nothing technical can be traced. No
  register row matches and the snapshot has none. Treat as an OPEN item until a concrete capability is named; it may
  be the same as PF-019 (the catalogue notes a possible merge) [VERIFY].

#### PF-024 Insights and long-term trend analysis

- Plain explanation: The person sees patterns and long-term trends in what they eat over time (lines 1346, 1377,
  1479).
- Technical summary: Food domain: a read model over many JournalDay totals. The nearest register row is F-025 (weekly
  check-in summary), which is a trainer summary and not an athlete trend view; the snapshot has none. It needs only
  history already stored per journal date, but the time ranges, the pattern rules and the display are not recorded
  [VERIFY]. Reading history must stay a client-owned read, and any trainer view passes the consent check (ADR-009).

#### PF-025 Advanced macros and health metrics

- Plain explanation: The person tracks finer macro detail and health numbers such as blood pressure, glucose and sleep
  next to food (lines 1470, 1516).
- Technical summary: Food domain by the S18 mapping, but the health metrics are not food data and no domain in
  domains.md owns them [VERIFY]; the macro part is the same as PF-022. No register row names it and the snapshot has
  none. Health measurements are personal data: authorization is decided in the database (QG-13) and values never
  appear in logs (QG-05). A new data category likely needs an ADR (data model).

#### PF-026 Personalised calorie and macro goals

- Plain explanation: The app suggests a daily calorie and macro target from the person's profile, for example weight,
  height, age, activity and goal, and shows progress against it (lines 171, 345, 569, 975, 1462).
- Technical summary: Food domain: a target record per client, plus a daily progress read over JournalDay. No register
  row sets calorie or macro goals, and register plan rows (F-011) are trainer-authored plans, not targets; the
  snapshot has none. Data: profile values (body data is personal data), a target and a date. The calculation rules are
  a domain fact that must come from the owner, not be invented (CLAUDE.md Facts). Whether the client or a trainer sets
  targets is not decided [VERIFY].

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

#### PF-028 Custom nutrient targets and per-day goals

- Plain explanation: The person sets targets beyond calories, such as protein, sodium or fibre, and can set different
  goals for different days of the week, in grams or percent (lines 347, 1189, 1190, 1246).
- Technical summary: Food domain: a target record with a nutrient, an amount, a unit and a weekday. No register row
  names nutrient targets or per-day goals; nothing in the snapshot. It needs the matching nutrient values stored on
  each entry, which the register does not confirm [VERIFY]. The unit (grams or percent) must be a typed value, with no
  silent conversion (CLAUDE.md Errors). A trainer sees targets only with the nutrition grant (ADR-009).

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

#### PF-032 Meal-level calorie and macro targets

- Plain explanation: The person sets calorie and macro targets per meal, so each meal fits the day's macros (lines
  1473, 1521).
- Technical summary: Food domain: a target tied to a meal slot. No register row names per-meal targets and the
  snapshot has none; it needs a meal slot on entries, which is not a named field in the domain entities [VERIFY]. It
  would build on the daily targets of PF-026. The calculation rules are an owner fact, not guessed (CLAUDE.md Facts).

#### PF-033 Flexible weekly calorie budget

- Plain explanation: The person gets a weekly calorie budget they can move between days (lines 1478, 1497).
- Technical summary: Food domain: a weekly target over seven JournalDay totals. No register row names a weekly budget;
  nothing in the snapshot. Data: a weekly amount and the daily totals already derived by F-017. How a week starts and
  how unused calories carry over are not recorded [VERIFY]; the day belongs to the client-confirmed journal date
  (domains.md). Rounding and dates follow ro-RO (QG-07).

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

#### PF-038 Carb-first fuel top-ups

- Plain explanation: When a training session moves, the app suggests extra carbohydrate-first top-ups, up to 3 a week
  (lines 984, 1037).
- Technical summary: Food domain linked to a training schedule, which lives in the strength domain; the food to
  strength edge is not allowed by domains.md forbidden imports for food, so the combination would need an app-level
  composition [VERIFY]. No register row names fuel timing and the snapshot has none. Data: planned sessions and a food
  suggestion rule; the rule is a nutrition fact for the owner to supply (CLAUDE.md Facts). Notification of a top-up
  would use the notification feature F-009, if adopted.

#### PF-039 Watch, tablet and other device apps

- Plain explanation: The app also runs on a watch, a tablet or other devices, so the person can log on whichever device
  is at hand (chapter lines 1218, 1350, 1483, 1410). The catalogue records watch, tablet, Mac and Vision builds, and
  also notes that Eat & Track users asked for a watch app (line 290).
- Technical summary: Register row F-047 (paired-watch set logging) covers a watch for strength sets, in the strength
  domain (domains.md:50); it is not selected and has no code. Tablet and other device apps have no row. Ritm is an
  installable phone-first web app (ADR-002, CLAUDE.md Stack), so a tablet already runs the same web app, while a native
  watch app is outside that platform decision [VERIFY]. A watch app would need its own sign-in and sync path to the same
  database, which touches the authorization rule (QG-13) and the draft store (ADR-010).

#### PF-040 Water tracking

- Plain explanation: The person logs how much water they drank, including custom amounts, and one app adds reminders
  (lines 175, 574, 1194, 1334).
- Technical summary: Food domain by the S18 mapping; the entity is a water entry per journal date [VERIFY] and is not
  in domains.md. No register row names water and the snapshot has none. Data: client id, date, amount and unit, owned
  by the client (trainer reads need a grant; which category covers water is not stated [VERIFY]). Reminders would
  reuse the notification feature F-009 (conditional). Numbers are shown in ro-RO (QG-07).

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

#### PF-042 Intermittent fasting

- Plain explanation: The person sets a fasting plan and times their fasts, with timers and plans such as 16:8 (lines
  181, 1206, 1337, 1472).
- Technical summary: Food domain by the S18 mapping; the entities would be a fasting plan and a fast with start and
  end times [VERIFY], not in domains.md. No register row names fasting, and F-036 (optional time on a food entry) is
  not a timer; nothing in the snapshot. A running timer must survive a closed app, so the start and end are stored and
  the display is computed. Medical claims are a legal or domain fact that becomes an OPEN item (CLAUDE.md Facts).
  Reminders would need F-009.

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

#### PF-045 Digestion and bowel monitoring

- Plain explanation: The person notes digestion and bowel movements, to see how food affects them. The catalogue
  records it for Eat & Track as a PRO feature listed on the website only, with the story 'note effects of food' (lines
  202, 366).
- Technical summary: Health tracking with no register row and no domain. The closest by purpose is food, because the
  catalogue story links the entry to food (lines 202, 366), but food's purpose is the food journal (domains.md:49);
  measurement is the pilot event log (domains.md:47). The data would be dated client entries, likely with a type and
  optional note; the shape is not recorded in the catalogue [VERIFY]. It is sensitive personal data touching QG-05,
  the consent categories and database-side authorization (F-003, QG-13).

#### PF-046 GLP-1 three-meal plan mode

- Plain explanation: A mode cuts the meal plan down to three meals a day for people on this type of medication (lines
  988, 1066).
- Technical summary: Food domain, a variant of a meal plan, which depends on a meal plan existing (see PF-061). No
  register row names a medication-related plan and the snapshot has none. Health-related medication data is sensitive
  personal data, so any stored flag needs authorization in the database (QG-13) and must stay out of logs (QG-05).
  Whether a medication flag is a permitted data category is a legal fact for the owner, not decided here [VERIFY].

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

#### PF-048 Mood, symptom and body metric tracking

- Plain explanation: The person tracks extra values such as mood, symptoms and body metrics and can link them to what
  they eat. YAZIO lists it as a Pro feature on iOS, with basic symptoms also listed as free (lines 1345, 1388).
- Technical summary: Mood, symptom and body metrics have no register row and no domain; measurement is only the pilot
  event log (domains.md:47). The closest by purpose is food, since the YAZIO story links the values to food (line
  1388), though food's purpose is the food journal (domains.md:49). The data would be dated client values by kind
  (mood, symptom, metric), whose list is not recorded [VERIFY]. This is sensitive personal data touching QG-05, the
  consent categories and database-side authorization (F-003, QG-13). The catalogue marks a possible merge with the
  exercise and steps feature.

#### PF-049 Data export

- Plain explanation: The person exports their own data, for example by emailing the diary and measurement history as an
  Excel file (chapter lines 195, 400, 1352). YAZIO lists a plain export of the person's own data (line 1352).
- Technical summary: Belongs to transfer (domains.md:52), entity WorkoutExportFile. Register row F-060 (export a
  personal workout history CSV) is selected and partly built: ExportScreen.tsx:35 exports workouts only, with the format
  provisional (snapshot Code snapshot section). F-037 (date-limited printable nutrition report) is not selected. Food
  and measurement data are not exported today, and an Excel format or email delivery is not named in the register
  [VERIFY]. Export reads only the person's own records, still decided in the database (QG-13), and a file leaves the app
  only through the one network door (QG-08).

#### PF-050 Measurement report

- Plain explanation: A report of the person's body measurements so they can review progress. Eat & Track lists it as a
  PRO feature on its website only (lines 196, 354).
- Technical summary: No register row and no domain for measurements (see body measurements). The closest existing home
  is food, where a date-limited printable nutrition report (F-037, conditional; feature-register.md:47) is the nearest
  report, or transfer, which owns moving records out (domains.md:52). Neither covers measurement data, and the
  transfer domain's export is scoped to the client's own strength records (domains.md:52). It would read dated
  measurement values, which first need the data to exist, and it touches the consent scope and QG-05. The catalogue
  marks a possible merge with progress charts and downloadable reports.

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

#### PF-053 Downloadable progress reports

- Plain explanation: The person downloads a progress report to keep or share (lines 1216, 1274).
- Technical summary: Food domain for the nutrition part. The register row F-037 (date-limited printable nutrition
  report) covers a nutrition report and is conditional; progress beyond nutrition (weight, workouts) is not named. A
  downloaded file leaves access control, a known concern of the transfer domain (domains.md), so what it contains
  needs the consent rules (ADR-009). Not in the snapshot. A combined report across domains would need composition in
  the app layer [VERIFY].

#### PF-054 Grocery list from diary or plan

- Plain explanation: A shopping list is built from the diary or the meal plan, combined across recipes and, in one
  app, grouped by store section (lines 176, 339, 571, 749, 979, 1212, 1339).
- Technical summary: Food domain by the S18 mapping; the entities would be a list and list items derived from recipes
  or a plan [VERIFY]. No register row names a grocery list and the snapshot has none. It depends on recipes or a plan
  existing first (PF-004, PF-057 or PF-061). Quantities are combined by a unit rule that the owner must define, and
  the list is client-owned data. Store sections and package counts are not recorded as Ritm facts [VERIFY].

#### PF-055 Recipe links to any URL

- Plain explanation: A saved recipe can link to any web address, not only video, so the person keeps the source (lines
  185, 341).
- Technical summary: Food domain, a link field on Recipe. The nearest register row is F-041 (start a personal recipe
  from a web page), blocked on F-005; saving only a link is not the same. Not in the snapshot. A stored link is a
  user-supplied address, so opening it leaves the app's origin; the one network door and the unlisted origin rule
  apply (QG-08, ADR-016). Link validation is not described in the sources I read [VERIFY].

#### PF-056 Meal ideas fitting the calorie limit

- Plain explanation: The app suggests meal ideas that fit the person's calorie limit; the counts differ between
  sources, 300+ or 350+ (lines 188, 337).
- Technical summary: Food domain: a list of suggestions filtered by a target. No register row names it; F-031
  (scheduled food suggestions) is time-based. Not in the snapshot. It needs the calorie target of PF-026 and a source
  of meal ideas, which is an owner content decision [VERIFY]. Content provenance cannot be invented (CLAUDE.md Facts).

#### PF-057 User-built weekly meal plan with drafts

- Plain explanation: The person builds their own Monday to Sunday plan from their own meals and recipes, can assign
  one meal to several days and save drafts (lines 570, 632).
- Technical summary: Food domain, a new plan entity over FoodEntry-like meals [VERIFY]; domains.md lists plans under
  coaching (trainer-authored), not for the client. The nearest register row is F-011 (trainer-authored plans and
  assignments), which does not say plans include meals. Not in the snapshot. A draft is an unsent save, so it follows
  the online-first rule with idempotent commands (ADR-010); an offline draft for food is not recorded [VERIFY].

#### PF-058 Recipe builder and dictation

- Plain explanation: The person builds a recipe by typing, pasting or dictating itemised ingredients, and the app
  calculates the per-serving nutrition (lines 572, 637).
- Technical summary: Food domain: Recipe built from ingredient lines. The register rows F-042 (recipe by cooked batch
  weight) and F-012 (reusable personal foods) cover a recipe, not dictation, and neither is in the snapshot.
  Ingredient values follow the per 100 g calculation (domains.md). Dictation is a text input route and the speech to
  text step is not recorded [VERIFY]. Photos and video on a recipe are separate media items (see PF-009).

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

#### PF-061 Training-aware weekly meal plan

- Plain explanation: The app generates a week of meals whose size follows hard, easy and rest training days, starting
  from today when joined mid-week (lines 744, 974, 989).
- Technical summary: Food domain by the S18 mapping, but it needs the training schedule from the strength domain, and
  domains.md forbids that import for food, so combination would be app-level [VERIFY]. No register row names a meal
  plan and the snapshot has none. A plan needs targets (PF-026), a recipe source and a rule that scales portions, all
  owner or domain facts not in the sources. Up to 3 hard days a week is the vendor figure only (line 744).

#### PF-062 Selective meal-slot planning

- Plain explanation: The person asks the plan to cover only some meals, for example weekday lunches and dinners, and
  can set their own baseline targets (lines 745, 978, 824).
- Technical summary: Food domain, an option on a meal plan (PF-061), so it needs that plan to exist first. No register
  row names a plan and the snapshot has none. Data: a set of selected weekday and slot pairs and the baseline targets.
  Android parity is unconfirmed in the sources (line 745) and does not apply to the installable app [VERIFY]. Targets
  follow PF-026.

#### PF-063 Allergy and cooking-routine filtering

- Plain explanation: The person picks allergies and a cooking style (cook fresh, prep ahead or packaged) so the plan
  avoids allergens (lines 746, 987). The source says it supports omnivore diets only.
- Technical summary: Food domain, filters on plan generation. No register row names allergies or cooking routines, and
  the snapshot has none. Allergy data is health data, so it needs database authorization and must not appear in logs
  (QG-13, QG-05). Correct allergen tagging of recipes is a safety fact that cannot be invented (CLAUDE.md Facts); it
  needs an owner or domain source [VERIFY].

#### PF-064 Plan review and meal swapping

- Plain explanation: The person reviews the planned meals and swaps a dish for a replacement before accepting the
  week; swapping stays open until shopping, prep or logging starts (lines 747, 977).
- Technical summary: Food domain, an edit of a plan item with a lock rule. No register row names meal swapping and the
  snapshot has none. It depends on a plan (PF-061 or PF-057). The lock rule needs a state per plan week, and the
  commands must be idempotent (ADR-010). Replacement candidates come from a recipe set, which does not exist in Ritm
  yet [VERIFY].

#### PF-065 Batch-prep plan (Prep Session)

- Plain explanation: The app groups prep steps shared by the week's recipes into one prep session and portions batches
  in whole grams (lines 750, 980).
- Technical summary: Food domain, a derived view over a plan's recipes. No register row names a batch-prep plan; the
  register has F-042 (recipe by cooked batch weight) for batch weights, which is only related. Not in the snapshot. It
  needs recipe steps stored in structured form, which the domain entities do not list [VERIFY]. Depends on a plan and
  recipes existing.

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

#### PF-067 Recipes with calories and macros per portion

- Plain explanation: Each recipe shows ingredient amounts, steps and calories and macros per portion (lines 976,
  1042). The source's recipes come from a reviewed library and cannot be user-made.
- Technical summary: Food domain: Recipe with a per-portion result. The register rows F-042 (recipe by batch weight)
  and F-014 (portion calculation) cover portion values; a recipe collection with macros is not named. Not in the
  snapshot. Per-portion values follow energy per 100 g times grams over 100 (domains.md); protein, carbohydrate and
  fat need to be stored [VERIFY].

#### PF-068 Kitchen Mode (step-by-step cooking view)

- Plain explanation: A cooking view shows one step at a time in large type with the screen kept on and timers (lines
  981, 837, 1053).
- Technical summary: Front-end view over a recipe's steps, assigned to food by S18. No register row names it and the
  snapshot has none. It needs structured steps on Recipe (not in the domain entities [VERIFY]) and, on an installable
  web app, a way to keep the screen awake, whose browser support is not recorded in the sources [VERIFY]. Timers must
  not need network. Text is Romanian through t() (QG-07).

#### PF-069 In-app recipe library

- Plain explanation: The app provides a library of ready recipes, with counts such as 2K+, 1,500+ or 2,900+ in
  different sources, and filters and a cooking mode in one (lines 1199, 1210, 1338).
- Technical summary: Food domain: a curated Recipe set. No register row names a recipe library; F-044 (trainer-shared
  food templates) shares trainer items only. Not in the snapshot. Content needs an owner-held source and rights, an
  OPEN item and not an assumption (CLAUDE.md Facts). Recipes would be read-only reference data for all clients, so
  authorization is simple, but the counts are competitor claims only [VERIFY].

#### PF-070 Goal-based custom meal plans

- Plain explanation: The app builds a meal plan for the person's goal, and some versions log the planned meals
  automatically (lines 1209, 1260, 1340, 1399).
- Technical summary: Food domain. The nearest register rows are F-044 (trainer-shared food templates) and F-011
  (trainer-authored plans), neither of which generates plans from a goal. Not in the snapshot. A generated plan needs
  targets (PF-026), a recipe source and a rule engine, all undefined; automatic logging writes FoodEntry rows and must
  stay confirmed and idempotent (ADR-010). Regional availability noted by the source (US, UK, CA, IE, NZ, AU) is a
  competitor fact.

#### PF-071 Budget and time-friendly meal options

- Plain explanation: Meal plan options can be filtered by budget or time to cook (line 1211). The sources say nothing
  more.
- Technical summary: Food domain, filters on recipes or a plan. No register row names budget or time filters and the
  snapshot has none. It needs a cost and a time value on each recipe, which Ritm does not store [VERIFY]. It builds
  on PF-069 or PF-070 existing.

#### PF-072 Grocery app syncing and delivery

- Plain explanation: The shopping list can be synced to a grocery app for delivery, in the United States only (line
  1213).
- Technical summary: Food domain integration. No register row covers grocery services; it would need a new network
  origin and likely a partner secret, so an ADR first (QG-08, ADR-016, QG-12). Not in the snapshot. A shared shopping
  list would also send item names to a third party, which touches the rule on personal data (QG-05). Availability in
  Romania is not recorded [VERIFY].

#### PF-073 Recipe and grocery list sharing

- Plain explanation: The person shares a recipe or a shopping list with someone else (line 1214).
- Technical summary: Food domain. The nearest register row is F-044 (trainer-shared food templates), which covers
  sharing from a trainer only. Sharing between any two people is new access: the consent domain has pair relationships
  and per-category grants (domains.md), and recipe or list sharing is not one of its categories [VERIFY]. Not in the
  snapshot. Access must be decided in the database (QG-13).

#### PF-074 Meal Prep Mode and Diet Preference

- Plain explanation: A help text lists Meal Prep Mode and Diet Preference as extras (line 1215). The sources give no
  detail of what they do.
- Technical summary: Food domain by the S18 mapping, but the capability is not described, so nothing technical can be
  traced; it may relate to batch prep (PF-065) or to a diet type for plans [VERIFY]. No register row names either and
  the snapshot has none. Treat as an OPEN item until the owner names a concrete need.

#### PF-075 Weight-loss diet plans

- Plain explanation: The person follows a structured diet plan for weight loss (lines 1474, 1523). The sources do not
  say what a plan contains.
- Technical summary: Food domain, a plan template. No register row names diet plans and the snapshot has none; the
  catalogue notes a possible merge with PF-070. Diet advice is a domain or legal fact that must be sourced and not
  invented (CLAUDE.md Facts), so the content is an OPEN item. Data model and generation would follow PF-070 [VERIFY].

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

#### PF-077 Share a day or meal as an image

- Plain explanation: The person shares a day, or a meal, as an image to show it to others (chapter lines 183, 387). The
  catalogue marks the meal variant and the tier as unconfirmed.
- Technical summary: Discovery domain, deferred (domains.md:53), which holds the Stories sharing experiment. Register
  row F-026 (Stories sharing experiment, conditional, not selected) is the closest; whether it produces an image is not
  stated in the register table [VERIFY]. The domain's invariants say excluded Stories fields disappear from the image
  and link, and no journal values appear in the URL (domains.md:53). An image is built from food journal data, so the
  food edge and the sharing scope must apply (consent domain, QG-13). No code exists today.

#### PF-078 Friends' diary sharing

- Plain explanation: The person views friends' diaries, goals and progress, copies their meals and shares their own food
  library (chapter lines 192, 385). The catalogue records it as a paid feature on both phone systems.
- Technical summary: Consent domain (domains.md:48). Per-category sharing F-021 and the pair relationship F-002 are
  selected and built for a trainer pair; a friend relationship is not named in the register and no code exists today. A
  friend would be a second relationship kind next to the trainer pair; whether the Relationship entity can carry it is
  [VERIFY], and a new relationship type would be a contract and authorization change that needs an ADR (operating-model
  stop condition 1). Copying meals touches the food domain, which the consent domain may not import (domains.md:84).
  Reads stay decided in the database (QG-13).

#### PF-079 Specialist plan export

- Plain explanation: A specialist exports meal plans as PDF or Word, or sends them by email, and delivers plans, daily
  activities and video workouts to clients through the in-app chat (chapter lines 214, 382). The source is a report and
  a third-party overview; the catalogue marks the date limit as unconfirmed.
- Technical summary: Transfer (domains.md:52) combined with coaching. The nearest register rows are F-037 (date-limited
  printable nutrition report, not selected) and the trainer read F-090 (selected); an export of a plan from a specialist
  to a client is not named, and Ritm has no plan entity yet (later Plan and Assignment in coaching, domains.md:51)
  [VERIFY]. A PDF or Word output is a file format decision that the register does not make [VERIFY]. An export reads
  another person's data only under consent (QG-13) and leaves the app through the one network door (QG-08).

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

#### PF-081 Community forum

- Plain explanation: A public forum where members of the app talk to each other for peer support. MyFitnessPal lists a
  community forum; the catalogue notes the tier and platform are inferred (lines 1200, 1278).
- Technical summary: A public forum has no register row. The closest home is discovery (deferred; public trainer
  profiles, search and inquiries; domains.md:53), the only domain with public content, but its public pages expose
  trainer information and keep client journals private. The data would be public posts and replies by account holders.
  Moderation and reporting are not recorded in the catalogue [VERIFY]. It touches QG-05 (no journal content or
  personal data in logs), the one-network-door rule (QG-08) if content is hosted elsewhere, and consent, since posts
  must never expose journal data. The catalogue marks a possible merge with friends and support groups.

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

#### PF-083 Nutrition coach content

- Plain explanation: The app has a nutrition coach that supplies coaching content to the person (chapter line 1348). The
  catalogue holds one row only, marks the tier as unconfirmed, and notes that another source describes no standalone
  nutrition coach.
- Technical summary: Commerce, deferred (domains.md:54). Register row F-082 (content library and entitlements, deferred,
  not selected) is the closest, but it is trainer content for sale, not content supplied by the app itself (register
  feature-register.md:92). It would need content items and an access rule per person, not modelled in this pass
  (domains.md:54). Who writes the content and whether it needs a nutrition-expert review is a domain fact that CLAUDE.md
  (Facts) says must not be invented, so it is an OPEN item [VERIFY]. Nothing is in the code today.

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

#### PF-085 Ad-free experience

- Plain explanation: The app shows no advertising. The catalogue records it as a paid benefit for Eat & Track,
  MyFitnessPal, YAZIO and Lose It!, with free tiers showing ads (lines 203, 1207, 1242, 1347, 1481, 1544).
- Technical summary: This is a product property, not a register feature, and it has no domain. Ritm's hard rule allows
  no telemetry, analytics or unlisted origin and one network door (QG-08, ADR-016, EN-5), so ad content from another
  origin is already excluded by that rule. The closest home to a paid, ad-free tier is commerce (deferred; payments
  and entitlements, domains.md:54), but there is nothing to remove as no ads exist; the item matters only if a free
  tier with ads were ever chosen, which would be an owner decision. No code or snapshot section is involved (the
  snapshot records none).

#### PF-086 Pricing and plans (non-feature rows)

- Plain explanation: The catalogue lists four price rows for one vendor's paid plan: monthly, six-month, annual and a
  plain PRO entry (chapter lines 225-228). The rows are prices, not features, and the catalogue flags them for the
  owner, who decides whether they are a feature at all.
- Technical summary: Commerce, deferred (domains.md:54). It is not a feature by the catalogue's own note, and the
  register has no row for app plans: F-081 (payments, reconciliation and refunds) is for trainer payments, not Ritm
  plans. Prices, billing periods and a pricing page would be owner and commercial decisions; the payment provider and
  commercial rules are open items in the register's notes (feature-register.md:311). Nothing is in the code today, and a
  price or plan cannot be invented (CLAUDE.md Facts, Scope).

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

#### PF-089 Priority customer support

- Plain explanation: Paying members get faster help when they have a problem. MyFitnessPal lists priority customer
  support for Premium and Premium+ (lines 1217, 1276).
- Technical summary: Customer support has no register row and no domain. The closest home is commerce (deferred;
  payments, entitlements and offers; domains.md:54) because priority depends on a paid tier, with identity as the
  owner of the account that a support request would refer to (domains.md:46). It is mainly an operating process,
  with at most a way to reach support from the app; no data model is recorded [VERIFY]. A support message may
  carry personal data or journal content, which touches QG-05 and, if a form sends it elsewhere, the network rule
  (QG-08, ADR-016).

#### PF-090 PRO subscription unlocking extras and removing ads

- Plain explanation: The person subscribes to a paid plan, which unlocks extra features and removes advertisements, to
  get the full app (chapter line 1407). The catalogue records one user story only, with the platform unconfirmed.
- Technical summary: Commerce, deferred (domains.md:54). Register rows F-081 (payments) and F-082 (content library and
  entitlements) are the closest, both deferred and not selected; neither names an app subscription, and F-081 is for
  trainer payments. It needs an entitlement per account and a gate in the client or the database; the database must
  decide it (CLAUDE.md Hard rules, QG-13), not the client. Ritm has no advertisements, so the ad-removal half has
  nothing to remove (see the ad-free row PF-085 in the proposals table). Price and provider are open items [VERIFY].
  Nothing is in the code today.

#### PF-091 Cross-platform Premium entitlement

- Plain explanation: One paid subscription works on the phone and on the web: a purchase in one store unlocks that phone
  system and the web, and a web purchase works everywhere (chapter lines 1484, 1546). The rules come from the vendor's
  own blog only, so the catalogue marks them unconfirmed.
- Technical summary: Commerce, deferred (domains.md:54). Register row F-082 (content library and entitlements, deferred)
  is the closest, with F-081; a cross-platform entitlement is not named. Ritm is one web app (ADR-002), so one
  entitlement per account already spans devices and no store-specific purchase is involved unless a native shell is
  added later [VERIFY]. The entitlement record belongs in the database and is checked there (QG-13). Nothing is in the
  code today.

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

#### PF-093 Home-screen widget

- Plain explanation: A small panel on the phone's home screen that gives quick access to the app. The catalogue
  records it for Eat & Track as a PRO feature listed on the website only, so the benefit is quick access (lines 199,
  393).
- Technical summary: A device widget has no register row and no domain. Ritm is an installable web app (ADR-002); the
  snapshot records a service worker that caches only the app shell and an update prompt, and no widget code (snapshot,
  'PWA'). The closest home is the app shell in src/app rather than a domain. What a widget would show would read
  existing food or workout data, so it touches the journal-today composition and consent only for the client's own
  data. Whether a web app can offer a widget on the target phones is unknown [VERIFY].

#### PF-094 Web app access

- Plain explanation: The person uses the app in a web browser on a computer, to log from there (chapter lines 200, 395).
  The catalogue records it as a paid feature on the vendor's site only.
- Technical summary: Identity and platform (domains.md:46). Ritm is already an installable phone-first web app (ADR-002,
  CLAUDE.md Stack): the service worker caches the app shell only and an update prompt exists (src/app/pwa/sw.js,
  UpdatePrompt.tsx), and the PWA package WP-029 is partially done (snapshot, Work packages section). So the access
  itself is built, and no register row names it. A desktop layout and its screens are not described in the snapshot
  [VERIFY]. Text stays in Romanian with ro-RO formatting (QG-07).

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

#### PF-096 Instant start without signup

- Plain explanation: The person starts using the app before registering an account (chapter line 1351). The catalogue
  records it as free on iOS, with no further detail.
- Technical summary: Identity (domains.md:46). No register row allows use without an account: F-001 is accounts and
  sign-in, with an emailed one-time code, and the first sign-in creates the account (SignInScreen.tsx:52). The identity
  invariant 'a client can start alone' means without a trainer, not without an account [VERIFY]. Use without an account
  conflicts with the rule that every protected read and write is decided in the database for a known actor (CLAUDE.md
  Hard rules, F-003, ADR-009, QG-13). The only same-device state in the design is the workout draft (ADR-010), so
  anonymous use would be an ADR and owner decision, not a build task.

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
