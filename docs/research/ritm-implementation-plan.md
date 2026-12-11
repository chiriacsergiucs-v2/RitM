# Ritm implementation plan

Output of steps S24 to S30 of `goals/ritm-feature-plan.md`. Proposals only: nothing here changes Ritm's approved scope. Ids PF, PA, PM and PT
are provisional and unchecked by CI; uniqueness is verified by script in step S30. The feature entries are in
`docs/research/ritm-feature-proposals.md`.

## Dependency graph (S24)

The `Dependencies` bullets of the entries mix hard prerequisites with soft relations. A graph over every mention is one cycle of 80 entries
(first pass, discarded). Three workers therefore classified each PF reference under one rule and the graph below uses the hard edges only.
Hard: the entry needs, builds on or extends the other, uses a table, function, screen or type that the other introduces, or the other is the
register prerequisite of the same register feature. Soft: shares an existing screen or entity, possible merge or overlap, later extension (the
arrow then points the other way), alternative or background. Mutual pairs with no clear direction are soft both ways. Prerequisites that are not
PF entries (register features, work packages, owner items) stay in the entries. The classification tables with a reason per edge are in the work
files `docs/research/work/parts/depclass-1.md` to `depclass-3.md`, whose rows are repeated in the edge table below.

Nodes: 143. Hard edges: 175. Soft relations: 359. Entries with no hard PF prerequisite: 48. Entries that no entry needs: 96. Missing rows: 0. Dangling ids: 0.
Cycles in the hard graph (groups of 2 or more): 0.

### Layers

Layer 0 needs no other PF entry; layer n needs an entry of layer n-1 at the deepest. Milestones (S27) take whole layers or parts of layers in order.

| Layer | Count | Entries |
| --- | --- | --- |
| 0 | 48 | PF-001, PF-002, PF-004, PF-005, PF-009, PF-012, PF-014, PF-019, PF-023, PF-027, PF-031, PF-034, PF-035, PF-036, PF-037, PF-039, PF-041, PF-042, PF-043, PF-044, PF-045, PF-047, PF-048, PF-049, PF-051, PF-052, PF-053, PF-074, PF-076, PF-077, PF-078, PF-079, PF-080, PF-081, PF-082, PF-083, PF-084, PF-085, PF-086, PF-089, PF-092, PF-093, PF-094, PF-095, PF-096, PF-099, PF-108, PF-109 |
| 1 | 49 | PF-003, PF-006, PF-008, PF-010, PF-011, PF-013, PF-016, PF-017, PF-018, PF-020, PF-022, PF-024, PF-026, PF-029, PF-030, PF-038, PF-050, PF-054, PF-055, PF-057, PF-059, PF-067, PF-069, PF-087, PF-100, PF-101, PF-102, PF-103, PF-104, PF-105, PF-106, PF-107, PF-110, PF-112, PF-113, PF-114, PF-115, PF-116, PF-117, PF-118, PF-119, PF-121, PF-122, PF-123, PF-126, PF-127, PF-128, PF-129, PF-130 |
| 2 | 19 | PF-007, PF-015, PF-021, PF-025, PF-028, PF-032, PF-033, PF-056, PF-061, PF-064, PF-065, PF-066, PF-072, PF-073, PF-090, PF-097, PF-098, PF-120, PF-125 |
| 3 | 10 | PF-040, PF-046, PF-058, PF-062, PF-063, PF-068, PF-070, PF-071, PF-088, PF-091 |
| 4 | 6 | PF-060, PF-075, PF-111, PF-124, PF-131, PF-132 |
| 5 | 5 | PF-133, PF-134, PF-139, PF-140, PF-141 |
| 6 | 1 | PF-135 |
| 7 | 3 | PF-136, PF-137, PF-138 |
| 8 | 2 | PF-142, PF-143 |

### Edge table

| Entry | Name | Layer | Hard needs | Needed by (hard) | Soft relations | Reasons |
| --- | --- | --- | --- | --- | --- | --- |
| PF-001 | Food database and food search | 0 | — | PF-003, PF-006, PF-007, PF-008, PF-010, PF-011, PF-013, PF-016, PF-018, PF-020, PF-097 | PF-003, PF-006, PF-008, PF-010, PF-011, PF-013, PF-018 | soft: those entries read or extend the table PF-001 introduces, so the arrows point to PF-001, not from it |
| PF-002 | Food diary with calorie and macro totals | 0 | — | PF-021, PF-022, PF-024, PF-026, PF-097, PF-110, PF-114, PF-115 | PF-022, PF-024, PF-026, PF-033 | soft: they reuse the `food_day_macro_totals` view that PF-002 introduces (they hold the hard edge) |
| PF-003 | Barcode scanning | 1 | PF-001 | PF-097 | — | PF-001: scan resolves a GTIN against the indexed `food_catalog_products.gtin` that PF-001 introduces |
| PF-004 | Custom foods and recipes creation | 0 | — | PF-020, PF-054, PF-055, PF-057, PF-058, PF-059, PF-063, PF-065, PF-067, PF-068, PF-069, PF-071, PF-073, PF-112, PF-113 | PF-001, PF-005, PF-008, PF-010, PF-016, PF-020 | soft: PF-001 is only one possible source for a recipe ingredient; the others reference or extend personal foods, so they follow PF-004 |
| PF-005 | Saved (custom) meals | 0 | — | — | PF-004, PF-012, PF-014 | soft: lines copy label values of `food_entries` (not a PF-004 table); PF-012 and PF-014 share the day view and add flow |
| PF-006 | Nutri-Score display | 1 | PF-001 | — | PF-004, PF-010, PF-019, PF-020 | PF-001: adds grade columns to `food_catalog_products`, a table PF-001 introduces; soft: PF-004 is the alternative food source; PF-019 and PF-020 supply optional nutrient columns only if the grade is computed in Ritm; PF-010 follows |
| PF-007 | AI calorie estimation from meal photos | 2 | PF-001, PF-009, PF-013 | — | PF-011 | PF-009: reuses the meal-photo table and storage PF-009 introduces; PF-013: reuses the draft entry and confirmation step PF-013 introduces; PF-001: food matching runs against the catalog PF-001 introduces; soft: PF-011 changes the same route check but PF-007 adds its own route value |
| PF-008 | Favourites and favourite-food tagging | 1 | PF-001 | — | PF-004, PF-018 | PF-001: `food_favourites` references `food_catalog_products`; register F-029 depends on F-005 (feature-register.md:39), the register feature of PF-001; soft: PF-004 is the alternative food reference; PF-018 shares the search screen and follows |
| PF-009 | Meal photos in the diary | 0 | — | PF-007 | PF-007, PF-044 | soft: they reuse the photo table, bucket or `src/platform/media/` that PF-009 introduces, so they follow it |
| PF-010 | Food and nutrition comparison | 1 | PF-001 | — | PF-004, PF-006 | PF-001: reads `food_catalog_products` records; PF-004 is the alternative source; soft: PF-004 is an alternative food source; PF-006 matters only if a grade is shown |
| PF-011 | Search, previous-meal and manual-entry logging | 1 | PF-001 | — | PF-005, PF-012, PF-014 | PF-001: the `catalog` route and `catalog_product_id` column point at `food_catalog_products` and the search path uses CatalogSearchScreen of PF-001; soft: they share the add screen or copy action; no new thing of PF-011 is needed |
| PF-012 | Meal category reassignment and entry timestamps | 0 | — | PF-032 | PF-005, PF-011, PF-032 | soft: they share the add and day screens or reuse `meal_slot`, so they follow PF-012 |
| PF-013 | Natural-language text meal description logging | 1 | PF-001 | PF-007, PF-015 | PF-011, PF-015 | PF-001: matching step maps words to the catalog PF-001 introduces; soft: PF-011 shares the entry route; PF-015 reuses the draft list and follows |
| PF-014 | Quick add and multi-day repeat logging | 0 | — | — | PF-005, PF-011 | soft: they share the copy action or add flow that already exists |
| PF-015 | Voice logging | 2 | PF-013 | PF-058 | PF-001 | PF-013: ends in the draft list and matching function PF-013 introduces; soft: reached only through PF-013 (transitive) |
| PF-016 | Food ratings | 1 | PF-001 | — | PF-004, PF-008 | PF-001: `food_ratings` references a food; the catalog table PF-001 introduces is taken as the base food source (PF-004 is the alternative); soft: PF-004 is the alternative food reference; PF-008 only shares the reference shape |
| PF-017 | Combined food, exercise and weight logging | 1 | PF-031 | — | PF-034 | PF-031: the combined view adds a weight card reading the body_weight_entries table PF-031 introduces; soft: exercise already exists in the journal-today composition; PF-034 activity is a later addition |
| PF-018 | Verified-foods filter | 1 | PF-001 | — | PF-008 | PF-001: adds `verification` column and search argument to `food_catalog_products` and `food_search_catalog` that PF-001 introduces; soft: shares the search screen filter and follows |
| PF-019 | Nutrient analysis and in-depth food analysis | 0 | — | PF-020 | PF-002, PF-020, PF-021, PF-022, PF-028 | soft: PF-019 itself adds the nutrient columns and `food_day_nutrients` view; PF-002 and PF-022 share existing entries; PF-020, PF-021 and PF-028 extend it and so follow |
| PF-020 | Micronutrient tracking | 1 | PF-001, PF-004, PF-019 | PF-021, PF-028 | PF-006, PF-021, PF-028 | PF-019: totals extend the `food_day_nutrients` view that PF-019 introduces; PF-001: adds the same nutrient columns to `food_catalog_products` that PF-001 introduces; PF-004: adds the same nutrient columns to `food_personal_foods` that PF-004 introduces; soft: they depend on its columns, so the arrow points to PF-020 |
| PF-021 | Net carbs mode | 2 | PF-002, PF-020 | — | PF-022 | PF-020: needs the fibre and sugar-alcohol columns PF-020 introduces; PF-002: needs carbohydrate totals from the `food_day_macro_totals` view PF-002 introduces and its day summary; soft: shares the carbohydrate totals that PF-002's view supplies |
| PF-022 | Macro totals and breakdown | 1 | PF-002 | PF-025 | PF-019, PF-026 | PF-002: uses the `food_day_macro_totals` view that PF-002 introduces; soft: they reuse the view or breakdown and follow |
| PF-023 | Advanced calorie tools (store wording) | 0 | — | — | PF-019 | soft: the catalogue says it may be the same feature (possible merge); nothing is designed |
| PF-024 | Insights and long-term trend analysis | 1 | PF-002 | — | PF-022, PF-026, PF-033 | PF-002: reads per-date macro totals from the `food_day_macro_totals` view PF-002 introduces; soft: PF-022 shares the view and adds only a breakdown; PF-026 and PF-033 reuse the series and follow |
| PF-025 | Advanced macros and health metrics | 2 | PF-022 | — | PF-031, PF-041, PF-048 | PF-022: its macro half is the macro-breakdown entry PF-022; soft: health and body metrics overlap or share a body domain not yet placed |
| PF-026 | Personalised calorie and macro goals | 1 | PF-002 | PF-028, PF-032, PF-033, PF-056, PF-060, PF-061, PF-062, PF-070, PF-098 | PF-022, PF-027, PF-028, PF-031, PF-032, PF-033 | PF-002: progress compares day totals, incl. macros, from the view PF-002 introduces; soft: PF-022 shares the totals; PF-027 and PF-031 feed only an optional calculator; PF-028, PF-032 and PF-033 extend the goals table and follow |
| PF-027 | Body-stat calculators (BMR, BMI, TDEE and related) | 0 | — | PF-029 | PF-026, PF-029, PF-030, PF-031 | soft: they consume or reuse its results or weight input, so they follow |
| PF-028 | Custom nutrient targets and per-day goals | 2 | PF-020, PF-026 | PF-040 | PF-019, PF-022, PF-040 | PF-026: extends the goals files and screen PF-026 introduces; PF-020: progress needs the nutrient columns PF-020 introduces; soft: PF-019 and PF-022 only share totals; PF-040 reuses its table and follows |
| PF-029 | Free web macro calculator with sample week | 1 | PF-027 | — | PF-026 | PF-027: reuses the pure calculator functions PF-027 introduces; soft: macro targets are only an input idea; nothing of PF-026 is read |
| PF-030 | Weekly weight check-in and adaptive calorie targets | 1 | PF-031 | — | PF-026, PF-027 | PF-031: reads body_weight_entries introduced by PF-031; soft: targets use their own table `body_calorie_targets`; PF-026 and PF-027 are related inputs, not read |
| PF-031 | Weight logging and weight goal tracking | 0 | — | PF-017, PF-030, PF-050 | PF-017, PF-027, PF-030, PF-041, PF-048 | soft: they share its body domain or read its weight, so they follow |
| PF-032 | Meal-level calorie and macro targets | 2 | PF-012, PF-026 | — | — | PF-026: extends goals files and screen of PF-026 with a per-slot section; PF-012: `food_meal_targets` uses the `meal_slot` column PF-012 introduces |
| PF-033 | Flexible weekly calorie budget | 2 | PF-026 | — | PF-002 | PF-026: lives in the goals screen and goals files PF-026 introduces; soft: sums `food_day_totals`, which already exists; PF-002 is only background |
| PF-034 | Exercise, steps and activity logging | 0 | — | PF-100, PF-101, PF-102, PF-103, PF-104, PF-107, PF-111, PF-116, PF-117, PF-118, PF-121, PF-122, PF-123, PF-124, PF-125, PF-126 | PF-017, PF-036 | soft: PF-017 reuses the combined view; PF-036 shares the activity concept and follows |
| PF-035 | Workout ideas and videos | 0 | — | PF-119 | — | no PF prerequisite |
| PF-036 | Health and fitness app and device sync | 0 | — | PF-126 | PF-034, PF-039 | soft: share the activity or device ideas; PF-036 imports into its own tables |
| PF-037 | Training schedule inputs and in-week overrides | 0 | — | PF-038, PF-061, PF-066, PF-123, PF-124 | PF-038 | soft: PF-038 consumes the schedule and follows |
| PF-038 | Carb-first fuel top-ups | 1 | PF-037 | — | — | PF-037: reads the training schedule PF-037 introduces |
| PF-039 | Watch, tablet and other device apps | 0 | — | — | PF-036 | soft: shares the native-shell decision only |
| PF-040 | Water tracking | 3 | PF-028 | — | — | PF-028: a water goal reuses the nutrient-target table PF-028 introduces (goal part only) |
| PF-041 | Body measurements | 0 | — | — | PF-025, PF-031, PF-048 | soft: share the new body domain (placement undecided), a possible merge, or are overlaps |
| PF-042 | Intermittent fasting | 0 | — | — | PF-012 | soft: shares the entry-time idea only |
| PF-043 | Menstrual cycle tracking | 0 | — | — | PF-045, PF-047, PF-048 | soft: share the new health domain folder (placement undecided) |
| PF-044 | Progress photos | 0 | — | — | PF-009, PF-031, PF-041 | soft: share bucket machinery, `src/platform/media/` or the body domain; PF-044 plans its own bucket and canvas resize |
| PF-045 | Digestion and bowel monitoring | 0 | — | — | PF-002, PF-043, PF-047, PF-048 | soft: share the new health domain; the optional link uses existing `food_entries` and PF-002's day |
| PF-046 | GLP-1 three-meal plan mode | 3 | PF-061 | — | PF-047, PF-057 | PF-061: is a variant of the training-aware meal plan; `food_plan_settings` is introduced by PF-061; soft: PF-057 only through PF-061 (transitive); PF-047 shares medication data (mutual) |
| PF-047 | GLP-1 medication logging | 0 | — | — | PF-043, PF-045, PF-046, PF-048 | soft: share the health domain; PF-046 shares medication data (mutual) |
| PF-048 | Mood, symptom and body metric tracking | 0 | — | — | PF-025, PF-041, PF-043, PF-045, PF-047 | soft: possible merge with body data or share the health domain |
| PF-049 | Data export | 0 | — | — | PF-031, PF-050, PF-051, PF-053 | soft: shares the transfer export screen and date range; measurement part is a later addition; same history series |
| PF-050 | Measurement report | 1 | PF-031 | — | PF-049, PF-051, PF-053 | PF-031: reads the weight and measurement tables that body-data entries introduce ("the data must exist first"); soft: same series, same print/download action, only a placement alternative if put in transfer |
| PF-051 | Progress charts and history graphs | 0 | — | — | PF-024, PF-026, PF-031, PF-034, PF-050 | soft: series come from existing food_day_totals and strength sets; body series, goal overlay, trends are optional extensions |
| PF-052 | Weekly summary and recall | 0 | — | — | PF-002, PF-022, PF-034, PF-051, PF-077 | soft: derived from existing food_day_totals and strength data via new own views; image sharing is an optional extension under Stories rules; food totals exist today |
| PF-053 | Downloadable progress reports | 0 | — | — | PF-031, PF-049, PF-050, PF-051 | soft: composed on the device from existing day views; weight, measurement and progress parts are separate later compositions; same export screen as PF-049 |
| PF-054 | Grocery list from diary or plan | 1 | PF-004 | PF-072, PF-073 | PF-057, PF-061, PF-067, PF-069, PF-072, PF-073 | PF-004: impl reads ingredient quantities of recipes (source_recipe_id) and "depends on recipes or a plan existing first"; soft: alternative list sources (plan, library recipes, per-portion values); delivery and sharing entries follow this one |
| PF-055 | Recipe links to any URL | 1 | PF-004 | — | PF-058, PF-067 | PF-004: adds food_recipes.source_url, a column on the Recipe entity that PF-004 introduces; soft: builder and recipe screens only display the field |
| PF-056 | Meal ideas fitting the calorie limit | 2 | PF-026, PF-067, PF-069 | PF-063, PF-071 | PF-004, PF-071 | PF-026: filters on the calorie target / remaining energy ("needs the calorie target"); PF-067: filter column is energy_per_portion, introduced by per-portion recipe values; PF-069: curated meal set is food_library_recipes; soft: recipes entity reached via PF-067 and PF-069; PF-071 adds filter arguments to food_meal_ideas and so follows this entry |
| PF-057 | User-built weekly meal plan with drafts | 1 | PF-004 | PF-061, PF-062, PF-064, PF-065, PF-066, PF-070, PF-075, PF-111, PF-124, PF-131 | PF-054, PF-061, PF-062, PF-064, PF-066, PF-067 | PF-004: plan items hold a recipe or food reference to food_recipes; soft: per-portion values only displayed; extensions PF-061/062/064/066 and PF-054 follow this plan |
| PF-058 | Recipe builder and dictation | 3 | PF-004, PF-015 | — | PF-009, PF-065, PF-067, PF-068 | PF-004: the builder is the recipe screen of the custom-foods entry; PF-015: dictation reuses the speech wrapper src/platform/speech introduced by voice logging; soft: per-portion values, shared recipe steps and photos are separate entries; instructions column only |
| PF-059 | Community recipe feed, social interactions and badges | 1 | PF-004 | — | PF-067, PF-069, PF-081, PF-084, PF-092 | PF-004: posts carry recipes, which need the recipe entity (F-042 recipe feature); soft: same user-content and social rules as forum and friends; recipe cards and reply notifications are optional |
| PF-060 | Pre-subscription plan preview | 4 | PF-026, PF-061, PF-070 | — | PF-086, PF-087, PF-096 | PF-026: preview content depends on macro targets; PF-061: preview content depends on a generated meal plan; PF-070: preview content depends on a generated meal plan; soft: trial, price and anonymous visitor are context; static sample slice avoids them |
| PF-061 | Training-aware weekly meal plan | 2 | PF-026, PF-037, PF-057, PF-069 | PF-046, PF-060, PF-062, PF-063, PF-070 | PF-004, PF-062, PF-063, PF-064, PF-067, PF-070 | PF-026: generator needs targets from the goals entry; PF-037: needs the training schedule; PF-057: plan tables are the user-built plan tables; PF-069: generator needs a recipe set; soft: recipes/per-portion values reached through PF-069; PF-062/063/064/070 extend this generator and need it, not vice versa |
| PF-062 | Selective meal-slot planning | 3 | PF-026, PF-057, PF-061 | — | — | PF-026: baseline targets come from the goals entry; PF-057: adds planned_slots to food_meal_plans and uses food_meal_plan_items; PF-061: an option on the training-aware plan ("needs that plan to exist first"); soft: none |
| PF-063 | Allergy and cooking-routine filtering | 3 | PF-004, PF-056, PF-061 | — | PF-069, PF-071 | PF-004: adds allergens and cook_minutes columns to food_recipes; PF-056: filter is part of food_meal_ideas introduced by the ideas entry; PF-061: filters live in the plan generator and food_plan_settings it introduces; soft: recipe library tags optional; cook_minutes column shared with PF-071 (mutual) |
| PF-064 | Plan review and meal swapping | 2 | PF-057 | — | PF-004, PF-061, PF-065, PF-069 | PF-057: adds locked column to food_meal_plan_items and edits plan items; soft: plan may also be PF-061; recipe sets PF-004/069 and PF-065 locking are optional relations |
| PF-065 | Batch-prep plan (Prep Session) | 2 | PF-004, PF-057 | PF-068 | PF-054, PF-058, PF-061, PF-067, PF-068 | PF-004: adds food_recipe_steps referencing recipes and reads their batch weight; PF-057: derived view over a plan (food_prep_session(plan id)); soft: PF-061 is an alternative plan, PF-067/PF-058/PF-054 share data or merge quantities, PF-068 reuses the steps table and so follows this entry |
| PF-066 | Daily meal and training checklist | 2 | PF-037, PF-057 | — | PF-034, PF-061, PF-064 | PF-037: needs planned workouts, the training schedule; PF-057: checklist is useless without planned meals (the plan); soft: PF-061 alternative meal plan, PF-034 performed workouts, PF-064 swapping only related |
| PF-067 | Recipes with calories and macros per portion | 1 | PF-004 | PF-056 | PF-058, PF-065, PF-068, PF-069 | PF-004: adds portions column and per-portion view on the recipe entity of the custom-foods entry; soft: builder, library and steps entries relate only by display |
| PF-068 | Kitchen Mode (step-by-step cooking view) | 3 | PF-004, PF-065 | — | PF-058, PF-067, PF-069 | PF-004: reads the recipe and its steps; PF-065: reads the food_recipe_steps table introduced by the batch-prep entry; soft: per-portion values, instructions column and library recipes are optional |
| PF-069 | In-app recipe library | 1 | PF-004 | PF-056, PF-061, PF-070, PF-071 | PF-056, PF-063, PF-065, PF-067, PF-068, PF-071 | PF-004: food_library_recipes mirrors food_recipes and Copy to my recipes writes into it; soft: per-portion values, steps, filters and ideas relate by shared data; PF-056/071/063 read the library and follow it |
| PF-070 | Goal-based custom meal plans | 3 | PF-026, PF-057, PF-061, PF-069 | PF-060, PF-075, PF-111, PF-124, PF-131 | PF-004, PF-075 | PF-026: generator needs targets and the goals table; PF-057: uses the plan tables of the user-built plan; PF-061: lives in the plan generator of the training-aware plan; PF-069: needs a recipe source (library recipes); soft: PF-075 is a merge candidate and builds on this entry; PF-004 reached via PF-069 |
| PF-071 | Budget and time-friendly meal options | 3 | PF-004, PF-056, PF-069 | — | PF-061, PF-063 | PF-004: adds the same columns to food_recipes; PF-056: adds filter arguments to food_meal_ideas; PF-069: adds cook_minutes and cost_level to food_library_recipes; soft: PF-061/PF-063 share cook_minutes column (PF-063 mutual) |
| PF-072 | Grocery app syncing and delivery | 2 | PF-054 | — | PF-073 | PF-054: sends the grocery list built by the list entry; soft: sharing of the same list is a parallel entry |
| PF-073 | Recipe and grocery list sharing | 2 | PF-004, PF-054 | — | PF-067, PF-069, PF-078, PF-084 | PF-004: shares recipes; PF-054: shares lists (object type list in food_shares); soft: PF-067/069 recipes are variants; PF-078 and PF-084 use the same person-to-person concept (mutual) |
| PF-074 | Meal Prep Mode and Diet Preference | 0 | — | — | PF-057, PF-061, PF-065, PF-070 | soft: capability undescribed: batch prep or diet type for plans are alternatives, all conditional |
| PF-075 | Weight-loss diet plans | 4 | PF-057, PF-070 | — | PF-026, PF-031, PF-061 | PF-057: food_apply_template creates a draft plan in the plan tables; PF-070: plan template generated by the goal-based plan generator; soft: PF-061 generator reached via PF-070; goal and weight are only data inputs |
| PF-076 | Nutritionist or specialist collaboration | 0 | — | PF-105, PF-106, PF-107, PF-111, PF-115, PF-127, PF-128, PF-129, PF-130, PF-131, PF-134, PF-139 | PF-057, PF-078, PF-079, PF-080, PF-092 | soft: existing trainer mechanism is the base; PF-079 export, PF-092 notices, PF-078/080 relationship kinds and PF-057 plans are related or later; coaching plans are non-PF |
| PF-077 | Share a day or meal as an image | 0 | — | — | PF-002, PF-009, PF-052 | soft: day values come from existing getFoodDay; PF-052 summary image and PF-009 photos only share the Stories rules |
| PF-078 | Friends' diary sharing | 0 | — | — | PF-004, PF-073, PF-084 | soft: friend relationship kind is an alternative design to PF-084; PF-073 same sharing concept; PF-004 only for sharing a food library (sub-part) |
| PF-079 | Specialist plan export | 0 | — | PF-111, PF-131 | PF-049, PF-053, PF-057, PF-076 | soft: plan entity is the non-PF coaching_plans it introduces; PF-076, PF-057, PF-049, PF-053 supply a specialist, a client plan or a print pattern only |
| PF-080 | Care Circle (child feeding and caregiver coordination) | 0 | — | — | PF-076, PF-078, PF-084, PF-092 | soft: all other relationship kinds are alternatives that change the same authorization model; PF-092 reminders optional |
| PF-081 | Community forum | 0 | — | — | PF-059, PF-084, PF-092 | soft: same moderation rules as PF-059, merge candidate with PF-084, reply notifications optional |
| PF-082 | AI nutrition coach and guidance | 0 | — | — | PF-007, PF-009, PF-024, PF-052, PF-056, PF-083, PF-092 | soft: reads person week through RLS from existing data; PF-052/024/056/007/009/083/092 supply optional inputs, content or delivery |
| PF-083 | Nutrition coach content | 0 | — | PF-140, PF-141 | PF-069, PF-082, PF-087, PF-090 | soft: cheapest slice needs no commerce; recipe content, entitlement gating and the AI coach are conditional or optional |
| PF-084 | Friends and support groups | 0 | — | — | PF-059, PF-073, PF-078, PF-081 | soft: merge candidate with PF-078 and PF-081; same community rules as PF-059; sharing concept of PF-073 |
| PF-085 | Ad-free experience | 0 | — | — | PF-086, PF-087, PF-090 | soft: ads do not exist; paid-tier entries are context only if a tier were ever chosen |
| PF-086 | Pricing and plans (non-feature rows) | 0 | — | PF-087, PF-090 | PF-060, PF-087, PF-090, PF-091 | soft: it prices the subscription entries PF-087/090/091 (they need it, not the reverse); PF-060 shows the offer |
| PF-087 | Pro trial, subscriptions and onboarding walkthrough | 1 | PF-086, PF-092 | PF-090, PF-091, PF-137, PF-138, PF-139, PF-140, PF-141, PF-142, PF-143 | PF-090, PF-091, PF-096 | PF-086: commerce_entitlements.plan_code refers to the plans entry; PF-092: the two-week notification re-prompt depends on the reminder entry; soft: PF-090/PF-091 build on this entitlement table; PF-096 first-run state is not needed for the walkthrough flag on identity_profiles |
| PF-088 | Privacy controls, account deletion and membership screen | 3 | PF-090 | PF-132 | PF-049, PF-087, PF-096 | PF-090: membership screen reads commerce_get_my_entitlement() introduced by the PRO entry; soft: PF-049 export right, PF-087/PF-091 commerce context, PF-096 anonymous-account purge is its own job (mutual) |
| PF-089 | Priority customer support | 0 | — | — | PF-087, PF-090 | soft: mailto support line needs no tier; priority by tier is conditional on PF-090/PF-087 |
| PF-090 | PRO subscription unlocking extras and removing ads | 2 | PF-086, PF-087 | PF-088, PF-091 | PF-085, PF-091 | PF-086: commerce_feature_gates.required_plan refers to plans; PF-087: needs the commerce_entitlements record and checkout of the subscription entry; soft: PF-091 builds on this; PF-085 nothing to remove |
| PF-091 | Cross-platform Premium entitlement | 3 | PF-087, PF-090 | — | PF-036, PF-094 | PF-087: same commerce_entitlements table; PF-090: checked by private.has_entitlement introduced by the PRO entry; soft: native shell (PF-036) and web access (PF-094) are context |
| PF-092 | Reminders | 0 | — | PF-087, PF-128, PF-129 | PF-040, PF-066, PF-087, PF-094 | soft: water log (PF-040), re-prompt (PF-087), planned-meal prompts (PF-066) and service worker (PF-094) are optional or later; F-056 exists today |
| PF-093 | Home-screen widget | 0 | — | — | PF-002, PF-094 | soft: installed web app and journal-today data exist already (PF-094, PF-002); shares service worker with PF-094 |
| PF-094 | Web app access | 0 | — | — | PF-091, PF-093 | soft: access already built; PF-093 shares the service worker, PF-091 entitlement spans devices |
| PF-095 | Personalisation (colours, customisable meals) | 0 | — | — | PF-005, PF-028, PF-092 | soft: per-day goals are a separate item; saved meals share the meal-group row; identity preference record is only a nearest home |
| PF-096 | Instant start without signup | 0 | — | — | PF-060, PF-088 | soft: purge of abandoned accounts is its own job (PF-088); visitor preview (PF-060) optional |
| PF-097 | Report a missing or wrong catalog product from a failed scan | 2 | PF-001, PF-002, PF-003 | — | — | PF-003: F-027 and F-035 depend on F-015 (register lines 37, 45), the scan it handles; PF-001: reuses food_search_catalog introduced there; PF-002: applies the picked product to the current food entry |
| PF-098 | Breastfeeding calorie setting | 2 | PF-026 | — | PF-002, PF-063 | PF-026: extends the goals setting and its command food_set_goal; soft: PF-063 only the same owner-only handling; PF-002 day already exists |
| PF-099 | Pilot measurement event log | 0 | — | — | PF-002, PF-034, PF-100, PF-105 | soft: those journal commands write events in SQL (ADR-016) that already exists; they feed the log, the arrow points to this entry, not from it |
| PF-100 | Workout draft recovery | 1 | PF-034 | PF-125 | PF-109, PF-125 | PF-034: F-019 depends on F-018 (register line 29), the workout sets the draft holds; soft: PF-109 shares operation id (mutual); PF-125 is a later extension of this draft |
| PF-101 | Sheets CSV import | 1 | PF-034 | PF-120 | PF-049, PF-104, PF-120 | PF-034: F-023 depends on F-018 (register line 33), the sessions and exercises it writes; soft: PF-049 is the reverse file path; PF-120 follows this import; PF-104 helper is related but separate |
| PF-102 | Completed workout calendar | 1 | PF-034 | — | — | PF-034: F-045 depends on F-018 (register line 55), the sessions on the grid |
| PF-103 | Set-triggered rest timer | 1 | PF-034 | — | PF-092 | PF-034: F-048 depends on F-018 (register line 58), the set completion that starts the timer; soft: PF-092 only for an optional end-of-rest notification |
| PF-104 | Plate breakdown for a target load | 1 | PF-034 | — | PF-101, PF-119 | PF-034: F-051 depends on F-008 (register line 61), the load and set entities; soft: PF-101 related but separate function; PF-119 shares the equipment table (mutual) |
| PF-105 | Pending coaching invitations | 1 | PF-076, PF-108 | — | PF-127 | PF-076: F-067 depends on F-020 (register line 77), the invitation it lists; PF-108: Dependencies bullet of PF-108 names it as resting on the server read rule; soft: PF-127 closed connection needs a new invitation, which already exists in SQL (mutual) |
| PF-106 | Pinned trainer preparation note | 1 | PF-076, PF-108 | — | PF-107 | PF-076: F-068 depends on F-020 (register line 78), the trainer side of a pair; PF-108: client must never read the note, decided by the server read rule (PF-108 lists it); soft: shares the coaching slot of the session screen (mutual) |
| PF-107 | Client comments on workout sessions | 1 | PF-034, PF-076, PF-108 | — | PF-106 | PF-034: F-069 depends on F-018 (register line 79), the completed workout commented; PF-076: F-069 depends on F-021 (line 79), the workout grant mapped by PF-076; PF-108: read rule (PF-108 lists it as resting on it); soft: shares the coaching slot (mutual) |
| PF-108 | Server-side authorization on every protected request | 0 | — | PF-105, PF-106, PF-107, PF-115, PF-126, PF-127, PF-134 | PF-076, PF-097, PF-105, PF-106, PF-107, PF-115, PF-126, PF-127, PF-134 | soft: PF-076 and PF-097 are only examples named in its text; PF-105,106,107,115,126,127,134 rest on this entry so the arrow points to PF-108 |
| PF-109 | Journal persistence and save confirmation | 0 | — | PF-125 | PF-002, PF-034, PF-099, PF-100 | soft: PF-100 shares operation id (mutual); PF-099 writes events in the same transaction (ADR-016, exists); PF-002 and PF-034 are users of the runner, arrow reversed |
| PF-110 | OCR of the nutrition table | 1 | PF-002 | — | PF-003, PF-097 | PF-002: F-016 depends on F-014 (register line 26), the manual label form PF-002 maps; soft: PF-003 camera handling shared; PF-097 failed-scan fallback is a possible entry point [VERIFY] |
| PF-111 | Planned vs performed | 4 | PF-034, PF-057, PF-070, PF-076, PF-079 | — | — | PF-057: F-024 depends on F-011 (line 34), trainer-authored plans; PF-070: F-024 depends on F-011 (line 34), same register feature; PF-076: F-024 depends on F-022 (line 34), trainer read mapped by PF-076; PF-079: reads coaching_plans and coaching_plan_assignments that PF-079 describes; PF-034: compares against the performed session (F-018 mapped by PF-034) |
| PF-112 | Manual code for a personal food | 1 | PF-004 | — | PF-001, PF-003 | PF-004: F-028 depends on F-012 (line 38), the personal food screen and food_personal_foods table; soft: PF-003 scan path looks in own foods first (existing flow); PF-001 catalog fallback only |
| PF-113 | Save a measured household serving for one food | 1 | PF-004 | — | PF-002 | PF-004: F-030 depends on F-012 (line 40), the personal food screen; soft: PF-002 energy per 100 g in day totals, existing |
| PF-114 | Scheduled food suggestions | 1 | PF-002 | — | PF-004, PF-014 | PF-002: F-031 depends on F-017 (line 41), the day view PF-002 maps; soft: PF-014 is an alternative entry path; PF-004 routine templates only resemble personal foods |
| PF-115 | Mark a food journal day as reviewed | 1 | PF-002, PF-076, PF-108 | — | — | PF-002: F-039 depends on F-017 (line 49), the food day it marks; PF-076: the coach reads the mark under nutrition sharing (F-021, F-090) introduced by PF-076; PF-108: read rule (PF-108 lists it as resting on it) |
| PF-116 | Superset grouping | 1 | PF-034 | — | PF-100, PF-117, PF-118 | PF-034: F-046 depends on F-018 (line 56), sets and sessions; soft: same set row (mutual with PF-117, PF-118); the draft gains a field, PF-100 only recovers it |
| PF-117 | Mark a set as warm-up | 1 | PF-034 | — | PF-100, PF-116, PF-118, PF-123 | PF-034: F-049 depends on F-018 (line 59), the sets; soft: same set row; PF-123 previous-set reference affected (mutual); draft stores the flag |
| PF-118 | Record perceived effort on a set | 1 | PF-034 | — | PF-076, PF-116, PF-117 | PF-034: F-050 depends on F-018 (line 60), the sets; soft: same set row; PF-076 trainer view uses the existing authorization |
| PF-119 | Equipment profiles by training location | 1 | PF-035 | — | PF-034, PF-104 | PF-035: F-052 depends on F-007 (line 62), the exercise library; soft: PF-104 shares the equipment table (mutual); PF-034 exercise picker already exists |
| PF-120 | Undo a workout import batch | 2 | PF-101 | — | PF-034 | PF-101: F-053 depends on F-023 (line 63), the import batch it undoes; soft: sessions it soft-deletes already exist |
| PF-121 | Reassign exercise history | 1 | PF-034 | — | PF-035, PF-076 | PF-034: F-054 depends on F-018 (line 64), the sets and sessions; soft: exercise library and trainer notes are existing entities, only touched |
| PF-122 | Estimated one-rep max | 1 | PF-034 | — | — | PF-034: F-055 depends on F-018 (line 65), the stored sets |
| PF-123 | Previous set reference by routine | 1 | PF-034, PF-037 | — | PF-117, PF-124 | PF-037: F-057 depends on F-010 (line 67), the routine entity; PF-034: F-057 depends on F-018 (line 67), the sets; soft: PF-124 shares the routine entity (mutual); PF-117 warm-ups may count as previous (mutual) |
| PF-124 | Keep workout changes separate from the routine | 4 | PF-034, PF-037, PF-057, PF-070 | — | PF-123 | PF-037: F-058 depends on F-010 (line 68), the routine entity; PF-057: refusal for routines authored by a trainer needs trainer-authored plans (F-011); PF-070: same F-011 trainer-authored plans; PF-034: compares the performed session (F-018); soft: PF-123 shares the routine entity (mutual) |
| PF-125 | Finish a workout without connectivity | 2 | PF-034, PF-100, PF-109 | — | — | PF-100: extends the device draft store; PF-109: builds on pending commands and operation ids; PF-034: F-059 depends on F-018 (line 69), the finish command |
| PF-126 | Per-activity detail visibility | 1 | PF-034, PF-036, PF-108 | — | — | PF-036: adds detail_level to transfer_imported_activities, PF-036 table; F-063 depends on F-061; PF-034: F-061 also mapped by PF-034, F-063 depends on F-061 (line 73); PF-108: field-level filtering decided server side (PF-108 lists it) |
| PF-127 | End a coaching connection and keep the client journal | 1 | PF-076, PF-108 | — | PF-105 | PF-076: F-065 depends on F-020 (line 75), the relationship; PF-108: can_read must treat the ended state as deny (PF-108 lists it); soft: a new connection needs an invitation that already exists in SQL (mutual) |
| PF-128 | Scheduled coaching message | 1 | PF-076, PF-092 | — | PF-129 | PF-092: F-071 depends on F-009 (line 81), notification delivery; PF-076: F-071 depends on F-020 (line 81); soft: shares scheduler and email path (mutual) |
| PF-129 | Daily coaching activity digest | 1 | PF-076, PF-092 | — | PF-108, PF-128 | PF-092: F-072 depends on F-009 (line 82); PF-076: F-072 depends on F-022 (line 82), mapped by PF-076; soft: PF-128 shares scheduler (mutual); PF-108 read rule existing |
| PF-130 | Schedule a recurring client questionnaire | 1 | PF-076 | — | PF-108, PF-115 | PF-076: F-073 depends on F-020 (line 83), the pair; soft: PF-108 read rule existing; PF-115 another client-completed status, same pattern only |
| PF-131 | Weekly workout adherence tags | 4 | PF-057, PF-070, PF-076, PF-079 | — | — | PF-057: F-075 depends on F-011 (line 85); PF-070: F-075 depends on F-011 (line 85); PF-079: depends on the plan entities PF-079 names; PF-076: adds tags to the trainer client list (F-090) mapped by PF-076 |
| PF-132 | Public trainer profile and offers | 4 | PF-088 | PF-133, PF-134, PF-137, PF-138, PF-139, PF-140, PF-141, PF-142, PF-143 | PF-134, PF-135 | PF-088: F-076 depends on F-001 (line 86), accounts; soft: later discovery rows use the profile, arrow reversed |
| PF-133 | Search trainers by format and location | 5 | PF-132 | — | — | PF-132: F-077 depends on F-076 (line 87), the profiles it searches |
| PF-134 | Inquiries with accept or decline | 5 | PF-076, PF-108, PF-132 | PF-135 | PF-105 | PF-132: F-078 depends on F-076 (line 88); PF-076: creates the invitation of F-020 when accepted; PF-108: read rule (PF-108 lists it as resting on it); soft: PF-105 invitation list only |
| PF-135 | Availability, slot booking and rescheduling | 6 | PF-134 | PF-136, PF-137, PF-138, PF-142 | PF-132, PF-136 | PF-134: F-079 depends on F-078 (line 89); soft: PF-132 is upstream only through PF-134; PF-136 extends this entry, arrow reversed |
| PF-136 | Lead time and booking horizon for self-booking | 7 | PF-135 | — | PF-132, PF-134 | PF-135: adds two columns to its availability table; F-080 depends on F-079 (line 90); soft: upstream only through PF-135 |
| PF-137 | Live online session offer | 7 | PF-087, PF-132, PF-135 | PF-142, PF-143 | PF-090, PF-091 | PF-135: F-083 depends on F-079 (line 93); PF-132: F-083 depends on F-076 (line 93); PF-087: link released after confirmed payment F-081 mapped by PF-087; soft: also map F-081, entitlement variants |
| PF-138 | In-person training offer | 7 | PF-087, PF-132, PF-135 | PF-142, PF-143 | PF-090, PF-091 | PF-135: F-084 depends on F-079 (line 94); PF-132: F-084 depends on F-076 (line 94); PF-087: payment F-081 mapped by PF-087; soft: also map F-081, entitlement variants |
| PF-139 | Asynchronous coaching offer | 5 | PF-076, PF-087, PF-132 | PF-143 | PF-128 | PF-132: F-085 depends on F-076 (line 95); PF-076: creates the coaching invitation via consent (F-020); PF-087: payment F-081 mapped by PF-087; soft: in-app channel has no entity; message entry is only the closest |
| PF-140 | Course with lessons | 5 | PF-083, PF-087, PF-132 | PF-142 | PF-141 | PF-132: F-086 depends on F-076 (line 96); PF-083: F-086 depends on F-082 (line 96), content library mapped by PF-083; PF-087: F-082 depends on F-081 (line 92), payments mapped by PF-087; soft: shares the private-storage read (mutual) |
| PF-141 | Standalone video purchase | 5 | PF-083, PF-087, PF-132 | PF-142 | PF-140 | PF-083: F-087 depends on F-082 (line 97); PF-087: payment confirmation calls the grant; PF-132: F-087 depends on F-076 (line 97); soft: shares the storage read (mutual) |
| PF-142 | Bundle (service + video package) | 8 | PF-087, PF-132, PF-135, PF-137, PF-138, PF-140, PF-141 | — | — | PF-135: F-088 depends on F-079 (line 98); PF-140: F-088 depends on F-082 (line 98), course content; PF-141: F-088 depends on F-082 (line 98), video content; PF-137: the bundle references the service offer; PF-138: the bundle references the service offer; PF-087: payment F-081; PF-132: profile and offers |
| PF-143 | Direct checkout links for a specific offer | 8 | PF-087, PF-132, PF-137, PF-138, PF-139 | — | — | PF-132: F-089 depends on F-076 (line 99); PF-137: the offer a link points to; PF-138: the offer a link points to; PF-139: the offer a link points to; PF-087: F-081 payment mapped by PF-087 |

### Most needed entries

| Entry | Name | Needed by (count) |
| --- | --- | --- |
| PF-034 | Exercise, steps and activity logging | 16 |
| PF-004 | Custom foods and recipes creation | 15 |
| PF-076 | Nutritionist or specialist collaboration | 12 |
| PF-001 | Food database and food search | 11 |
| PF-057 | User-built weekly meal plan with drafts | 10 |
| PF-026 | Personalised calorie and macro goals | 9 |
| PF-087 | Pro trial, subscriptions and onboarding walkthrough | 9 |
| PF-132 | Public trainer profile and offers | 9 |
| PF-002 | Food diary with calorie and macro totals | 8 |
| PF-108 | Server-side authorization on every protected request | 7 |
| PF-037 | Training schedule inputs and in-week overrides | 5 |
| PF-061 | Training-aware weekly meal plan | 5 |

### Script

```python
import re,collections,sys
sys.setrecursionlimit(10000)
R='/home/user/RitM/'
t=open(R+'docs/research/ritm-feature-proposals.md').read()
names={m.group(1):m.group(2).strip() for m in re.finditer(r'^\| (PF-\d+) \| (.+?) \|',t,re.M)}
# table row names: PF row second col is "CAT-n name" or "new..."; use Entries headings instead
names={m.group(1):m.group(2).strip() for m in re.finditer(r'^#### (PF-\d+) (.+)$',t,re.M)}
hard={};soft={};why={}
for k in (1,2,3):
    for l in open(R+f'docs/research/work/parts/depclass-{k}.md').read().split('\n'):
        m=re.match(r'\| (PF-\d+) \| (.*?) \| (.*?) \| (.*) \|\s*$',l)
        if m:
            h=re.findall(r'PF-\d+',m.group(2)); s=re.findall(r'PF-\d+',m.group(3))
            hard[m.group(1)]=sorted(set(h)); soft[m.group(1)]=sorted(set(s)); why[m.group(1)]=m.group(4).strip()
ids=sorted(names)
missing=[i for i in ids if i not in hard]
bad=[(p,q) for p in hard for q in hard[p]+soft[p] if q not in names]
idx={};low={};st=[];on=set();sccs=[];c=[0]
def sc(v):
    idx[v]=low[v]=c[0];c[0]+=1;st.append(v);on.add(v)
    for w in hard[v]:
        if w not in idx: sc(w);low[v]=min(low[v],low[w])
        elif w in on: low[v]=min(low[v],idx[w])
    if low[v]==idx[v]:
        comp=[]
        while True:
            w=st.pop();on.discard(w);comp.append(w)
            if w==v:break
        sccs.append(sorted(comp))
for v in ids:
    if v not in idx: sc(v)
comp_of={v:i for i,cm in enumerate(sccs) for v in cm}
memo={}
def layer(i):
    if i in memo:return memo[i]
    memo[i]=0;best=-1
    for v in sccs[i]:
        for w in hard[v]:
            j=comp_of[w]
            if j!=i: best=max(best,layer(j))
    memo[i]=best+1;return memo[i]
lay={v:layer(comp_of[v]) for v in ids}
cycles=[cm for cm in sccs if len(cm)>1]
rev=collections.defaultdict(list)
for p in ids:
    for q in hard[p]: rev[q].append(p)
E=sum(len(v) for v in hard.values()); S=sum(len(v) for v in soft.values())
out=[];w=out.append
w('## Dependency graph (S24)');w('')
w('The `Dependencies` bullets of the entries mix hard prerequisites with soft relations. A graph over every mention is one cycle of 80 entries')
w('(first pass, discarded). Three workers therefore classified each PF reference under one rule and the graph below uses the hard edges only.')
w('Hard: the entry needs, builds on or extends the other, uses a table, function, screen or type that the other introduces, or the other is the')
w('register prerequisite of the same register feature. Soft: shares an existing screen or entity, possible merge or overlap, later extension (the')
w('arrow then points the other way), alternative or background. Mutual pairs with no clear direction are soft both ways. Prerequisites that are not')
w('PF entries (register features, work packages, owner items) stay in the entries. The classification tables with a reason per edge are in the work')
w('files `docs/research/work/parts/depclass-1.md` to `depclass-3.md`, whose rows are repeated in the edge table below.');w('')
w(f'Nodes: {len(ids)}. Hard edges: {E}. Soft relations: {S}. Entries with no hard PF prerequisite: {sum(1 for v in ids if not hard[v])}. Entries that no entry needs: {sum(1 for v in ids if not rev[v])}. Missing rows: {len(missing)}. Dangling ids: {len(bad)}.')
w(f'Cycles in the hard graph (groups of 2 or more): {len(cycles)}.');w('')
if cycles:
    w('### Cycles');w('');w('| Group | Members |');w('| --- | --- |')
    for i,cm in enumerate(cycles,1): w(f'| Cycle {i} | '+', '.join(cm)+' |')
    w('')
w('### Layers');w('')
w('Layer 0 needs no other PF entry; layer n needs an entry of layer n-1 at the deepest. Milestones (S27) take whole layers or parts of layers in order.');w('')
w('| Layer | Count | Entries |');w('| --- | --- | --- |')
mx=max(lay.values())
for L in range(mx+1):
    m=[v for v in ids if lay[v]==L]; w(f'| {L} | {len(m)} | '+', '.join(m)+' |')
w('')
w('### Edge table');w('')
w('| Entry | Name | Layer | Hard needs | Needed by (hard) | Soft relations | Reasons |');w('| --- | --- | --- | --- | --- | --- | --- |')
for v in ids:
    w(f'| {v} | {names[v]} | {lay[v]} | '+(', '.join(hard[v]) or '—')+' | '+(', '.join(sorted(rev[v])) or '—')+' | '+(', '.join(soft[v]) or '—')+' | '+why[v].replace('|','/')+' |')
w('')
w('### Most needed entries');w('')
w('| Entry | Name | Needed by (count) |');w('| --- | --- | --- |')
for v in sorted(ids,key=lambda v:-len(rev[v]))[:12]: w(f'| {v} | {names[v]} | {len(rev[v])} |')
w('')
w('### Script');w('');w('```python');w(open('/tmp/claude-0/s/748617228305/scratchpad/s24_graph2.py').read().rstrip());w('```')
doc=['# Ritm implementation plan','',
'Output of steps S24 to S30 of `goals/ritm-feature-plan.md`. Proposals only: nothing here changes Ritm\'s approved scope. Ids PF, PA, PM and PT',
'are provisional and unchecked by CI; uniqueness is verified by script in step S30. The feature entries are in',
'`docs/research/ritm-feature-proposals.md`.','']
open(R+'docs/research/ritm-implementation-plan.md','w').write('\n'.join(doc+out)+'\n')
print(len(ids),E,S,'missing',missing,'bad',bad[:3],'cycles',[len(c) for c in cycles],'layers',mx+1,[sum(1 for v in ids if lay[v]==L) for L in range(mx+1)])
```
