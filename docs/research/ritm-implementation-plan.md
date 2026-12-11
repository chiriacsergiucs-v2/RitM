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

## Target architecture and early decisions (S25)

Step S25 of `goals/ritm-feature-plan.md`. Proposals only: nothing here changes the approved scope, and no option below
is decided. The owner or an ADR decides; each decision lists the options only. Counts and id lists in this section
come from the script at its end, which reads the 143 entries of `docs/research/ritm-feature-proposals.md` and the
layers of the S24 graph above. A regular expression over the Possible implementation, Needs ADR and Conflicts bullets
gives the first list for each area or decision; the script then applies the corrections written in it (drop or add an
entry after reading the matched text). Where the entries do not say, the text is tagged [VERIFY].

### 1. Architecture today and what the entries need beyond it

Today Ritm is a static PWA with one managed backend (ADR-001, ADR-002, ADR-005): six domain folders under
`src/domains`, four technical folders under `src/platform`, and 22 forward-only migrations whose tables are owned by
their name prefix. Everything the client sends goes through `src/platform/backend`, the single network door (EN-5,
`docs/flow-04/domains.md:243`). The backend holds no server function, no storage bucket and no scheduled job today,
and the consent categories are the two constants workouts and nutrition. The 143 entries need more than that in the
areas of the second table; most of the gap is in platform services, server-side runtime, shared reference data and new
data and relationship kinds, not in the existing domain folders.

| Part | Today | Evidence (read in this session) |
| --- | --- | --- |
| Domain folders | coaching, consent, food, identity, strength, transfer; no measurement, discovery or commerce folder | `ls src/domains`; `docs/flow-04/domains.md:229-230` |
| Platform folders | backend, commands, device-store, i18n, plus `config.ts` and `logger.ts`; no camera, media or speech folder | `ls src/platform` |
| App shell and PWA | `src/app` with `pwa/sw.js`, `pwa/update.ts`, `pwa/UpdatePrompt.tsx`; the service worker caches the app shell only | `ls src/app/pwa`; PF-094 text |
| Database | 22 migrations from `20261209000100_identity_foundation.sql` to `20261212000300_strength_finish_serialize.sql`; 22 create-table statements by prefix: coaching 3, consent 4, food 1, identity 1, measurement 4, platform 1, strength 6, transfer 2 | `ls supabase/migrations`; `grep` over the migrations |
| Server code and files | no `supabase/functions` folder; no migration creates a storage bucket or enables an extension; `supabase/config.toml` has a `[storage]` section header at line 48 (local stack setting) | `ls supabase`; `grep` over `supabase/migrations`; `supabase/config.toml:48` |
| Consent categories | `CATEGORIES = ['workouts', 'nutrition']`; the relationship has one kind (the trainer pair) | `src/domains/consent/model/types.ts:10`; `docs/flow-04/data-model.md:192` |
| Domain edges | inward only; V1 TypeScript edges are narrower than the domain edges; checks EN-1 to EN-8 | `docs/flow-04/domains.md:41-42,77-90,232-249` |
| Origins | one backend origin; no analytics, CDN, remote fonts or error reporter | `docs/flow-04/domains.md:161`; ADR-016 |
| Files rule | any private file is served through a permission-checked request, never a long-lived bearer link; no V1-eligible feature needs files | `docs/flow-04/adr/ADR-009-authorization-model.md:46-47` |
| Device store | IndexedDB `ritm` v1, `workoutDrafts`; only the workout draft is device-durable | `docs/flow-04/data-model.md:1811`; ADR-010 revision line 97 |

Capability areas the entries need beyond today. An area is listed only when the Possible implementation, Needs ADR or
Conflicts text of at least one entry shows it. "Existing home" names the folder the entries propose or that exists;
"new" means no such folder, table or service exists today.

| Capability area | What is needed | PF entries (count) | Existing home or new | Boundary rule touched |
| --- | --- | --- | --- | --- |
| Shared reference data and bulk import | a read-only table every signed-in user may read (food catalogue, recipe library, workout ideas), filled by a server-side import | PF-001, PF-003, PF-006, PF-007, PF-008, PF-010, PF-011, PF-013, PF-016, PF-018, PF-020, PF-035, PF-056, PF-061, PF-069, PF-070, PF-071, PF-097, PF-119 (19) | food (existing folder; CatalogProduct is a later food entity, `domains.md:49`); tables, import job and `supabase/functions` new | EN-8 (RLS on every table, no client write grant); ADR-009 line 57 ties journal tables to `client_id`, a reference table has none; ADR-006 line 31 (Edge Functions only where SQL cannot) |
| Camera, barcode and label scanning | camera access, a barcode decoder, a text-recognition step | PF-003, PF-097, PF-110 (3) | `src/platform/camera/` new (PF-003 notes it is not in the `domains.md` tree); screens in food | ADR-002 line 45 (`getUserMedia` with a bundled decoder); EN-5 and ADR-016 if a decoder file comes from an outside origin |
| Photos, media and private file storage | private image or video storage with signed reads, device-side resize | PF-007, PF-009, PF-035, PF-044, PF-082, PF-097, PF-140, PF-141 (8) | `src/platform/media/` and a storage bucket with policies, both new | ADR-009 lines 46-47 (Files); `private.can_read` on storage policies; EN-5; backup scope (ADR-020) |
| Server-side functions, secrets and import jobs | a place for code that SQL cannot do: provider calls, webhooks, imports, deletion of the auth user, mail sending | PF-001, PF-007, PF-069, PF-072, PF-082, PF-087, PF-088, PF-090, PF-092 (9) | `supabase/functions/` new (none today) | ADR-006 line 31; ADR-015 line 30 (no deployment for a disabled feature); QG-12 (no secret in client, repository or logs) |
| Outside providers and origins | any call to a host other than the backend: recognition, language model, checkout, grocery, calendar, video host, speech, CAPTCHA | PF-001, PF-003, PF-007, PF-013, PF-015, PF-029, PF-036, PF-049, PF-055, PF-058, PF-072, PF-076, PF-081, PF-082, PF-085, PF-086, PF-087, PF-089, PF-090, PF-091, PF-092, PF-096, PF-103, PF-110, PF-135, PF-137, PF-138, PF-139, PF-140, PF-141, PF-142, PF-143 (32) (base case 16, named variant 9, the rest by hard need of PF-087) | no home; every call would sit behind `src/platform/backend` or a server function | EN-5; QG-08; ADR-016; `domains.md:161` |
| AI, recognition and speech | photo or text recognition, a language-model coach, on-device speech input | PF-007, PF-015, PF-058, PF-082 (4) | `src/platform/speech/` new; a coaching `ai` slice (PF-082); recognition provider unnamed [VERIFY] | QG-08; QG-12; QG-05 (spoken or sent content stays out of logs); PF-007 and PF-082 move personal data out of the database |
| Notifications and scheduling | reminders, scheduled messages, digests, an end-of-rest alert | PF-047, PF-080, PF-087, PF-092, PF-103, PF-128, PF-129 (7) | identity (NotificationPreference is a listed entity, `domains.md:46`); table, scheduler and delivery new | ADR-002 lines 48-49 (email first; no feature may depend on push); ADR-008; QG-05 |
| Native shell and device integrations | automatic Apple Health or Health Connect sync, a watch companion | PF-036, PF-039, PF-091, PF-126 (4) | transfer for file import (existing); native shell new | ADR-002 option C (line 38) and line 50; device store (ADR-010); the entries say it changes the platform decision |
| Body, health and wellbeing data | weight, measurements, cycle, digestion, medication, mood, body profile | PF-017, PF-025, PF-027, PF-030, PF-031, PF-041, PF-043, PF-044, PF-045, PF-047, PF-048, PF-050 (12) | new domain folder (placement undecided in the entries); `measurement` is reserved for pilot events (PF-025, PF-050) | ADR-009 (two categories only); ADR-021 (Proposed); EN-8; `domains.md:47` |
| Payments, entitlements and offers | checkout, subscription and trial state, entitlement checks, offers, courses, bundles | PF-060, PF-083, PF-085, PF-086, PF-087, PF-089, PF-090, PF-091, PF-137, PF-138, PF-139, PF-140, PF-141, PF-142, PF-143 (15) | commerce domain, deferred, no folder (`domains.md:54`) | commerce may import only discovery and identity (`domains.md:54`); EN-8; QG-08; QG-12 |
| Public, signed-out and anonymous access | pages or reads without a signed-in actor; anonymous accounts | PF-029, PF-059, PF-060, PF-081, PF-096, PF-132, PF-133 (7) | `src/app` for signed-out routes; discovery (deferred) for published reads | ADR-009 (deny by default); ADR-007 (one account type); `domains.md:53` (public link exposes only published information) |
| Plans and assignments in coaching | trainer-authored or specialist plans, assignments, planned-versus-performed | PF-066, PF-076, PF-079, PF-111, PF-131 (5) | coaching (existing folder; Plan and Assignment are listed as later entities, `domains.md:51`) | `domains.md:51` coaching allowed edges; PF-079 and PF-111 tables are new types |
| Meal plans, recipes and meal slots | client-owned plans, recipe entity, per-portion values, library, grocery lists, sharing, meal slots | PF-004, PF-005, PF-012, PF-032, PF-046, PF-054, PF-055, PF-056, PF-057, PF-058, PF-059, PF-061, PF-062, PF-063, PF-064, PF-065, PF-067, PF-068, PF-069, PF-070, PF-071, PF-073, PF-074, PF-075 (24) | food (existing; Recipe is a later food entity, `domains.md:49`); plan placement conflicts with `domains.md:51` | EN-8 foreign-key edges; `domains.md` Derived values (SQL views only) |
| Charts, reports and file exports | history graphs, printable reports, files that leave the app, images built on the device | PF-022, PF-024, PF-049, PF-050, PF-051, PF-052, PF-053, PF-077, PF-079 (9) | src/ui-kit chart component and `src/app` composition; transfer already builds a workout CSV (PF-049 text) | `domains.md:52` transfer row (own strength records only); ADR-009 downloaded copies leave access control (PF-053 text) |
| Relationship kinds and wider read paths | a second kind of relationship (specialist, friend, circle), members, groups | PF-059, PF-076, PF-078, PF-080, PF-081, PF-084, PF-108, PF-127 (8) | consent (existing folder) | ADR-009 single predicate (lines 96-97); ADR-007 (trainer is a position, not a role) |
| Messaging and realtime | in-app messages, scheduled messages, shared countdown | PF-076, PF-080, PF-128 (3) | coaching (table new); Realtime client is inside the existing SDK per PF-076 | EN-5; connect-src (PF-076 text) |
| Device store and offline behaviour | more device-durable data, a queued finish, drafts with new fields, cached summaries | PF-036, PF-039, PF-093, PF-095, PF-101, PF-116, PF-117, PF-118, PF-125 (9) | `src/platform/device-store`, `src/platform/commands` (existing) | ADR-010 revision line 97 (only the workout draft is device-durable); device store schema is a 7.2 item 1 trigger |
| Account lifecycle | in-app deletion, anonymous-to-permanent accounts, onboarding flag, data export rights | PF-049, PF-087, PF-088, PF-096 (4) | identity (existing) | ADR-021 line 44 (export and deletion in-app); stop condition 2 (deletes user data); QG-10 (forward-only) |
| Moderation of user content | posts, replies, reports, hide and delete rules | PF-059, PF-081, PF-084 (3) | new community, social or discovery domain | Facts rule (no invented legal duty); ADR-009 (wider reads) |
| Operator evidence | an operator screen over pilot events and gaps | PF-099 (1) | measurement folder, created only when a package needs a screen (`domains.md:189`) | ADR-016; QG-13 (operator-only reads) |
| Cross-domain composition and edges | screens or SQL that join two domains the matrix keeps apart | PF-017, PF-025, PF-027, PF-037, PF-045, PF-049, PF-050, PF-052, PF-057, PF-060, PF-061, PF-066, PF-073, PF-078, PF-079, PF-081, PF-084, PF-086, PF-090, PF-120, PF-121, PF-124, PF-132, PF-134, PF-139, PF-142 (26) | `src/app` (may import every domain index, `domains.md:87`) or a matrix change | EN-1, EN-2, EN-3, EN-7, EN-8; ADR-022 line 40 |

Entries that add a client-owned table (their Possible implementation names `client_id`): 38. Entries not listed in any
area above: 29.

### 2. Early decisions

A decision is early when entries in layer 0 or 1 of the S24 graph depend on it or when taking it late changes tables,
folders or rules that many entries already use. Table names carry the owning domain (EN-8, `domains.md:246`) and
applied migrations are never edited (QG-10), so a wrong prefix or shape found later costs a new migration; that
consequence is an inference from those two rules, not a measured cost. "Needs ADR" follows the rule at the top of the
S22 overview: yes when the work hits a stop-condition 7.2 item 1 trigger.

#### ED-01 Rule for new domains and domain edges

- Decision to take: How a new domain or a cross-domain edge that `domains.md` forbids is added, and which new domains
  are planned at all.
- Options only: (a) keep the ADR-022 rule and decide per entry: each new domain gets its matrix row and test in the
  change that first needs it; (b) decide one set of new domains and their edges in a single ADR before the first is
  built (candidate names appear in ED-02, ED-04 and ED-11); (c) compose every cross-domain screen in `src/app`, the
  one place that may import every domain index, and add no edges; (d) change an existing row of the domain table,
  which only the owner can decide.
- Why early: 48 entries depend on it (28 of them in layers 0 and 1). The entries assume edges the table forbids:
  PF-049 (transfer reading food), PF-120 and PF-121 (transfer and strength reading coaching tables), PF-037 and PF-061
  (food and strength), PF-060, PF-090, PF-134 and PF-139 (commerce or discovery reaching consent or food), PF-073
  (consent and food). Each new table's prefix fixes its owning domain for the EN-8 key check, so the first migration
  of a new domain fixes the edge.
- Earliest need: layer 0, lowest id PF-027.
- Rules and ADRs touched: ADR-022 line 40 (matrix row and test together); `docs/flow-04/domains.md` rows 46-54, lines
  77-90 and checks EN-1, EN-2, EN-3, EN-6, EN-7, EN-8; QG-10.
- Needs ADR: yes by the entries' own marks for a new domain; whether an edge change alone is an ADR trigger is
  question Q3 of the S22 overview and stays open for the owner.
- Entries: PF-017, PF-025, PF-027, PF-029, PF-030, PF-031, PF-037, PF-041, PF-043, PF-044, PF-045, PF-047, PF-048,
  PF-049, PF-050, PF-051, PF-052, PF-057, PF-059, PF-060, PF-061, PF-066, PF-073, PF-077, PF-078, PF-079, PF-081,
  PF-083, PF-084, PF-085, PF-086, PF-087, PF-090, PF-091, PF-120, PF-121, PF-124, PF-132, PF-133, PF-134, PF-135,
  PF-137, PF-138, PF-139, PF-140, PF-141, PF-142, PF-143

#### ED-02 Placement of body, health and wellbeing data

- Decision to take: Which folder and table prefix hold weight, measurements, cycle, digestion, medication, mood and
  the body profile.
- Options only: (a) one new body domain; (b) a body domain and a separate health domain, so consent and deletion rules
  differ (PF-043 asks for this); (c) a second journal inside food or strength (PF-031 names it as an option); (d) the
  existing `measurement` domain, which `domains.md:47` defines as pilot evidence only (PF-050 records that conflict).
- Why early: 12 entries depend on it (11 of them in layers 0 and 1). PF-031 is a hard prerequisite of PF-017, PF-030
  and PF-050; PF-025, PF-041, PF-044 and PF-048 name the same undecided home. Every one of them also needs ED-10 and
  ED-12.
- Earliest need: layer 0, lowest id PF-027.
- Rules and ADRs touched: `docs/flow-04/domains.md:47`; EN-8; ADR-009 (two categories); ADR-021 (Proposed); QG-05.
- Needs ADR: yes (PF-031, PF-041 and PF-043 each mark a new domain and a consent or data-protection decision).
- Entries: PF-017, PF-025, PF-027, PF-030, PF-031, PF-041, PF-043, PF-044, PF-045, PF-047, PF-048, PF-050

#### ED-03 Shared reference data: where it lives and who may read it

- Decision to take: Where a read-only catalogue (foods, library recipes, workout ideas) lives, who may read it, and
  how it is loaded.
- Options only: (a) a food-owned table readable by every signed-in user, no client write policy, loaded by a
  server-side bulk import (the PF-001 text); (b) a separate reference domain or schema; (c) read an outside catalogue
  through a server function without storing it (PF-001 lists a 15-reads-per-minute limit for Open Food Facts reads);
  (d) no shared catalogue, personal foods only (PF-004).
- Why early: 19 entries depend on it (13 of them in layers 0 and 1). PF-001 is a hard prerequisite of 11 entries and
  PF-069 of 4 more; PF-035 and PF-119 repeat the pattern for workout ideas. ADR-009 line 57 gives every journal table
  a `client_id`, so a table without one is a new class of table.
- Earliest need: layer 0, lowest id PF-001.
- Rules and ADRs touched: EN-8; ADR-009 line 57; ADR-006 line 31; QG-12 (a USDA key would be a server secret); PF-001
  licence and Romanian coverage are [VERIFY]; owner item OPEN-322 (provider, rights, cost).
- Needs ADR: yes (PF-001: new CatalogProduct type and read function and a server-side import).
- Entries: PF-001, PF-003, PF-006, PF-007, PF-008, PF-010, PF-011, PF-013, PF-016, PF-018, PF-020, PF-035, PF-056,
  PF-061, PF-069, PF-070, PF-071, PF-097, PF-119

#### ED-04 Shared entity set for plans, recipes and meal slots

- Decision to take: Which domain owns the Recipe, the meal plan and the meal slot, and whether trainer-authored plans
  and client plans share one set of tables.
- Options only: (a) food owns Recipe, plan and meal slot; coaching owns trainer plans in separate tables; a screen in
  `src/app` joins them; (b) one shared Plan entity with a source (self, generator, trainer) placed in one domain; (c)
  a new planning domain; (d) coaching owns every plan and food reads it. Where `meal_slot` and the plan author live
  must be fixed in the same decision (PF-012, PF-032, PF-062, PF-124).
- Why early: 31 entries depend on it (14 of them in layers 0 and 1). PF-004 is a hard prerequisite of 15 entries and
  PF-057 of 10; the chain PF-004, PF-057, PF-061, PF-062, PF-070, PF-075 reaches layer 4. PF-057 records that a
  client-owned plan in food adds a model type next to coaching's Plan; PF-066 records that no domain owns a plan
  spanning food and strength.
- Earliest need: layer 0, lowest id PF-004.
- Rules and ADRs touched: `docs/flow-04/domains.md:49,51`; EN-8; domains Derived values (SQL views only).
- Needs ADR: yes (PF-057 and PF-066 name stop condition 1: a new model type and a boundary change).
- Entries: PF-004, PF-005, PF-012, PF-032, PF-037, PF-038, PF-046, PF-054, PF-055, PF-056, PF-057, PF-058, PF-059,
  PF-061, PF-062, PF-063, PF-064, PF-065, PF-066, PF-067, PF-068, PF-069, PF-070, PF-071, PF-073, PF-074, PF-075,
  PF-076, PF-079, PF-111, PF-131

#### ED-05 Contract-type policy for additive tables

- Decision to take: Whether a new table, view or command over a new row shape needs its own ADR or may cite an
  accepted one (questions Q1 to Q3 of the S22 overview).
- Options only: (a) as the marks stand: an ADR per entry that creates a type (99 entries) and a cite for additive
  columns (22); (b) one ADR per area that covers its additive tables, later entries cite it; (c) the owner reads "not
  additive" in stop condition 7.2 item 1 as qualifying a contract type as well as a migration, which changes the 99
  and 22.
- Why early: 121 entries depend on it (76 of them in layers 0 and 1). It decides how many ADRs the plan needs before
  the first table of layer 0 is built. 121 of the 143 entries carry a creates or cites mark; the counts depend only on
  the reading, not on the design.
- Earliest need: layer 0, lowest id PF-001.
- Rules and ADRs touched: `docs/flow-07/operating-model.md` stop condition 7.2 item 1; QG-24; ADR-006 line 39; the
  change classes quoted in the S22 overview.
- Needs ADR: no ADR of the plan: it is an owner reading of the operating model; the answer is written into
  `operating-model.md` or `change-management.md` [VERIFY which file the owner wants it in].
- Entries: PF-001, PF-002, PF-003, PF-004, PF-005, PF-006, PF-007, PF-008, PF-009, PF-011, PF-012, PF-013, PF-014,
  PF-015, PF-016, PF-017, PF-018, PF-019, PF-020, PF-021, PF-024, PF-025, PF-026, PF-028, PF-029, PF-030, PF-031,
  PF-032, PF-033, PF-034, PF-036, PF-037, PF-038, PF-039, PF-040, PF-041, PF-042, PF-043, PF-044, PF-045, PF-046,
  PF-047, PF-048, PF-049, PF-050, PF-052, PF-054, PF-055, PF-056, PF-057, PF-058, PF-059, PF-060, PF-061, PF-062,
  PF-063, PF-064, PF-065, PF-066, PF-067, PF-069, PF-070, PF-071, PF-072, PF-073, PF-075, PF-076, PF-077, PF-078,
  PF-079, PF-080, PF-081, PF-082, PF-084, PF-086, PF-087, PF-088, PF-090, PF-091, PF-092, PF-093, PF-095, PF-096,
  PF-097, PF-098, PF-099, PF-106, PF-107, PF-110, PF-111, PF-112, PF-113, PF-114, PF-115, PF-116, PF-117, PF-118,
  PF-119, PF-120, PF-121, PF-123, PF-124, PF-125, PF-126, PF-127, PF-128, PF-129, PF-130, PF-131, PF-132, PF-133,
  PF-134, PF-135, PF-136, PF-137, PF-138, PF-139, PF-140, PF-141, PF-142, PF-143

#### ED-06 Files and private media storage

- Decision to take: Whether the app stores files on the server, in which bucket layout, with which read rule and
  delete rule.
- Options only: (a) private Supabase Storage buckets with policies that call `private.can_read` and short-lived signed
  reads (PF-009, PF-044); (b) device-only images that never reach the server (PF-052 and PF-077 draw them on the
  canvas and share them); (c) no files in the product.
- Why early: 8 entries depend on it (4 of them in layers 0 and 1). ADR-009 lines 46-47 say no V1-eligible feature
  needs files, so no bucket, policy or delete cascade exists; PF-009 sets the first pattern and PF-007, PF-044,
  PF-097, PF-140 and PF-141 reuse it. The bucket layout, backup scope and content-security-policy change are shared by
  all of them.
- Earliest need: layer 0, lowest id PF-009.
- Rules and ADRs touched: ADR-009 Files; `docs/flow-04/data-model.md:1810` (D-418, no file storage); ADR-016; EN-5;
  ADR-020; QG-05.
- Needs ADR: yes (PF-009: a new storage surface and authorization on media).
- Entries: PF-007, PF-009, PF-035, PF-044, PF-082, PF-097, PF-140, PF-141

#### ED-07 Server-side code runtime and secrets

- Decision to take: Where code runs that SQL cannot do (imports, webhooks, provider calls, auth-user deletion,
  scheduled sends), and how its secrets are held.
- Options only: (a) SQL functions only, plus a scheduled database job where the plan allows it (`pg_cron` availability
  is [VERIFY]); (b) Supabase Edge Functions with project secrets (PF-082, PF-087, PF-088, PF-092 name them); (c) a
  separate worker host, which is a new origin (ED-08).
- Why early: 11 entries depend on it (7 of them in layers 0 and 1). No server function exists today. ADR-006 allows
  Edge Functions only where SQL cannot do the work, so each entry above must justify it; the first one fixes the
  deploy path, the secret store and the test pattern that the others copy.
- Earliest need: layer 0, lowest id PF-001.
- Rules and ADRs touched: ADR-006 line 31; ADR-015 line 30; QG-12; ADR-019 (deploy after CI); ADR-017 (tests).
- Needs ADR: yes (PF-001, PF-082, PF-087 and PF-088 each mark Edge Functions or a server secret as a trigger).
- Entries: PF-001, PF-007, PF-069, PF-072, PF-082, PF-087, PF-088, PF-090, PF-092, PF-128, PF-129

#### ED-08 Outside origins and the single network door

- Decision to take: Under which rule a provider origin may be added: every call behind a server function, or an
  allow-listed origin in the client.
- Options only: (a) the client never contacts a provider; only a server function does, so EN-5 stays as it is; (b) an
  allow-list of origins with one ADR per origin and a content-security-policy entry; (c) no outside origin at all, so
  the affected entries are dropped or kept on-device.
- Why early: 32 entries depend on it (18 of them in layers 0 and 1). The 32 entries include 16 that name an origin as
  the base case, 9 that name one as a variant (for example a CDN-served decoder in PF-003, an outside matcher in
  PF-013) and the commerce entries that hard-need PF-087. Taking the rule late means each provider is argued
  separately.
- Earliest need: layer 0, lowest id PF-001.
- Rules and ADRs touched: EN-5; QG-08; QG-12; ADR-016; the content security policy of ADR-018 and ADR-021 (named in
  PF-029 and PF-143 text); `domains.md:161`.
- Needs ADR: yes (each of the 16 base-case entries marks 7.2 item 1: network boundary or new origin).
- Entries: PF-001, PF-003, PF-007, PF-013, PF-015, PF-029, PF-036, PF-049, PF-055, PF-058, PF-072, PF-076, PF-081,
  PF-082, PF-085, PF-086, PF-087, PF-089, PF-090, PF-091, PF-092, PF-096, PF-103, PF-110, PF-135, PF-137, PF-138,
  PF-139, PF-140, PF-141, PF-142, PF-143

#### ED-09 Notification and scheduler mechanism

- Decision to take: How a reminder, scheduled message or digest is delivered and what triggers it.
- Options only: (a) email through the existing SMTP sender, triggered by a scheduled database job and a server
  function; (b) opt-in web push for installed apps, with a signing library (`web-push`, MPL-2.0, in the verified
  table) and a service-worker handler; (c) in-app prompts shown when the app opens (PF-130 uses this); (d) none.
- Why early: 7 entries depend on it (7 of them in layers 0 and 1). ADR-002 says email first and that no feature may
  depend on push; F-009 (notification delivery) is conditional and has no table. The preference table, the scheduler
  and the message template are shared by every reminder or digest.
- Earliest need: layer 0, lowest id PF-047.
- Rules and ADRs touched: ADR-002 lines 48-49; ADR-008; QG-05 (no journal content in the message); ED-07.
- Needs ADR: yes (PF-092 and PF-103 mark the push path; PF-128 marks a delivery channel).
- Entries: PF-047, PF-080, PF-087, PF-092, PF-103, PF-128, PF-129

#### ED-10 Consent categories and relationship kinds beyond workouts and nutrition

- Decision to take: How a new data kind or a new kind of relationship (specialist, friend, circle) enters the single
  authorization predicate.
- Options only: (a) add a category to the constant and to every journal table; (b) an owner-only class with no trainer
  path, so no grant is needed (PF-043 and PF-047 propose this first); (c) a `kind` column on `consent_relationships`
  (PF-076, PF-078); (d) separate relationship tables per kind (PF-078 alternative, PF-080 circles).
- Why early: 24 entries depend on it (20 of them in layers 0 and 1). Today the constant has two values and the grant
  model keys on them. The body entries (ED-02), the coaching extensions and the social entries each ask for a
  different answer; the predicate `private.can_read` is shared, so a late change rewrites every policy that calls it.
- Earliest need: layer 0, lowest id PF-027.
- Rules and ADRs touched: ADR-009 lines 37, 57, 96-97; ADR-007; `src/domains/consent/model/types.ts:10`;
  `docs/flow-04/data-model.md:192`; stop condition 7.2 item 1 (authorization).
- Needs ADR: yes (PF-031, PF-076, PF-078, PF-080 and PF-084 each mark authorization or a new category).
- Entries: PF-017, PF-025, PF-027, PF-030, PF-031, PF-041, PF-043, PF-044, PF-045, PF-046, PF-047, PF-048, PF-050,
  PF-059, PF-066, PF-076, PF-078, PF-080, PF-081, PF-084, PF-098, PF-108, PF-127, PF-130

#### ED-11 Public, signed-out and anonymous access

- Decision to take: Whether any read or route is allowed without a signed-in actor, and in which form.
- Options only: (a) static signed-out pages with compiled data and no database read (PF-060, PF-083); (b)
  published-only views readable by the anonymous role (PF-132); (c) Supabase anonymous sign-ins, so every row still
  has an owner (PF-096); (d) none.
- Why early: 8 entries depend on it (5 of them in layers 0 and 1). ADR-009 denies by default and QG-13 says anonymous
  is denied (quoted in PF-060); a public route class does not exist. PF-081 and PF-096 (layer 0) and PF-029 and PF-059
  (layer 1) need it first; PF-132 (layer 4) and the discovery and commerce entries stack on it.
- Earliest need: layer 0, lowest id PF-081.
- Rules and ADRs touched: ADR-009; ADR-007; `domains.md:53`; QG-13; ADR-016 (no analytics on a public page).
- Needs ADR: yes (PF-059, PF-081, PF-096 and PF-132 mark an authorization or authentication change).
- Entries: PF-029, PF-059, PF-060, PF-081, PF-084, PF-096, PF-132, PF-133

#### ED-12 Basis for sensitive health data

- Decision to take: Whether Ritm stores data the entries call health data, and under which consent basis; it gates
  ED-02 and ED-10.
- Options only: (a) treat it as data concerning health and add explicit-consent flows; (b) treat it as non-health
  data, which ADR-021 lists as legal exposure if wrong; (c) keep such data out of the product.
- Why early: 18 entries depend on it (14 of them in layers 0 and 1). ADR-021 is still Proposed (owner decision
  required), and the entries name it as the open owner item for weight, measurements, cycle, digestion, medication,
  allergy, fasting and any processor that receives health-adjacent data. No schema for those entries should be built
  before it.
- Earliest need: layer 0, lowest id PF-027.
- Rules and ADRs touched: ADR-021 (Proposed), lines 14-17 and 44; OD-5 (named in PF-075 and PF-078 text); QG-05; the
  Facts rule (no invented legal fact).
- Needs ADR: ADR-021 needs the owner's decision first; the entries then cite it.
- Entries: PF-017, PF-025, PF-027, PF-030, PF-031, PF-041, PF-042, PF-043, PF-044, PF-045, PF-046, PF-047, PF-048,
  PF-050, PF-063, PF-075, PF-078, PF-082

#### ED-13 Account deletion, data export and retention

- Decision to take: One rule for deleting a person's rows across domains and the auth user, for what a data export
  contains, and for how long operation receipts and pilot events are kept.
- Options only: (a) one `identity_delete_account` function cascading over every owning domain; (b) a delete function
  per domain called in order; (c) soft delete with a retention period, whose length is a legal fact and an OPEN item.
- Why early: 4 entries depend on it (3 of them in layers 0 and 1). Four entries name it directly; every client-owned
  table that later entries add must follow the same foreign-key and cascade rule, and EN-8 checks those keys. Counting
  the entries that add a client-owned table gives the number in section 1.
- Earliest need: layer 0, lowest id PF-049.
- Rules and ADRs touched: ADR-021 line 44; stop condition 2 (deletes user data); QG-10; EN-8; PF-088 text on receipts
  and pilot events.
- Needs ADR: yes (PF-088: deletion of user data and a privileged server call).
- Entries: PF-049, PF-087, PF-088, PF-096

#### ED-14 Native shell

- Decision to take: Whether a native or hybrid shell is in scope at all.
- Options only: (a) stay a PWA and use file import only (PF-036 path A); (b) a Capacitor shell with a health plugin,
  as ADR-002 option C (PF-036 path B); (c) a separate native watch companion (PF-039); (d) none.
- Why early: 4 entries depend on it (3 of them in layers 0 and 1). PF-036 and PF-039 are layer 0 entries; PF-126 and
  PF-091 follow. It changes the platform decision, sign-in storage and the device store, so the web code would be
  shaped differently if taken late.
- Earliest need: layer 0, lowest id PF-036.
- Rules and ADRs touched: ADR-002 option C (line 38) and line 50; ADR-010; ADR-007.
- Needs ADR: yes (PF-036 path B and PF-039).
- Entries: PF-036, PF-039, PF-091, PF-126

#### ED-15 Offline behaviour and the device store

- Decision to take: Whether more than the workout draft becomes device-durable, and whether finishing a workout may be
  queued.
- Options only: (a) keep ADR-010 as it is; (b) extend the pending queue to the finish command (PF-125); (c) allow a
  few device-only settings and caches (PF-095 theme, PF-093 cached summary, PF-101 wizard state).
- Why early: 11 entries depend on it (10 of them in layers 0 and 1). ADR-010 says only the workout draft is
  device-durable and that offline finishing is not built; the device store is at version 1, so each added field is a
  schema change. PF-116, PF-117 and PF-118 add draft fields now.
- Earliest need: layer 0, lowest id PF-036.
- Rules and ADRs touched: ADR-010 lines 45 and 97; `docs/flow-04/data-model.md:1811` and `:1820` (D-419, D-429);
  device store schema is a 7.2 item 1 trigger.
- Needs ADR: yes (PF-125 reverses ADR-010; PF-095, PF-093 and PF-101 touch the device store).
- Entries: PF-036, PF-039, PF-093, PF-095, PF-100, PF-101, PF-109, PF-116, PF-117, PF-118, PF-125

Decisions considered and not marked early: the chart or PDF library (the entries prefer inline SVG and the browser
print dialog and add no dependency, PF-051 and PF-053), the recognition, speech and checkout provider names (they
inherit ED-07, ED-08 and ED-12 and are owner choices), and recipe or diet content (a domain fact the Facts rule keeps
out of this plan).

### 3. Growth path

If ED-01 to ED-05 are taken before the first layer 0 table is built, the existing folders grow by files and the tree
gains only technical folders. The six domain folders (`docs/flow-04/domains.md:185-214`) take new model, data and ui
files per entry: food gets catalogue, personal foods, recipes and plan files (ED-03, ED-04), strength gets activity,
schedule and set-helper files, coaching gets the plan and message slices, consent gets relationship kinds (ED-10),
transfer gets import and export files, identity gets notification preferences and the deletion function (ED-09,
ED-13). `src/platform` gains camera, media and speech folders as technical services with no business rule (its current
list is `domains.md:176-181`; the rule that platform imports no domain is `domains.md:46`), `supabase/functions/`
appears with the first server function (ED-07), and `src/app` holds the compositions that would otherwise need a
forbidden edge (`domains.md:87`, ED-01 option c). New domains are options only: a body or health domain (ED-02), a
community or social domain and the deferred discovery and commerce domains (`domains.md:229-230` says no folder is
created until selected). Each new domain adds its row to the matrix in `domains.md` and in the architecture test
together (ADR-022 line 40, EN-7) and a SQL test that a denied actor receives no content; the edge is added by the
change that first needs it (`domains.md:89-90`). `src/shared` stays a small kernel (`domains.md:182`) and `src/ui-kit`
gains the chart component only if the owner chooses one. Taken late, the same decisions force table renames by new
migrations, policy rewrites on `private.can_read` and a second deploy path for server code.

### 4. Traceability: early decision to PF entries

| Decision | Title | Entries (count) | Layer 0 and 1 count | Needs ADR |
| --- | --- | --- | --- | --- |
| ED-01 | Rule for new domains and domain edges | PF-017, PF-025, PF-027, PF-029, PF-030, PF-031, PF-037, PF-041, PF-043, PF-044, PF-045, PF-047, PF-048, PF-049, PF-050, PF-051, PF-052, PF-057, PF-059, PF-060, PF-061, PF-066, PF-073, PF-077, PF-078, PF-079, PF-081, PF-083, PF-084, PF-085, PF-086, PF-087, PF-090, PF-091, PF-120, PF-121, PF-124, PF-132, PF-133, PF-134, PF-135, PF-137, PF-138, PF-139, PF-140, PF-141, PF-142, PF-143 (48) | 28 | yes (see block) |
| ED-02 | Placement of body, health and wellbeing data | PF-017, PF-025, PF-027, PF-030, PF-031, PF-041, PF-043, PF-044, PF-045, PF-047, PF-048, PF-050 (12) | 11 | yes |
| ED-03 | Shared reference data | PF-001, PF-003, PF-006, PF-007, PF-008, PF-010, PF-011, PF-013, PF-016, PF-018, PF-020, PF-035, PF-056, PF-061, PF-069, PF-070, PF-071, PF-097, PF-119 (19) | 13 | yes |
| ED-04 | Shared entity set for plans, recipes, meal slots | PF-004, PF-005, PF-012, PF-032, PF-037, PF-038, PF-046, PF-054, PF-055, PF-056, PF-057, PF-058, PF-059, PF-061, PF-062, PF-063, PF-064, PF-065, PF-066, PF-067, PF-068, PF-069, PF-070, PF-071, PF-073, PF-074, PF-075, PF-076, PF-079, PF-111, PF-131 (31) | 14 | yes |
| ED-05 | Contract-type policy for additive tables | PF-001, PF-002, PF-003, PF-004, PF-005, PF-006, PF-007, PF-008, PF-009, PF-011, PF-012, PF-013, PF-014, PF-015, PF-016, PF-017, PF-018, PF-019, PF-020, PF-021, PF-024, PF-025, PF-026, PF-028, PF-029, PF-030, PF-031, PF-032, PF-033, PF-034, PF-036, PF-037, PF-038, PF-039, PF-040, PF-041, PF-042, PF-043, PF-044, PF-045, PF-046, PF-047, PF-048, PF-049, PF-050, PF-052, PF-054, PF-055, PF-056, PF-057, PF-058, PF-059, PF-060, PF-061, PF-062, PF-063, PF-064, PF-065, PF-066, PF-067, PF-069, PF-070, PF-071, PF-072, PF-073, PF-075, PF-076, PF-077, PF-078, PF-079, PF-080, PF-081, PF-082, PF-084, PF-086, PF-087, PF-088, PF-090, PF-091, PF-092, PF-093, PF-095, PF-096, PF-097, PF-098, PF-099, PF-106, PF-107, PF-110, PF-111, PF-112, PF-113, PF-114, PF-115, PF-116, PF-117, PF-118, PF-119, PF-120, PF-121, PF-123, PF-124, PF-125, PF-126, PF-127, PF-128, PF-129, PF-130, PF-131, PF-132, PF-133, PF-134, PF-135, PF-136, PF-137, PF-138, PF-139, PF-140, PF-141, PF-142, PF-143 (121) | 76 | owner reading |
| ED-06 | Files and private media storage | PF-007, PF-009, PF-035, PF-044, PF-082, PF-097, PF-140, PF-141 (8) | 4 | yes |
| ED-07 | Server-side runtime and secrets | PF-001, PF-007, PF-069, PF-072, PF-082, PF-087, PF-088, PF-090, PF-092, PF-128, PF-129 (11) | 7 | yes |
| ED-08 | Outside origins and the network door | PF-001, PF-003, PF-007, PF-013, PF-015, PF-029, PF-036, PF-049, PF-055, PF-058, PF-072, PF-076, PF-081, PF-082, PF-085, PF-086, PF-087, PF-089, PF-090, PF-091, PF-092, PF-096, PF-103, PF-110, PF-135, PF-137, PF-138, PF-139, PF-140, PF-141, PF-142, PF-143 (32) | 18 | yes |
| ED-09 | Notification and scheduler | PF-047, PF-080, PF-087, PF-092, PF-103, PF-128, PF-129 (7) | 7 | yes |
| ED-10 | Consent categories and relationship kinds | PF-017, PF-025, PF-027, PF-030, PF-031, PF-041, PF-043, PF-044, PF-045, PF-046, PF-047, PF-048, PF-050, PF-059, PF-066, PF-076, PF-078, PF-080, PF-081, PF-084, PF-098, PF-108, PF-127, PF-130 (24) | 20 | yes |
| ED-11 | Public, signed-out and anonymous access | PF-029, PF-059, PF-060, PF-081, PF-084, PF-096, PF-132, PF-133 (8) | 5 | yes |
| ED-12 | Sensitive health data basis | PF-017, PF-025, PF-027, PF-030, PF-031, PF-041, PF-042, PF-043, PF-044, PF-045, PF-046, PF-047, PF-048, PF-050, PF-063, PF-075, PF-078, PF-082 (18) | 14 | owner decision on ADR-021 |
| ED-13 | Account deletion, export and retention | PF-049, PF-087, PF-088, PF-096 (4) | 3 | yes |
| ED-14 | Native shell | PF-036, PF-039, PF-091, PF-126 (4) | 3 | yes |
| ED-15 | Offline and device store | PF-036, PF-039, PF-093, PF-095, PF-100, PF-101, PF-109, PF-116, PF-117, PF-118, PF-125 (11) | 10 | yes |

Entries named by at least one decision: 135 of 143. Entries named by three or more decisions (the ones to read first
in S26): PF-044 (6), PF-047 (6), PF-087 (6), PF-007 (5), PF-017 (5), PF-025 (5), PF-030 (5), PF-031 (5), PF-041 (5),
PF-043 (5), PF-045 (5), PF-048 (5), PF-050 (5), PF-059 (5), PF-081 (5), PF-082 (5), PF-001 (4), PF-027 (4), PF-029
(4), PF-036 (4), PF-046 (4), PF-049 (4), PF-061 (4), PF-066 (4), PF-069 (4), PF-076 (4), PF-078 (4), PF-084 (4),
PF-090 (4), PF-091 (4), PF-092 (4), PF-096 (4), PF-140 (4), PF-141 (4).

### Script and output (S25)

Run from the repository root with `python3 -I`; the script reads only `docs/research/ritm-feature-proposals.md` and
this file (the S24 layer table).

```python
import re, json, collections
R = '/home/user/RitM/docs/research/'
lines = open(R + 'ritm-feature-proposals.md', encoding='utf-8').read().split('\n')
E, N, cur, key = {}, {}, None, None
for l in lines:                                   # parse the 143 entries and their bullets
    m = re.match(r'#### (PF-\d+) (.+)', l)
    if m: cur = E.setdefault(m.group(1), {}); N[m.group(1)] = m.group(2); key = None; continue
    if re.match(r'#{1,3} ', l): cur = None; continue
    if cur is None: continue
    m = re.match(r'- ([A-Z][A-Za-z ]+): ', l)
    if m: key = m.group(1); cur[key] = l
    elif key and l.strip(): cur[key] += ' ' + l.strip()
ALL = sorted(E); PI = 'Possible implementation'
plan = open(R + 'ritm-implementation-plan.md', encoding='utf-8').read()
lay, rev = {}, {}
for m in re.finditer(r'^\| (PF-\d+) \| .*? \| (\d+) \| .*? \| (.*?) \| ', plan, re.M):   # S24 layers, hard "needed by"
    lay[m.group(1)] = int(m.group(2)); rev[m.group(1)] = re.findall(r'PF-\d+', m.group(3))
def hit(p, fields=(PI,)):
    return {i for i in ALL if re.search(p, ' '.join(E[i].get(f, '') for f in fields), re.I)}
def dep(*a):                                      # anchors plus the entries that hard-need them (S24)
    s = set(a)
    for x in a: s |= set(rev[x])
    return s
def fin(base, drop=(), add=()):                   # regex hits, then corrections made after reading the hit
    return sorted((set(base) - {'PF-' + x for x in drop}) | {'PF-' + x for x in add})
P = lambda *x: ['PF-' + i for i in x]
no = r'(?<![Nn]o )'
S = {}
S['ref'] = sorted(dep('PF-001', 'PF-069', 'PF-035'))
S['camera'] = fin(hit(r'getUserMedia|barcode|platform/camera|\bOCR\b|LabelScan'))
S['files'] = fin(hit(r'storage_path|Supabase Storage|storage\.objects|private storage|private bucket|storage bucket|platform/media|signed (read|link)|media_ref|image upload|canvas'), drop=['052', '077'], add=['141'])
S['fn'] = fin(hit(r'Edge Function|supabase/functions|server function|server-side function|import job|pg_cron|server-side import'), drop=['039'])
S['ai'] = fin(hit(r'anthropic|recognition service|recogniser|AI guidance|SpeechRecognition|platform/speech|language model|ai-guidance'), drop=['013'])
S['notify'] = fin(hit(r'NotificationPreference|notification_preferences|web-push|pg_cron|scheduled_messages|digest|scheduler|notification delivery|push or realtime|email-first'), drop=['045', '139'], add=['087'])
S['device'] = fin(hit(r'Capacitor|capacitor-health|native shell|Health Connect|native app|fit-file-parser|paired-watch|watch companion|Fitbit|Garmin'), add=['126'])
S['body'] = fin(hit(r'\b(body|health)_[a-z_]+|body-data|health-tracking domain'), drop=['083'], add=['025'])
S['commerce'] = fin(hit(r'commerce_|stripe|hosted checkout|start checkout|entitlement'), add=['137', '138', '139'])
S['public'] = fin(hit(r'anonymous|signed-out|readable by anyone|public surface|public reads|readable by the anonymous|not signed in'), add=['133'])
S['coachplan'] = fin(hit(r'coaching_plans|coaching_plan_assignments|Plan and Assignment'), add=['131'])
S['foodplan'] = fin(hit(r'food_meal_plan|food_recipes|food_recipe_|food_plan_|food_library_recipes|food_generate_plan|food_meal_ideas|food_plan_templates'), add=['005', '012', '032', '054', '059', '073'])
S['chart'] = fin(hit(r'chart|uplot|recharts|inline SVG|print stylesheet|print dialog|pdfmake|exceljs|\bPDF\b|navigator\.share|\.csv|CSV'), drop=['001', '101', '104'])
S['relkind'] = fin(hit(r'consent_friendships|consent_circle|relationship kind|social_|community_|discovery_follows|values trainer|`kind` column'), add=['108', '127'])
S['msg'] = fin(hit(r'coaching_messages|Realtime|websocket|realtime|coaching_scheduled_messages'))
S['offline'] = fin(hit(r'device-store|device store|pending queue|IndexedDB|service worker'), drop=['094', '100', '109'], add=['116', '117', '118', '101'])
S['acct'] = fin(hit(r'identity_delete_account|anonymous sign|purge|identity_link_email|identity_mark_onboarding|account deletion'), add=['049'])
S['ugc'] = fin(hit(r'moderation|user-generated|report_post|community_reports|discovery_hide_post'), add=['084'])
S['pilot'] = P('099')
S['edge'] = P('017','025','027','037','045','049','050','052','057','060','061','066','073','078','079','081','084','086','090','120','121','124','132','134','139','142')
orig_base = fin(hit(no + r'new (network |runtime )?origins?|new origins|outside origin|vendor (speech )?(service|origin)|hosted (forum|checkout)|calendar provider|video host|provider API|connect-src', (PI, 'Needs ADR')), drop=['010','068','035','052','077','083','036','049','089','130','029','085','013','110','076','081'])
orig_var = P('013','029','036','049','076','081','085','089','110')
S['origin'] = sorted(set(orig_base) | set(orig_var) | set(dep('PF-087')))
newdom = hit(r'new domain|new (body|health|community|social)[a-z -]*folder|new folder `?src/domains|src/domains/(discovery|commerce|health|body|community|social)', (PI, 'Needs ADR')) - set(P('108'))
adr = {i: ('creates' if E[i]['Needs ADR'].split(': ', 1)[1].startswith('yes, creates') else 'cites' if E[i]['Needs ADR'].split(': ', 1)[1].startswith('yes, cites') else 'creates' if E[i]['Needs ADR'].split(': ', 1)[1].startswith('yes') else 'no') for i in ALL}
D = collections.OrderedDict()
D['ED-01'] = sorted(set(S['edge']) | newdom)
D['ED-02'] = S['body']
D['ED-03'] = S['ref']
D['ED-04'] = sorted(set(S['foodplan']) | set(S['coachplan']) | set(P('037', '038')))
D['ED-05'] = [i for i in ALL if adr[i] in ('creates', 'cites')]
D['ED-06'] = S['files']
D['ED-07'] = sorted(set(S['fn']) | set(P('128', '129')))
D['ED-08'] = S['origin']
D['ED-09'] = S['notify']
D['ED-10'] = sorted(set(S['relkind']) | set(S['body']) | hit(r'new (consent|data) categor|consent decision|category check allows only|new category', (PI, 'Needs ADR', 'Conflicts')) | set(P('076', '078', '080', '084')))
D['ED-11'] = sorted(set(S['public']) | set(S['ugc']))
D['ED-12'] = sorted(set(S['body']) | hit(r'health data|Article 9|data concerning health|health question|health-related|health-adjacent|sensitive', ('Conflicts', 'Needs ADR', PI)))
D['ED-13'] = sorted(set(S['acct']) | hit(r'account deletion|identity_delete_account|retention|purge|erasure|stop condition 2', ('Conflicts', 'Needs ADR', PI)))
D['ED-14'] = S['device']
D['ED-15'] = sorted(set(S['offline']) | set(P('100', '109')))
if __name__ == '__main__':
    c = collections.Counter(adr.values())
    print('entries', len(ALL), 'layers parsed', len(lay), 'hard edges', sum(len(v) for v in rev.values()), 'needs ADR', dict(c))
    for k, v in S.items(): print('area', k, len(v), ' '.join(x[3:] for x in v))
    print('origin base', len(orig_base), 'variants', len(orig_var), 'newdom', len(newdom))
    print('client-owned table entries (Possible implementation names client_id)', len([i for i in ALL if 'client_id' in E[i][PI]]))
    for k, v in D.items(): print(k, len(v), 'layers', collections.Counter(lay[i] for i in v).most_common(), 'min', min(lay[i] for i in v))
```

Output of the script (counts quoted above):

```text
entries 143 layers parsed 143 hard edges 175 needs ADR {'creates': 99, 'cites': 22, 'no': 22}
area ref 19 001 003 006 007 008 010 011 013 016 018 020 035 056 061 069 070 071 097 119
area camera 3 003 097 110
area files 8 007 009 035 044 082 097 140 141
area fn 9 001 007 069 072 082 087 088 090 092
area ai 4 007 015 058 082
area notify 7 047 080 087 092 103 128 129
area device 4 036 039 091 126
area body 12 017 025 027 030 031 041 043 044 045 047 048 050
area commerce 15 060 083 085 086 087 089 090 091 137 138 139 140 141 142 143
area public 7 029 059 060 081 096 132 133
area coachplan 5 066 076 079 111 131
area foodplan 24 004 005 012 032 046 054 055 056 057 058 059 061 062 063 064 065 067 068 069 070 071 073 074 075
area chart 9 022 024 049 050 051 052 053 077 079
area relkind 8 059 076 078 080 081 084 108 127
area msg 3 076 080 128
area offline 9 036 039 093 095 101 116 117 118 125
area acct 4 049 087 088 096
area ugc 3 059 081 084
area pilot 1 099
area edge 26 017 025 027 037 045 049 050 052 057 060 061 066 073 078 079 081 084 086 090 120 121 124 132 134 139 142
area origin 32 001 003 007 013 015 029 036 049 055 058 072 076 081 082 085 086 087 089 090 091 092 096 103 110 135 137 138 139 140 141 142 143
origin base 16 variants 9 newdom 38
client-owned table entries (Possible implementation names client_id) 38
ED-01 48 layers [(0, 20), (1, 8), (2, 6), (5, 5), (4, 3), (7, 2), (8, 2), (3, 1), (6, 1)] min 0
ED-02 12 layers [(0, 8), (1, 3), (2, 1)] min 0
ED-03 19 layers [(1, 11), (2, 4), (0, 2), (3, 2)] min 0
ED-04 31 layers [(0, 7), (2, 7), (1, 7), (3, 7), (4, 3)] min 0
ED-05 121 layers [(1, 40), (0, 36), (2, 19), (3, 9), (4, 6), (5, 5), (7, 3), (8, 2), (6, 1)] min 0
ED-06 8 layers [(0, 4), (2, 2), (5, 2)] min 0
ED-07 11 layers [(1, 4), (0, 3), (2, 3), (3, 1)] min 0
ED-08 32 layers [(0, 11), (1, 7), (2, 4), (5, 3), (3, 2), (7, 2), (8, 2), (6, 1)] min 0
ED-09 7 layers [(1, 4), (0, 3)] min 0
ED-10 24 layers [(0, 14), (1, 6), (2, 3), (3, 1)] min 0
ED-11 8 layers [(0, 3), (1, 2), (4, 2), (5, 1)] min 0
ED-12 18 layers [(0, 11), (1, 3), (3, 2), (2, 1), (4, 1)] min 0
ED-13 4 layers [(0, 2), (1, 1), (3, 1)] min 0
ED-14 4 layers [(0, 2), (3, 1), (1, 1)] min 0
ED-15 11 layers [(0, 5), (1, 5), (2, 1)] min 0
```


## ADR candidates (S26)

Step S26 of `goals/ritm-feature-plan.md`. Proposals only: no candidate below is decided, and nothing here changes the
approved scope. Every count and id list comes from the script at the end of this section, which reads the 143 entries
of `docs/research/ritm-feature-proposals.md`, the marks of its S22 overview and the lists of the S25 section above.

### Rule of the section

An ADR candidate is a question that the repository's rules say needs an ADR (stop condition 7.2 item 1 of
`docs/flow-07/operating-model.md`, gate QG-24, change class C4 of `docs/flow-07/change-management.md`) or an owner
decision, and that two or more entries share or that comes first in the build order. It is proposed here only. Nothing
is decided: the owner, or an ADR that a later package writes and the owner or a human reviewer approves, decides each
one. The real ADR ids are assigned then, as the next free numbers after the index (`docs/flow-04/adr/ADR-000-index.md`
ends at ADR-022; `scripts/refs-allow.json` line 10 names ADR-023 as the next free number). The provisional ids PA-001
to PA-022 are not ADR numbers and are not checked by CI. PA-001 to PA-015 are the early decisions ED-01 to ED-15 of
S25, in the same order and with the same options; PA-016 to PA-022 are extra candidates found by the coverage rule of
the next but one subsection. ADR-021 is Proposed (owner decision required, OD-5): a candidate "depends on ADR-021" when
the question cannot be answered before the owner decides it. The milestone column is `set in S27`, because milestones
(PM ids) do not exist yet; the earliest layer of the S24 graph and the earliest PF entry that needs the decision stand
in its place.

### Candidate table

Columns: question; options (each with its trade-off and the ADR clause or repository fact it rests on); evidence (the
rules that make it an ADR matter, and the competitor lines that the first entries of the candidate cite in the text of
`docs/research/competitor-research.md`); the PF entries that need it (count and ids, from the script); the earliest layer
and the lowest-numbered entry in that layer; the milestone; the owner items named in the entries' Needs ADR bullets (id
and the number of entries naming it, at most five); the relation to existing ADRs.
Every id list is complete: the coverage script reads these lists back from the table.

| PA | Question | Options | Evidence | PF entries that need it | Earliest layer, entry | Milestone | Owner item | Relation to existing ADRs |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PA-001 | How is a new domain, or a cross-domain edge that the matrix forbids, added, and which new domains are planned at all? | (a) keep the ADR-022 rule and decide per entry: matrix row and architecture-test row move together in the change that first needs the domain (ADR-022 line 40) - least up-front work, the argument repeats per entry; (b) one ADR fixes the set of new domains and their edges before the first is built - one argument, but it decides domains the owner may never select (`domains.md` lines 229-230: no folder until selected); (c) compose every cross-domain screen in `src/app`, the one place that may import every domain index (`domains.md` line 87) - no new edge, but a SQL join across two domains is not solved; (d) change an existing matrix row - only the owner can. | ADR-022 line 40; `domains.md` rows 46-54, lines 89-90 (an edge is added by the change that first needs it), checks EN-1, EN-7, EN-8; S22 question Q3 (is an edge alone an ADR trigger) is open; entries assume edges the matrix forbids (PF-049, PF-120, PF-121).; competitor research (`competitor-research.md` lines as cited in the entry): PF-027 lines 211, 349, 1196, 1250; PF-031 lines 1195, 1269 | 48: PF-017, PF-025, PF-027, PF-029, PF-030, PF-031, PF-037, PF-041, PF-043, PF-044, PF-045, PF-047, PF-048, PF-049, PF-050, PF-051, PF-052, PF-057, PF-059, PF-060, PF-061, PF-066, PF-073, PF-077, PF-078, PF-079, PF-081, PF-083, PF-084, PF-085, PF-086, PF-087, PF-090, PF-091, PF-120, PF-121, PF-124, PF-132, PF-133, PF-134, PF-135, PF-137, PF-138, PF-139, PF-140, PF-141, PF-142, PF-143 | layer 0, PF-027 | PM-01 | OD-5 (16), OPEN-314 (2), OPEN-312 (1), OPEN-307 (1), OA-01 (1) | Sits beside ADR-022; (b) or (d) would amend its matrix rule. Does not depend on ADR-021. |
| PA-002 | Which folder and table prefix hold weight, measurements, cycle, digestion, medication, mood and the body profile? | (a) one new body domain - one consent and deletion rule for all of it; (b) a body domain plus a separate health domain, so consent and deletion rules differ (PF-043 asks for this) - more folders and matrix rows; (c) a second journal inside food or strength (PF-031 names it) - no new domain, but food and strength then hold data the matrix assigns elsewhere; (d) the existing measurement domain - `domains.md` line 47 defines it as pilot evidence only (PF-050 records the conflict). | `domains.md` line 47; ADR-009 line 37 (two categories only); EN-8 (table prefix fixes the owning domain); QG-05 (no personal data in logs); 12 entries, PF-031 is a hard prerequisite of PF-017, PF-030, PF-050.; competitor research (`competitor-research.md` lines as cited in the entry): PF-027 lines 211, 349, 1196, 1250; PF-031 lines 1195, 1269 | 12: PF-017, PF-025, PF-027, PF-030, PF-031, PF-041, PF-043, PF-044, PF-045, PF-047, PF-048, PF-050 | layer 0, PF-027 | PM-07 | OD-5 (11), OPEN-314 (1) | Sits beside ADR-009 and ADR-022. Depends on ADR-021 (Proposed) through PA-012, and on PA-010 and PA-001. |
| PA-003 | Where does a read-only catalogue (foods, library recipes, workout ideas) live, who may read it, and how is it loaded? | (a) a food-owned table readable by every signed-in user, no client write policy, filled by a server-side bulk import (PF-001 text) - fits EN-8 but a table without `client_id` is a new class under ADR-009 line 57; (b) a separate reference domain or schema - clean ownership, a new domain (PA-001); (c) read an outside catalogue through a server function without storing it (PF-001 lists a 15-reads-per-minute limit for one source) - no import job, but a runtime dependency and an origin (PA-008); (d) no shared catalogue, personal foods only (PF-004) - no ADR, smaller product. | ADR-009 line 57; ADR-006 line 31 (Edge Functions only where SQL cannot); EN-8; QG-12 (a USDA key is a server secret); `domains.md` line 49 lists CatalogProduct as a later food entity; PF-001 licence and Romanian coverage are [VERIFY].; competitor research (`competitor-research.md` lines as cited in the entry): PF-001 lines 169, 289, 1187, 1328; PF-035 lines 189, 373 | 19: PF-001, PF-003, PF-006, PF-007, PF-008, PF-010, PF-011, PF-013, PF-016, PF-018, PF-020, PF-035, PF-056, PF-061, PF-069, PF-070, PF-071, PF-097, PF-119 | layer 0, PF-001 | PM-01 | OPEN-322 (7), OD-5 (1), OPEN-315 (1) | Sits beside ADR-009 and ADR-006. Depends on PA-007 (import job) and PA-008 (if an outside source is read). Not dependent on ADR-021. |
| PA-004 | Which domain owns the Recipe, the meal plan and the meal slot, and do trainer-authored and client plans share one set of tables? | (a) food owns Recipe, plan and meal slot, coaching owns trainer plans in separate tables, a `src/app` screen joins them - respects `domains.md` lines 49 and 51, duplicates the plan concept; (b) one shared Plan entity with a source (self, generator, trainer) in one domain - one model, needs an edge change (PA-001); (c) a new planning domain - clearest owner, a new matrix row; (d) coaching owns every plan and food reads it - no duplicate, food then depends on coaching, which the matrix forbids. | `domains.md` lines 49 and 51 (Plan and Assignment are later coaching entities); EN-8; `domains.md` Derived values (SQL views only); PF-057 records a client-owned plan in food next to coaching Plan, PF-066 that no domain owns a plan across food and strength.; competitor research (`competitor-research.md` lines as cited in the entry): PF-004 lines 173, 322, 1198; PF-005 lines 174, 324, 1332 | 31: PF-004, PF-005, PF-012, PF-032, PF-037, PF-038, PF-046, PF-054, PF-055, PF-056, PF-057, PF-058, PF-059, PF-061, PF-062, PF-063, PF-064, PF-065, PF-066, PF-067, PF-068, PF-069, PF-070, PF-071, PF-073, PF-074, PF-075, PF-076, PF-079, PF-111, PF-131 | layer 0, PF-004 | PM-01 | OD-5 (5), OPEN-302 (1) | Sits beside ADR-022 (amends the matrix if (b), (c) or (d)). Depends on PA-001. Not dependent on ADR-021. |
| PA-005 | Does a new table, view or command over a new row shape need its own ADR, or may it cite an accepted ADR (S22 questions Q1 to Q3)? | (a) as the marks stand: a new ADR per entry that creates a type (99 entries) and a cite for additive columns (22) - strict reading of 7.2 item 1, most ADRs; (b) one ADR per area that covers its additive tables, later entries cite it - fewer ADRs, a wider first ADR; (c) the owner reads "not additive" in 7.2 item 1 as qualifying contract types as well as migrations - the 99 and 22 change, fewest ADRs. | `docs/flow-07/operating-model.md` 7.2 item 1; QG-24; `docs/flow-07/change-management.md` classes C2 (query shape inside a contract) and C4 (stop condition); `contracts.md` line 21 and lines 230-239 (each table has its own type); ADR-006 line 39.; competitor research (`competitor-research.md` lines as cited in the entry): PF-001 lines 169, 289, 1187, 1328; PF-002 lines 170, 320, 1186, 1327 | 121: PF-001, PF-002, PF-003, PF-004, PF-005, PF-006, PF-007, PF-008, PF-009, PF-011, PF-012, PF-013, PF-014, PF-015, PF-016, PF-017, PF-018, PF-019, PF-020, PF-021, PF-024, PF-025, PF-026, PF-028, PF-029, PF-030, PF-031, PF-032, PF-033, PF-034, PF-036, PF-037, PF-038, PF-039, PF-040, PF-041, PF-042, PF-043, PF-044, PF-045, PF-046, PF-047, PF-048, PF-049, PF-050, PF-052, PF-054, PF-055, PF-056, PF-057, PF-058, PF-059, PF-060, PF-061, PF-062, PF-063, PF-064, PF-065, PF-066, PF-067, PF-069, PF-070, PF-071, PF-072, PF-073, PF-075, PF-076, PF-077, PF-078, PF-079, PF-080, PF-081, PF-082, PF-084, PF-086, PF-087, PF-088, PF-090, PF-091, PF-092, PF-093, PF-095, PF-096, PF-097, PF-098, PF-099, PF-106, PF-107, PF-110, PF-111, PF-112, PF-113, PF-114, PF-115, PF-116, PF-117, PF-118, PF-119, PF-120, PF-121, PF-123, PF-124, PF-125, PF-126, PF-127, PF-128, PF-129, PF-130, PF-131, PF-132, PF-133, PF-134, PF-135, PF-136, PF-137, PF-138, PF-139, PF-140, PF-141, PF-142, PF-143 | layer 0, PF-001 | PM-01 | OD-5 (29), OPEN-322 (8), OA-01 (3), OD-1 (3), OPEN-314 (3) | No ADR of the plan: an owner reading that would be written into the operating model or change management [VERIFY which file]. Sits beside ADR-006. Not dependent on ADR-021. PA-016, PA-017 and PA-018 depend on its answer. |
| PA-006 | Does the app store files on the server, in which bucket layout, with which read rule and delete rule? | (a) private Supabase Storage buckets with policies that call `private.can_read` and short-lived signed reads (PF-009, PF-044) - reuses the one predicate, adds a storage surface, backup scope and CSP entry; (b) device-only images that never reach the server (PF-052, PF-077) - no storage, no sharing across devices; (c) no files in the product - nothing to decide, drops PF-009 and PF-044. | ADR-009 lines 46-47 (private files only through a permission-checked request; no V1-eligible feature needs files); `data-model.md` line 1810 (D-418, no file storage); ADR-016, EN-5; ADR-020 (backup scope); QG-05.; competitor research (`competitor-research.md` lines as cited in the entry): PF-009 lines 191, 326; PF-035 lines 189, 373 | 8: PF-007, PF-009, PF-035, PF-044, PF-082, PF-097, PF-140, PF-141 | layer 0, PF-009 | PM-01 | OD-5 (4), OA-01 (2), OD-1 (2), OPEN-322 (1) | Sits beside ADR-009 (extends its Files clause) and ADR-020. Depends on ADR-021 for the personal-data basis of photos and on PA-008 (CSP).  |
| PA-007 | Where does code run that SQL cannot do (imports, webhooks, provider calls, auth-user deletion, scheduled sends) and how are its secrets held? | (a) SQL functions only, plus a scheduled database job where the plan allows it (availability of `pg_cron` is [VERIFY]) - no new runtime, limited to what SQL can do; (b) Supabase Edge Functions with project secrets (PF-082, PF-087, PF-088, PF-092 name them) - matches ADR-006 only where SQL cannot, adds a deploy path and secret store; (c) a separate worker host - most flexible, a new origin (PA-008) and a new deploy target. | ADR-006 line 31; ADR-015 line 30 (no server function deployed for a disabled feature); QG-12; ADR-019 (deploy after CI); ADR-017 (tests). No server function exists today.; competitor research (`competitor-research.md` lines as cited in the entry): PF-001 lines 169, 289, 1187, 1328; PF-082 lines 1205, 1255 | 11: PF-001, PF-007, PF-069, PF-072, PF-082, PF-087, PF-088, PF-090, PF-092, PF-128, PF-129 | layer 0, PF-001 | PM-01 | OD-5 (3), OD-2 (3), OA-06 (3), OPEN-314 (1), OA-01 (1) | Sits beside ADR-006 (extends its Edge Function clause) and ADR-015. Not dependent on ADR-021. PA-003, PA-009 and PA-013 depend on it. |
| PA-008 | Under which rule may a provider origin be added: every call behind a server function, or an allow-listed origin in the client? | (a) the client never contacts a provider, only a server function does, so EN-5 stays as it is - one door, needs PA-007; (b) an allow-list of origins, one ADR per origin and a content-security-policy entry - direct calls, each origin argued separately; (c) no outside origin at all, so affected entries are dropped or kept on-device - no ADR, smaller product. | EN-5 (`domains.md` line 243, one network door); `domains.md` line 161 (no other runtime origin); QG-08; QG-12; ADR-016; 16 entries name an origin as the base case, 9 as a variant (S25 script).; competitor research (`competitor-research.md` lines as cited in the entry): PF-001 lines 169, 289, 1187, 1328; PF-036 lines 198, 371, 575, 1201 | 32: PF-001, PF-003, PF-007, PF-013, PF-015, PF-029, PF-036, PF-049, PF-055, PF-058, PF-072, PF-076, PF-081, PF-082, PF-085, PF-086, PF-087, PF-089, PF-090, PF-091, PF-092, PF-096, PF-103, PF-110, PF-135, PF-137, PF-138, PF-139, PF-140, PF-141, PF-142, PF-143 | layer 0, PF-001 | PM-01 | OD-5 (6), OPEN-322 (2), OPEN-312 (1), OPEN-314 (1), OD-2 (1) | Sits beside ADR-016 and ADR-021 (both named in `domains.md` line 161); would amend that line if (b). Depends on PA-007 for (a); ADR-021 lists processors, so providers that receive personal data depend on it. |
| PA-009 | How is a reminder, scheduled message or digest delivered and what triggers it? | (a) email through the existing SMTP sender, triggered by a scheduled database job and a server function - reuses ADR-008, needs PA-007; (b) opt-in web push for installed apps with a signing library and a service-worker handler - instant, iPhone only after install, and no feature may depend on it; (c) in-app prompts when the app opens (PF-130) - no new infrastructure, no unprompted reminder; (d) none. | ADR-002 lines 48-49 (email first, no feature may depend on push); ADR-008; QG-05 (no journal content in a message); F-009 is conditional and has no table.; competitor research (`competitor-research.md` lines as cited in the entry): PF-047 lines 1208, 1257, 1476, 1536; PF-080 lines 577, 651, 652 | 7: PF-047, PF-080, PF-087, PF-092, PF-103, PF-128, PF-129 | layer 0, PF-047 | PM-01 | OD-2 (3), OA-06 (3), OD-5 (2), OA-01 (1), OD-1 (1) | Sits beside ADR-002 and ADR-008. Depends on PA-007. Not dependent on ADR-021 unless the message carries personal data (PF-129). |
| PA-010 | How does a new data kind or a new kind of relationship (specialist, friend, circle) enter the single authorization predicate? | (a) add a category to the constant and to every journal table - one predicate, a migration per table; (b) an owner-only class with no trainer path, so no grant is needed (PF-043, PF-047 propose it first) - no predicate change, no sharing; (c) a `kind` column on `consent_relationships` (PF-076, PF-078) - one table, the grant model grows; (d) separate relationship tables per kind (PF-078 alternative, PF-080 circles) - isolated rules, more tables and policies. | ADR-009 lines 37, 57, 96-97 (one predicate `private.can_read`, two categories); ADR-007 (trainer is a position, not a role); `data-model.md` line 192; stop condition 7.2 item 1 (authorization).; competitor research (`competitor-research.md` lines as cited in the entry): PF-027 lines 211, 349, 1196, 1250; PF-031 lines 1195, 1269 | 24: PF-017, PF-025, PF-027, PF-030, PF-031, PF-041, PF-043, PF-044, PF-045, PF-046, PF-047, PF-048, PF-050, PF-059, PF-066, PF-076, PF-078, PF-080, PF-081, PF-084, PF-098, PF-108, PF-127, PF-130 | layer 0, PF-027 | PM-01 | OD-5 (17), OPEN-314 (1), OPEN-325 (1), OPEN-318 (1), OPEN-317 (1) | Amends ADR-009 if (a), (c) or (d); sits beside ADR-007. Depends on ADR-021 (Proposed) through PA-012 and feeds PA-002 and PA-020. |
| PA-011 | Is any read or route allowed without a signed-in actor, and in which form? | (a) static signed-out pages with compiled data and no database read (PF-060, PF-083) - no policy change; (b) published-only views readable by the anonymous role (PF-132) - a public read class, contradicts deny by default unless scoped; (c) Supabase anonymous sign-ins so every row still has an owner (PF-096) - one account type kept, a new account state and a CAPTCHA origin; (d) none. | ADR-009 (deny by default); ADR-007 (one account type); QG-13 (anonymous is denied, quoted in PF-060); `domains.md` line 53 (public link exposes only published information); ADR-016 (no analytics on a public page).; competitor research (`competitor-research.md` lines as cited in the entry): PF-081 lines 1200, 1278; PF-084 lines 1466, 1540, 1560 | 8: PF-029, PF-059, PF-060, PF-081, PF-084, PF-096, PF-132, PF-133 | layer 0, PF-081 | PM-07 | OD-5 (4) | Amends ADR-009 for (b) and ADR-007 for (c). Not dependent on ADR-021 as such; moderation duty is an owner item. |
| PA-012 | Does Ritm store data the entries call health data, and under which consent basis? | (a) treat it as data concerning health and add explicit-consent flows - safest, more flows; (b) treat it as non-health data - ADR-021 lists this as legal exposure if wrong; (c) keep such data out of the product - removes 18 entries. | ADR-021 (Proposed, owner decision required), lines 14-17 (GDPR Article 9 question "not decided here") and 44 (export and deletion in-app); OD-5; the Facts rule (no invented legal fact); QG-05.; competitor research (`competitor-research.md` lines as cited in the entry): PF-027 lines 211, 349, 1196, 1250; PF-031 lines 1195, 1269 | 18: PF-017, PF-025, PF-027, PF-030, PF-031, PF-041, PF-042, PF-043, PF-044, PF-045, PF-046, PF-047, PF-048, PF-050, PF-063, PF-075, PF-078, PF-082 | layer 0, PF-027 | PM-07 | OD-5 (16), OPEN-314 (1) | This candidate is the open owner decision on ADR-021 itself, not a new ADR; ADR-021 stays Proposed until the owner decides. PA-002, PA-010 and PA-013 depend on it. |
| PA-013 | What is the one rule for deleting a person's rows across domains and the auth user, for what a data export contains, and for how long receipts and pilot events are kept? | (a) one `identity_delete_account` function cascading over every owning domain - one place, grows with each new table; (b) a delete function per domain called in order - each domain owns its rule, ordering must be tested; (c) soft delete with a retention period - recoverable, the period is a legal fact and an OPEN item. | ADR-021 line 44 (in-app export and deletion); stop condition 7.2 item 2 (deletes user data); QG-10; EN-8 (checks foreign keys between tables); OPEN-314 and OD-5.; competitor research (`competitor-research.md` lines as cited in the entry): PF-049 lines 195, 400, 1352; PF-096 lines 1351 | 4: PF-049, PF-087, PF-088, PF-096 | layer 0, PF-049 | PM-01 | OPEN-314 (2), OD-5 (2), OPEN-312 (1) | Sits beside ADR-021 and ADR-007. Depends on ADR-021 (retention and legal basis) and PA-007 (auth-user deletion is a privileged call). |
| PA-014 | Is a native or hybrid shell in scope at all? | (a) stay a PWA and use file import only (PF-036 path A) - no store accounts, no automatic sync; (b) a Capacitor shell with a health plugin, ADR-002 option C (PF-036 path B) - native APIs, store accounts and a second release process; (c) a separate native watch companion (PF-039) - widest reach, a second code base; (d) none. | ADR-002 option C (line 38) and line 50 (Health Connect needs Option C for Android only); ADR-010; ADR-007 (sign-in storage).; competitor research (`competitor-research.md` lines as cited in the entry): PF-036 lines 198, 371, 575, 1201; PF-039 lines 290, 1218, 1350, 1410 | 4: PF-036, PF-039, PF-091, PF-126 | layer 0, PF-036 | PM-04 | none found | Would supersede or amend ADR-002 (platform) if (b) or (c); sits beside ADR-010 and ADR-007. Not dependent on ADR-021 unless health data is read (PA-012). |
| PA-015 | Does more than the workout draft become device-durable, and may finishing a workout be queued? | (a) keep ADR-010 as it is - no change, offline finishing stays unbuilt; (b) extend the pending queue to the finish command (PF-125) - reverses an accepted ADR, needs the OPEN-309 decision; (c) allow a few device-only settings and caches (PF-095 theme, PF-093 cached summary, PF-101 wizard state) - each field is a device store schema change (store is at version 1). | ADR-010 lines 45 and 97 (only the workout draft is device-durable; offline finishing not built); `data-model.md` lines 1811 and 1820 (D-419, D-429); device store schema is a 7.2 item 1 trigger.; competitor research (`competitor-research.md` lines as cited in the entry): PF-036 lines 198, 371, 575, 1201; PF-039 lines 290, 1218, 1350, 1410 | 11: PF-036, PF-039, PF-093, PF-095, PF-100, PF-101, PF-109, PF-116, PF-117, PF-118, PF-125 | layer 0, PF-036 | PM-01 | OPEN-306 (1), OPEN-309 (1) | Amends or supersedes ADR-010 for (b); sits beside ADR-010 for (c). Not dependent on ADR-021. |
| PA-016 | When an entry references a food, recipe, nutrient set or meal slot, does the FoodEntry contract type change once for all of them or once per entry? | (a) one ADR widens FoodEntry for every linked-reference entry - one migration shape, a wide first decision; (b) one ADR per entry, as the marks stand - small steps, repeated reasoning and ordering between ADRs (PF-021 and PF-028 wait on the one of PF-020); (c) leave FoodEntry as it is and keep references in side tables joined by id - no type change, adds tables (PA-017). | `contracts.md` line 177 (`FoodEntry` type); 7.2 item 1 (a model or contract type); QG-24; entries PF-004, PF-011, PF-012, PF-019, PF-020, PF-021, PF-032, PF-067 name the FoodEntry type in their ADR mark.; competitor research (`competitor-research.md` lines as cited in the entry): PF-004 lines 173, 322, 1198; PF-012 lines 565, 613 | 8: PF-004, PF-011, PF-012, PF-019, PF-020, PF-021, PF-032, PF-067 | layer 0, PF-004 | PM-03 | OPEN-322 (1), OPEN-302 (1) | Sits beside ADR-006 and ADR-012; depends on PA-005 (granularity) and PA-004 (recipe and slot ownership). |
| PA-017 | Does each additive food table or view get its own ADR for its row shape, or does one ADR fix the pattern that later entries cite? | (a) one ADR per entry (20 entries today), as rule A marks stand - exact, most ADRs; (b) one food additive-table ADR stating the pattern (own type, `client_id`, row-level security, command with operation id) and each entry cites it as rule B - fewer ADRs, reviewer must still check each shape; (c) follow whatever the owner answers under PA-005. | `contracts.md` lines 230-239 (each table has its own type) and line 190 (energy-only `DayTotals`); ADR-006 line 39; ADR-009 line 57 (`client_id` on every journal table); ADR-010 (idempotent commands); ADR-012 (SQL constraints); QG-24.; competitor research (`competitor-research.md` lines as cited in the entry): PF-002 lines 170, 320, 1186, 1327; PF-005 lines 174, 324, 1332 | 20: PF-002, PF-005, PF-008, PF-016, PF-021, PF-026, PF-028, PF-032, PF-033, PF-038, PF-040, PF-042, PF-052, PF-054, PF-065, PF-067, PF-095, PF-113, PF-114, PF-115 | layer 0, PF-002 | PM-01 | OPEN-322 (1), OPEN-303 (1) | Sits beside ADR-006, ADR-009, ADR-010 and ADR-012. Depends on PA-005. Not dependent on ADR-021 except goals and targets that may be health-adjacent (PA-012). |
| PA-018 | Does each additive strength, coaching, discovery or transfer table (or a new field on an existing type) get its own ADR, or one per domain? | (a) one ADR per entry, as the marks stand - exact, most ADRs; (b) one ADR per domain stating its table pattern and widening of `SetInput` or `Equipment`, entries cite it - fewer ADRs; (c) follow the PA-005 answer. | `contracts.md` lines 214 (`SetInput`) and 230-239 (strength tables with their own types), as quoted in PF-118 and PF-119; `domains.md` rows 49-54; QG-24; 7.2 item 1.; competitor research (`competitor-research.md` lines as cited in the entry): PF-034 lines 178, 369, 1197, 1333; PF-037 lines 748, 829, 983, 1035 | 8: PF-034, PF-037, PF-052, PF-077, PF-079, PF-118, PF-119, PF-131 | layer 0, PF-034 | PM-01 | OPEN-315 (1) | Sits beside ADR-006, ADR-009, ADR-010 and ADR-022. Depends on PA-005 and, for a new discovery table, on PA-001. Not dependent on ADR-021. |
| PA-019 | Does a booking slot or lead time need a new time model beyond ADR-013? | (a) store a UTC instant plus the IANA zone of the trainer and render in the viewer zone, as ADR-013 does for entries - one rule, recurring availability needs care; (b) store a civil date, time and zone for recurring availability and derive instants - handles daylight changes, a second form; (c) cite ADR-013 unchanged and add no time kind - least work, only valid if the slot is just another entry. | ADR-013 Decision (UTC instants, civil date, IANA zone; "the Temporal API or a library is reconsidered when booking (F-079, deferred) is selected"); 7.2 item 1 in PF-135 and PF-136; ADR-014 (`ro-RO` formatting).; no competitor line cited by the entry text | 2: PF-135, PF-136 | layer 6, PF-135 | PM-10 | none found | Amends ADR-013 for (a) or (b) (it names booking itself); depends on PA-001 (discovery domain) and PA-008 (calendar provider). Not dependent on ADR-021. |
| PA-020 | When a trainer may read a new data kind (goals, water, activity, measurements, weekly summary, pilot views), is it a new consent category or covered by the derived-data clause? | (a) owner-only by default, no trainer path - no authorization change; (b) a new category through PA-010 - explicit consent per kind, a policy change on each table; (c) the ADR-009 derived-data clause: totals and counts computed at request time from rows that pass the predicate - no new category, only for derived values, not raw rows. | ADR-009 line 44 (derived data computed at request time from rows that pass the predicate); ADR-009 lines 96-97; 7.2 item 1 (authorization); the trainer variant is named in the Needs ADR bullet of each listed entry.; competitor research (`competitor-research.md` lines as cited in the entry): PF-051 lines 212, 356, 1335, 1379; PF-052 lines 576, 645 | 7: PF-026, PF-040, PF-050, PF-051, PF-052, PF-098, PF-099 | layer 0, PF-051 | PM-01 | OD-5 (3), OPEN-312 (1), OPEN-321 (1), OPEN-316 (1), OPEN-304 (1) | Sits beside ADR-009; depends on PA-010. Depends on ADR-021 through PA-012 for health-adjacent kinds. |
| PA-021 | How is a constraint or event-type migration handled when existing rows may break it? | (a) treat it as additive and cite ADR-012 when no existing row breaks the bound, checked before the migration - cheapest, the check is manual; (b) a separate ADR when existing rows break the bound (not additive, stop conditions 7.2 item 1 and 2) - safest, slower; (c) never tighten a stored bound, validate only in the client - conflicts with ADR-012 (SQL constraints, no silent clamping). | QG-10 (forward-only, applied migration never edited); ADR-012; ADR-016 (pilot event types); ADR-019 (forward-only migrations); 7.2 items 1 and 2; PF-106 and PF-107 length bound is OPEN-401; PF-099 widens the pilot event type.; competitor research (`competitor-research.md` lines as cited in the entry): PF-020 lines 1188, 1471, 1518; PF-088 lines 753, 846 | 5: PF-020, PF-088, PF-099, PF-106, PF-107 | layer 0, PF-099 | PM-01 | OD-5 (2), OPEN-304 (2), OPEN-401 (2), OPEN-314 (1), OPEN-312 (1) | Sits beside ADR-012, ADR-016 and ADR-019. Not dependent on ADR-021 except retention of pilot events (PA-013). |
| PA-022 | Where do generated meal plans and imported recipe content come from, under which rule and licence, and is a generator a new model type? | (a) a pure function in `food/model` over typed inputs, no stored content - no import, rules are domain facts and must come from the owner; (b) a SQL function - testable in SQL tests, harder to change; (c) a content import from a licensed source through a server job (PA-007) with a review step - largest, licence and rights unknown; (d) no generator, user-built plans only (PF-057) - no ADR. | The Facts rule and 7.2 item 4 (a recipe, nutrition or licence fact is never invented, it becomes an OPEN item); `domains.md` Derived values; ADR-006 line 31; entries PF-061, PF-062, PF-069, PF-070, PF-075.; competitor research (`competitor-research.md` lines as cited in the entry): PF-069 lines 1199, 1210, 1338; PF-061 lines 744, 974, 989 | 5: PF-061, PF-062, PF-069, PF-070, PF-075 | layer 1, PF-069 | PM-05 | OD-5 (1) | Sits beside ADR-006 and ADR-022. Depends on PA-004, PA-003 and PA-007. Depends on ADR-021 for PF-075 (OD-5). |

Milestone column (filled in S27): the earliest milestone that holds an entry of the candidate, so the decision is due
before that milestone starts; the script of the Milestones section computes it as the lowest milestone over the PF
entries in the candidate row.

### Coverage

The coverage test reads the PF ids of the "PF entries that need it" column of the table above (not another list). Two sources give candidates. (a) The 15 early decisions of S25, one candidate each. (b) The entries whose Needs ADR bullet
says it creates an ADR (99 entries; the script counts a bullet that starts "yes" and does not start "yes, cites" as
creates, the rule of the S25 script) but whose trigger no early decision covers. PA-005 (the policy for contract
types) is an owner reading that decides how many ADRs the plan needs, so it is not counted as covering an entry: an entry
counts as covered when it is in the list of any other candidate. 87 of the 99 are covered by an early decision other
than PA-005; 12 are not. Those 12 are grouped by trigger kind below into extra candidates; three more extras come from
variants that an entry's bullet names after its base-case mark (a trainer read, a migration over existing rows, a
generator), which are the other triggers of 7.2 item 1 that the early decisions leave to the entries.

| PA | Trigger kind (7.2 item 1) | Entries not covered by any early decision | Entries in the candidate |
| --- | --- | --- | --- |
| PA-016 | model or contract type: FoodEntry widened | PF-019, PF-021 | 8 |
| PA-017 | model or contract type: row shape of an additive food table, view or command | PF-002, PF-021, PF-026, PF-028, PF-033, PF-040, PF-113, PF-114, PF-115 | 20 |
| PA-018 | model or contract type: row shape of a table in another domain, or a new field on an existing type | PF-034 | 8 |
| PA-019 | model or contract type: the time model of booking | PF-136 | 2 |
| PA-020 | authorization: a trainer reads an additive or derived data kind (variant) | none (variant only) | 7 |
| PA-021 | migration that is not additive: constraint or event type over existing rows (variant) | none (variant only) | 5 |
| PA-022 | model type: a generator, and a content import with licence terms (variant) | none (variant only) | 5 |

The other trigger kinds of 7.2 item 1 are covered by early decisions: a new runtime origin or network boundary by
PA-008, authentication or authorization by PA-010 and PA-011, the device store schema by PA-015, a new domain by PA-001
and PA-002. Coverage result: all 99 "creates" entries map to at least one candidate when PA-005 is left out, and to at
least one when it is counted; the list of unmapped entries is empty. Of the 22 "cites" entries, 13 name an existing ADR
in the cite clause (before the "rule B" parenthesis) and 9 cite only the ADR that another entry creates; each of these 9
resolves to the candidate of that entry (script output), so none is unresolved, but they name no existing ADR yet. Two of
the 13 (PF-123, PF-124) also cite "the ADR that the routine entity creates", the routine entity being a register feature
(F-010, `docs/flow-02/feature-register.md` line 20) with no PF entry and so no candidate here [VERIFY whether a package
for it exists].

### Cites summary

The existing ADR named in the cite clause of each of the 22 "cites" entries (the clause before "rule B"; ADRs named
later in a variant, such as ADR-022 in PF-120, are not cites). 4 distinct existing ADRs are named.

| Cited existing ADR | Entries citing it (count) | Entries |
| --- | --- | --- |
| cited ADR-006 (writes through named SQL functions, reads under row-level security) | 10 | PF-003, PF-013, PF-014, PF-024, PF-056, PF-111, PF-120, PF-121, PF-123, PF-124 |
| cited ADR-012 (pure validators and SQL constraints) | 2 | PF-106, PF-107 |
| cited ADR-010 (idempotent commands) | 1 | PF-014 |
| cited ADR-016 (pilot events) | 1 | PF-099 |
| cites a candidate ADR only, none named | 9 | PF-006, PF-018, PF-055, PF-062, PF-064, PF-071, PF-098, PF-112, PF-126 |

The 9 entries that cite a candidate ADR, and the candidates their cited entry belongs to (PA-005 excluded):

| Entry | Cites the ADR of | Candidates |
| --- | --- | --- |
| PF-006, PF-018 | PF-001 | PA-003, PA-007, PA-008 |
| PF-055, PF-112 | PF-004 | PA-004, PA-016 |
| PF-062, PF-064 | PF-057 | PA-001, PA-004 |
| PF-071 | PF-004 and PF-069 | PA-003, PA-004, PA-007, PA-016, PA-022 |
| PF-098 | PF-026 | PA-017, PA-020 |
| PF-126 | PF-036 | PA-008, PA-014, PA-015 |

### Owner questions that block candidates

Sources: the Owner item sentence of the entries' Needs ADR bullets, the "Needs ADR" lines of S25 and the questions Q1 to
Q3 of the S22 overview. "Blocks" lists the candidates whose entries name the item (script) or that the source says wait
for it. No new owner item is invented; where an entry says "an OPEN item" without an id, it stays unnamed here.

| Owner question | Source | Blocks |
| --- | --- | --- |
| Controller identity, legal basis, whether journal data is data concerning health (GDPR Article 9), processors, retention: OD-5, ADR-021 Proposed; the owner gates the pilot with it, not Gate E (`docs/flow-10/owner-decisions.md`) | S25 ED-12, ED-02, ED-10; ADR-021 lines 14-17 | PA-012 is the decision itself. S25 says no schema for body or health entries before it: PA-002, PA-010. Named by entries of PA-001, PA-003, PA-004, PA-006, PA-007, PA-008, PA-009, PA-011, PA-013, PA-020, PA-021, PA-022 |
| Account deletion, export rights, retention: OPEN-314, decided with OD-5 (`docs/flow-10/owner-decisions.md`) | S25 ED-13 | PA-013; named by entries of PA-001, PA-002, PA-007, PA-008, PA-010, PA-012, PA-021 |
| Export file format: OPEN-312 | `docs/flow-10/owner-decisions.md`; PF-049 | PA-013; named by entries of PA-001, PA-008, PA-020, PA-021 |
| Food catalogue provider, usage rights, cost: OPEN-322 (outside the selected scope, `docs/flow-10/owner-decisions.md`) | S25 ED-03; PF-001 | PA-003; named by entries of PA-006, PA-008, PA-016, PA-017 |
| Provider accounts and spending: OA-01 (projects and plan), OA-06 (email account and domain); OD-1 and OD-2 are accepted, the accounts and payment remain owner actions | S22 overview; entries of PF-009, PF-092, PF-128, PF-129 | PA-006, PA-007, PA-009 (both); PA-001 and PA-008 name OA-01 only |
| Does a new type for an additive table need a new ADR, does "contract type" in 7.2 item 1 mean a TypeScript type or any new contract entry (S22 questions Q1 and Q2) | S22 overview; S25 ED-05 | PA-005 decides; PA-016, PA-017 and PA-018 wait for it |
| Is a domain edge alone an ADR trigger (S22 question Q3) | S22 overview; S25 ED-01 | PA-001 |
| Are native apps in scope (PF-039); is offline finishing wanted (OPEN-309) | PF-039 and PF-125 Needs ADR bullets | PA-014; PA-015 |
| Trainer-side disconnect and retention of kept data: OPEN-317, OPEN-318, OPEN-325 | PF-127 Needs ADR bullet | PA-010 |
| Length bound of free text: OPEN-401; whether the private comment option exists: OPEN-323 | PF-106 and PF-107 Needs ADR bullets | PA-021 |
| Whether anonymous use is wanted, who moderates and the legal duty of hosting user content (named without an OPEN id in the entries) | PF-096, PF-081, PF-059 Needs ADR bullets | PA-011 |
| Source and rights of recipe and diet content, nutrition rules: owner items without an id in the entries; a domain fact the Facts rule keeps out of the plan | PF-069, PF-070, PF-075 Needs ADR bullets | PA-022 |

### Script and output (S26)

Run from the repository root with `python3 -I`. It reuses the S25 script (read from the section above), the Needs ADR
bullets and the S24 layers. The extra candidates PA-016 to PA-022 are regular expressions over the Needs ADR bullet,
read against the hits (for example the food pattern keeps only entries whose bullet names a `food_` table or view); the
owner ids are those in the Owner item sentence of the bullet, and the last line checks each of them against a file
outside `docs/research/`.

```python
import re, collections, subprocess
R = '/home/user/RitM/docs/research/'
plan = open(R + 'ritm-implementation-plan.md', encoding='utf-8').read()
blk = plan.split('### Script and output (S25)')[1].split('```python\n')[1].split('\n```')[0]
g = {'__name__': 's25'}
exec(blk, g)                      # reuse the S25 definitions: E (entries), D (ED lists), adr (marks), lay, rev, ALL
E, D, adr, lay, ALL = g['E'], g['D'], g['adr'], g['lay'], g['ALL']
NA = lambda i: E[i]['Needs ADR'][len('- Needs ADR: '):]
def rx(p, pool=ALL, f=NA):
    return [i for i in pool if re.search(p, f(i))]
creates = [i for i in ALL if adr[i] == 'creates']
cites = [i for i in ALL if adr[i] == 'cites']
PA = collections.OrderedDict()
for n in range(1, 16):
    PA['PA-%03d' % n] = list(D['ED-%02d' % n])                       # PA-001..PA-015 = ED-01..ED-15
ruleA = lambda i: 'rule A' in NA(i) or not NA(i).startswith('yes, c')
PA['PA-016'] = rx(r'FoodEntry contract')
PA['PA-017'] = [i for i in creates if 'rule A' in NA(i) and re.search(r'food_[a-z_]+', NA(i))]
PA['PA-018'] = [i for i in creates if 'rule A' in NA(i) and re.search(r'\b(strength|coaching|discovery|transfer|identity|consent)_[a-z_]+|SetInput', NA(i))]
PA['PA-019'] = rx(r'time model|ADR-013')
PA['PA-020'] = rx(r'trainer')
PA['PA-021'] = rx(r'not additive|existing rows break|non-additive|forward-only migration|length bound')
PA['PA-022'] = rx(r'generator|content import|import job')
EXTRA = ['PA-%03d' % n for n in range(16, 23)]
covered_by_ed = set().union(*[set(PA['PA-%03d' % n]) for n in range(1, 16) if n != 5])
uncovered = [i for i in creates if i not in covered_by_ed]
def pas_of(i, skip5=True):
    return [k for k, v in PA.items() if i in v and not (skip5 and k == 'PA-005')]
unmapped = [i for i in creates if not pas_of(i)]
unmapped_with5 = [i for i in creates if not pas_of(i, False)]
def first_layer(v):
    m = min(lay[i] for i in v); return m, sorted(i for i in v if lay[i] == m)[0]
def cite_clause(i):                                # ADR ids named in the cite clause, before the "(rule B" parenthesis
    return sorted(set(re.findall(r'ADR-\d{3}', NA(i).split('(rule B')[0])))
def cite_pf(i):                                    # PF entries whose ADR the entry cites
    return sorted(set(re.findall(r'PF-\d{3}', NA(i).split('(rule B')[0])))
direct = [i for i in cites if cite_clause(i)]
viapa = [i for i in cites if not cite_clause(i)]
cite_count = collections.Counter(a for i in cites for a in cite_clause(i))
def owner_ids(v):
    c = collections.Counter()
    for i in v:
        t = NA(i); t = t.split('Owner item', 1)[1] if 'Owner item' in t else ''
        for x in set(re.findall(r'\b(?:OD-\d+|OPEN-\d+|OA-\d+)\b', t)): c[x] += 1
    return c
def chapter_lines(i):
    p = E[i].get('Plain explanation', '')
    return sorted({int(x) for m in re.findall(r'lines? ([\d][\d, and]*)', p) for x in re.findall(r'\d+', m)})
if __name__ == '__main__':
    print('entries', len(ALL), 'creates', len(creates), 'cites', len(cites), 'no', len([i for i in ALL if adr[i] == 'no']))
    print('candidates', len(PA), 'from ED', 15, 'extra', len(EXTRA))
    for k, v in PA.items():
        L, e = first_layer(v)
        print(k, len(v), 'layer', L, e, 'entries', ' '.join(x[3:] for x in v))
    print('creates covered by a candidate other than PA-005:', len(creates) - len(unmapped), 'unmapped:', unmapped)
    print('creates covered when PA-005 counts too:', len(creates) - len(unmapped_with5), 'unmapped:', unmapped_with5)
    print('creates covered by an ED candidate other than PA-005:', len([i for i in creates if i in covered_by_ed]),
          'not covered by any ED (need an extra candidate):', len(uncovered))
    for i in uncovered: print('  ', i, 'layer', lay[i], '->', ' '.join(pas_of(i)))
    print('creates by number of candidates (PA-005 excluded):', sorted(collections.Counter(len(pas_of(i)) for i in creates).items()))
    print('cites entries', len(cites), 'name an existing ADR in the cite clause', len(direct), 'cite a candidate ADR only', len(viapa))
    for a, c in sorted(cite_count.items()): print('  cited', a, 'by', c, 'entries:', ' '.join(i[3:] for i in direct if a in cite_clause(i)))
    print('distinct existing ADRs cited', len(cite_count))
    for i in viapa:
        print('  ', i, 'cites ADR of', ' '.join(cite_pf(i)), '-> candidates', ' '.join(sorted({p for f in cite_pf(i) for p in pas_of(f)})))
    print('cites entries with no existing ADR and no PF named:', [i for i in viapa if not cite_pf(i)])
    print('cites entries naming the routine entity (F-010) ADR:', [i for i in cites if 'F-010' in NA(i)])
    oi = set().union(*[set(owner_ids(v)) for v in PA.values()])
    miss = [x for x in sorted(oi) if not subprocess.run(['grep', '-rqE', r'\b' + x + r'\b', '/home/user/RitM/docs', '/home/user/RitM/src', '/home/user/RitM/supabase', '--exclude-dir=research']).returncode == 0]
    print('owner ids used', len(oi), 'not found outside docs/research:', miss)
    # coverage read back from the rows of the final candidate table (column "PF entries that need it")
    sec = plan.split('## ADR candidates (S26)')[1]
    tab = sec.split('### Candidate table')[1].split('### Coverage')[0]
    TBL = {}
    for l in tab.split('\n'):
        if l.startswith('| PA-'):
            c = [x.strip() for x in l.strip().strip('|').split(' | ')]
            assert len(c) == 9, (c[0], len(c))
            TBL[c[0]] = (int(c[4].split(':')[0]), set(re.findall(r'PF-\d{3}', c[4])))
    assert list(TBL) == list(PA), 'table rows differ from the candidates'
    for k, (n, s) in TBL.items(): assert n == len(s) == len(PA[k]) and s == set(PA[k]), (k, n, len(s))
    inrows = set().union(*[s for k, (n, s) in TBL.items()])
    inrows5 = set().union(*[s for k, (n, s) in TBL.items() if k != 'PA-005'])
    print('table rows', len(TBL), 'candidates', sum(1 for k in TBL), 'distinct PF ids in the rows', len(inrows))
    miss = [i for i in creates if i not in inrows]; miss5 = [i for i in creates if i not in inrows5]
    print('creates', len(creates), 'in at least one row', len(creates) - len(miss), 'missing', miss)
    print('creates in at least one row other than PA-005', len(creates) - len(miss5), 'missing', miss5)
    assert not miss and not miss5
    bad = [i for i in cites if not cite_clause(i) and not (cite_pf(i) and all(f in inrows5 for f in cite_pf(i)))]
    print('cites resolved (existing ADR named, or every cited entry is in a row)', len(cites) - len(bad), 'of', len(cites), 'unresolved', bad)
    assert not bad
```

Output of the script:

```text
entries 143 creates 99 cites 22 no 22
candidates 22 from ED 15 extra 7
PA-001 48 layer 0 PF-027 entries 017 025 027 029 030 031 037 041 043 044 045 047 048 049 050 051 052 057 059 060 061 066 073 077 078 079 081 083 084 085 086 087 090 091 120 121 124 132 133 134 135 137 138 139 140 141 142 143
PA-002 12 layer 0 PF-027 entries 017 025 027 030 031 041 043 044 045 047 048 050
PA-003 19 layer 0 PF-001 entries 001 003 006 007 008 010 011 013 016 018 020 035 056 061 069 070 071 097 119
PA-004 31 layer 0 PF-004 entries 004 005 012 032 037 038 046 054 055 056 057 058 059 061 062 063 064 065 066 067 068 069 070 071 073 074 075 076 079 111 131
PA-005 121 layer 0 PF-001 entries 001 002 003 004 005 006 007 008 009 011 012 013 014 015 016 017 018 019 020 021 024 025 026 028 029 030 031 032 033 034 036 037 038 039 040 041 042 043 044 045 046 047 048 049 050 052 054 055 056 057 058 059 060 061 062 063 064 065 066 067 069 070 071 072 073 075 076 077 078 079 080 081 082 084 086 087 088 090 091 092 093 095 096 097 098 099 106 107 110 111 112 113 114 115 116 117 118 119 120 121 123 124 125 126 127 128 129 130 131 132 133 134 135 136 137 138 139 140 141 142 143
PA-006 8 layer 0 PF-009 entries 007 009 035 044 082 097 140 141
PA-007 11 layer 0 PF-001 entries 001 007 069 072 082 087 088 090 092 128 129
PA-008 32 layer 0 PF-001 entries 001 003 007 013 015 029 036 049 055 058 072 076 081 082 085 086 087 089 090 091 092 096 103 110 135 137 138 139 140 141 142 143
PA-009 7 layer 0 PF-047 entries 047 080 087 092 103 128 129
PA-010 24 layer 0 PF-027 entries 017 025 027 030 031 041 043 044 045 046 047 048 050 059 066 076 078 080 081 084 098 108 127 130
PA-011 8 layer 0 PF-081 entries 029 059 060 081 084 096 132 133
PA-012 18 layer 0 PF-027 entries 017 025 027 030 031 041 042 043 044 045 046 047 048 050 063 075 078 082
PA-013 4 layer 0 PF-049 entries 049 087 088 096
PA-014 4 layer 0 PF-036 entries 036 039 091 126
PA-015 11 layer 0 PF-036 entries 036 039 093 095 100 101 109 116 117 118 125
PA-016 8 layer 0 PF-004 entries 004 011 012 019 020 021 032 067
PA-017 20 layer 0 PF-002 entries 002 005 008 016 021 026 028 032 033 038 040 042 052 054 065 067 095 113 114 115
PA-018 8 layer 0 PF-034 entries 034 037 052 077 079 118 119 131
PA-019 2 layer 6 PF-135 entries 135 136
PA-020 7 layer 0 PF-051 entries 026 040 050 051 052 098 099
PA-021 5 layer 0 PF-099 entries 020 088 099 106 107
PA-022 5 layer 1 PF-069 entries 061 062 069 070 075
creates covered by a candidate other than PA-005: 99 unmapped: []
creates covered when PA-005 counts too: 99 unmapped: []
creates covered by an ED candidate other than PA-005: 87 not covered by any ED (need an extra candidate): 12
   PF-002 layer 0 -> PA-017
   PF-019 layer 0 -> PA-016
   PF-021 layer 2 -> PA-016 PA-017
   PF-026 layer 1 -> PA-017 PA-020
   PF-028 layer 2 -> PA-017
   PF-033 layer 2 -> PA-017
   PF-034 layer 0 -> PA-018
   PF-040 layer 3 -> PA-017 PA-020
   PF-113 layer 1 -> PA-017
   PF-114 layer 1 -> PA-017
   PF-115 layer 1 -> PA-017
   PF-136 layer 7 -> PA-019
creates by number of candidates (PA-005 excluded): [(1, 19), (2, 37), (3, 24), (4, 15), (5, 4)]
cites entries 22 name an existing ADR in the cite clause 13 cite a candidate ADR only 9
  cited ADR-006 by 10 entries: 003 013 014 024 056 111 120 121 123 124
  cited ADR-010 by 1 entries: 014
  cited ADR-012 by 2 entries: 106 107
  cited ADR-016 by 1 entries: 099
distinct existing ADRs cited 4
   PF-006 cites ADR of PF-001 -> candidates PA-003 PA-007 PA-008
   PF-018 cites ADR of PF-001 -> candidates PA-003 PA-007 PA-008
   PF-055 cites ADR of PF-004 -> candidates PA-004 PA-016
   PF-062 cites ADR of PF-057 -> candidates PA-001 PA-004
   PF-064 cites ADR of PF-057 -> candidates PA-001 PA-004
   PF-071 cites ADR of PF-004 PF-069 -> candidates PA-003 PA-004 PA-007 PA-016 PA-022
   PF-098 cites ADR of PF-026 -> candidates PA-017 PA-020
   PF-112 cites ADR of PF-004 -> candidates PA-004 PA-016
   PF-126 cites ADR of PF-036 -> candidates PA-008 PA-014 PA-015
cites entries with no existing ADR and no PF named: []
cites entries naming the routine entity (F-010) ADR: ['PF-123', 'PF-124']
owner ids used 22 not found outside docs/research: []
table rows 22 candidates 22 distinct PF ids in the rows 135
creates 99 in at least one row 99 missing []
creates in at least one row other than PA-005 99 missing []
cites resolved (existing ADR named, or every cited entry is in a row) 22 of 22 unresolved []
```

## Milestones (S27)

Step S27 of `goals/ritm-feature-plan.md`. Proposals only: no milestone below is approved and nothing here changes the
approved scope. The PM ids are provisional and unchecked by CI. Every number, id list and assignment comes from the
script at the end of this section, which reads the 143 entries of `docs/research/ritm-feature-proposals.md`, the
layers and hard edges of the S24 section and the candidate table of S26.

### Rule of the section

Every entry gets one starting class from the first rule that matches: (a) the entry is selected or mixed in the scope
column of the proposal table and the table shows it built or partly built: class A, the opening milestone, to be
finished first; (b) its domain is discovery or commerce: class F, deferred domains, last; (c) one of its ADR
candidates is PA-002, PA-010, PA-012 or PA-013, or its Needs ADR bullet names OD-5: class E, the health data basis;
(d) one of its candidates is PA-003, PA-006, PA-007, PA-008 or PA-009, or its bullet names OA-01, OA-06, OD-1, OD-2 or
OPEN-322, or it names a provider, account, spend, price or licence: class D, providers, rights and spend; (e) one of
its candidates is PA-011, PA-014, PA-015, PA-020, PA-021 or PA-022, or its bullet names any other owner or OPEN id:
class C, open items and narrow ADRs; (f) it has any other candidate (PA-001, PA-004, PA-016 to PA-019): class B, ADRs
the owner can take; (g) otherwise class N, nothing to decide. PA-005 is the policy question for all entries (S26) and
does not set a class. The classes run A, N, B, C, D, E, F, so the gates that the owner clears most easily come first
and the legal gate OD-5 comes late. The sets of candidates in rules (c) to (e) follow the S26 table "Owner questions
that block candidates": health data and deletion wait on OD-5 and OPEN-314, provider and catalogue candidates on
OPEN-322 and on the provider accounts OA-01 and OA-06, and the open-item candidates on the OPEN items the entries
name.

Dependencies then move entries, never milestones: an entry whose hard need (S24) sits in a later class moves up to
that class, so no dependency points to a later milestone (script-asserted). A class of more than 20 entries is cut in
two at the layer where its running count first reaches half, so the milestones stay readable; the cut keeps layers
together. Milestones are numbered in order of class and part. Entries already in the approved scope that move up are
named in the prerequisites of the milestone that takes them.

Scope column of the summary: "all" when every entry is selected, "partly" when some are selected or mixed, "no" when
none is. A "mixed" entry maps to several register features and only some are selected, so a milestone that holds one
is "partly" even if all its other entries are selected. "Outside" counts entries marked "not selected" or "not in
register"; each needs an owner scope decision (stop condition 7.2 item 7) before it is built.

Owner items are the OD, OPEN and OA ids found in the Needs ADR bullets of the entries (the same source as S26), minus
OD-1 and OD-2, which S26 records as accepted. The ADR candidates column lists the candidates whose earliest milestone
is that milestone; later milestones reuse them. Tests are ids read from `docs/flow-06/test-matrix.md` (the
register-feature sections of the entries, and the cross-cutting rows named in each subsection); quality gates are ids
read from `docs/flow-06/quality-gates.md`. Exit criteria use only repository rules, the entries' own plain
explanations and the ids above; no number is invented.

### Summary

| PM | Name | Purpose | Entries | Effort sum | Layers | Needs ADR candidates (decided before it starts) | Owner items before it starts | In approved scope? |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PM-01 | Finish the approved scope | Complete what the approved V1 scope already selects and the code already part-built. | 19 | 288 | 0 to 1 | PA-001, PA-003, PA-004, PA-005, PA-006, PA-007, PA-008, PA-009, PA-010, PA-013, PA-015, PA-017, PA-018, PA-020, PA-021 | OA-06, OD-5, OPEN-301, OPEN-304, OPEN-305, OPEN-306, OPEN-312, OPEN-314, OPEN-316, OPEN-321, OPEN-323, OPEN-401 | partly (15 selected, 4 mixed, 0 outside) |
| PM-02 | Nothing to decide | Entries with no ADR candidate and no owner item: only the owner scope decision stands before them. | 5 | 87 | 0 to 1 | none new | none new | no (0 selected, 0 mixed, 5 outside) |
| PM-03 | ADRs the owner can take | Entries behind ADR candidates that are architecture questions only; no outside owner item named. | 18 | 707 | 0 to 3 | PA-016 | none new | partly (1 selected, 2 mixed, 15 outside) |
| PM-04 | Open items and narrow ADRs | Entries behind an OPEN item or a narrow ADR (authorization reads, constraints, generators, device store). | 15 | 486 | 0 to 2 | PA-014 | OPEN-302, OPEN-303, OPEN-307, OPEN-309 | no (0 selected, 0 mixed, 15 outside) |
| PM-05 | Providers, rights and spend (first part) | Entries behind a provider, a catalogue source, a provider account, spending or a new outside origin. Layers up to the cut of that class. | 21 | 774 | 0 to 1 | PA-022 | OA-01, OPEN-315, OPEN-322 | partly (0 selected, 1 mixed, 20 outside) |
| PM-06 | Providers, rights and spend (second part) | Entries behind a provider, a catalogue source, a provider account, spending or a new outside origin. Layers beyond the cut of that class. | 13 | 427 | 2 to 4 | none new | none new | no (0 selected, 0 mixed, 13 outside) |
| PM-07 | Health data basis (first part) | Entries behind OD-5 and the health-data question: body, health, relationship kinds, anonymous use, deletion. Layers up to the cut of that class. | 16 | 936 | 0 to 0 | PA-002, PA-011, PA-012 | none new | partly (1 selected, 0 mixed, 15 outside) |
| PM-08 | Health data basis (second part) | Entries behind OD-5 and the health-data question: body, health, relationship kinds, anonymous use, deletion. Layers beyond the cut of that class. | 15 | 541 | 1 to 4 | none new | OPEN-317, OPEN-318, OPEN-325 | partly (1 selected, 0 mixed, 14 outside) |
| PM-09 | Deferred domains (first part) | Discovery and commerce entries and what only they carry; last because the register defers them. Layers up to the cut of that class. | 15 | 654 | 0 to 5 | none new | none new | partly (0 selected, 1 mixed, 14 outside) |
| PM-10 | Deferred domains (second part) | Discovery and commerce entries and what only they carry; last because the register defers them. Layers beyond the cut of that class. | 6 | 152 | 6 to 8 | PA-019 | none new | no (0 selected, 0 mixed, 6 outside) |
| Total | | | 143 | 5052 | | | | |

Effort: the sums are the S23 scores added up; the scale is relative and a milestone sum is not a time or cost
estimate. PM-01 288 (6 percent). PM-02 87 (2 percent). PM-03 707 (14 percent). PM-04 486 (10 percent). PM-05 774 (15
percent). PM-06 427 (8 percent). PM-07 936 (19 percent). PM-08 541 (11 percent). PM-09 654 (13 percent). PM-10 152 (3
percent).

### Scope reading

Fully inside the approved scope (every entry selected): none. PM-01 is the milestone the approved scope fills: 15
selected and 4 mixed entries; the part of PF-034, PF-035, PF-049, PF-092 that the register does not select needs an
owner scope decision. Entries that are selected or mixed but sit in a later milestone: PF-011 in PM-05 (moved up by a
hard need); PF-017 in PM-08 (moved up by a hard need); PF-019 in PM-03 (its own class: not built, or behind a gate);
PF-067 in PM-03 (its own class: not built, or behind a gate); PF-078 in PM-07 (its own class: not built, or behind a
gate); PF-079 in PM-03 (its own class: not built, or behind a gate); PF-088 in PM-09 (moved up by a hard need).
Milestones with no selected entry at all, which need a scope decision for every entry: PM-02, PM-04, PM-06, PM-10.
Every other milestone holds at least one entry that needs it. Nothing is approved here; the owner decides scope.

One case to check with the owner: PF-088 (privacy controls, account deletion and membership screen) is mixed and its
register part is selected, but its membership screen reads the entitlement of the PRO entry PF-090, so the S24 hard
edge moves the whole entry to the deferred commerce milestones. Splitting the membership screen from the deletion and
privacy part would return the selected part to an earlier milestone [VERIFY the edge].

### PM-01 Finish the approved scope

Complete what the approved V1 scope already selects and the code already part-built. 19 entries, effort sum 288,
layers 0 to 1 of the S24 graph.

| PF id | Name | Effort | Scope selection |
| --- | --- | --- | --- |
| PF-002 | Food diary with calorie and macro totals | 10 | selected |
| PF-014 | Quick add and multi-day repeat logging | 20 | selected |
| PF-022 | Macro totals and breakdown | 13 | selected |
| PF-034 | Exercise, steps and activity logging | 44 | mixed |
| PF-035 | Workout ideas and videos | 28 | mixed |
| PF-049 | Data export | 17 | mixed |
| PF-076 | Nutritionist or specialist collaboration | 37 | selected |
| PF-092 | Reminders | 52 | mixed |
| PF-099 | Pilot measurement event log | 11 | selected |
| PF-100 | Workout draft recovery | 5 | selected |
| PF-101 | Sheets CSV import | 6 | selected |
| PF-102 | Completed workout calendar | 5 | selected |
| PF-103 | Set-triggered rest timer | 11 | selected |
| PF-104 | Plate breakdown for a target load | 5 | selected |
| PF-105 | Pending coaching invitations | 5 | selected |
| PF-106 | Pinned trainer preparation note | 5 | selected |
| PF-107 | Client comments on workout sessions | 5 | selected |
| PF-108 | Server-side authorization on every protected request | 5 | selected |
| PF-109 | Journal persistence and save confirmation | 4 | selected |

Prerequisites:

- Earlier milestones (hard needs, S24): none; this milestone needs no entry of another milestone.
- ADR candidates decided before it starts (first needed here): PA-001, PA-003, PA-004, PA-005, PA-006, PA-007, PA-008,
  PA-009, PA-010, PA-013, PA-015, PA-017, PA-018, PA-020, PA-021. Already needed by an earlier milestone: none. A
  candidate stays a proposal until the owner or an accepted ADR decides it.
- Owner items named by its entries, first met here: OA-06, OD-5, OPEN-301, OPEN-304, OPEN-305, OPEN-306, OPEN-312,
  OPEN-314, OPEN-316, OPEN-321, OPEN-323, OPEN-401; all named here: OA-06, OD-5, OPEN-301, OPEN-304, OPEN-305,
  OPEN-306, OPEN-312, OPEN-314, OPEN-316, OPEN-321, OPEN-323, OPEN-401. OD-1 and OD-2 are accepted (S26), so they are
  not counted; provider accounts and spending stay owner actions.
- Reading note: the candidates and owner items above come from the Needs ADR marks of the whole entries (S22, S26).
  The built part of these entries rests on accepted ADRs and existing work packages
  (`docs/research/work/ritm-current-state.md`), so a candidate is due before the unbuilt or varied part of an entry,
  not before the built part [VERIFY per entry]. OD-5 gates the pilot, not the build (S26, owner questions table).

Exit criteria:

- Every ADR candidate named above is an accepted ADR or a recorded owner answer, and every owner item above is
  answered, before the first package of the milestone starts.
- Each entry is enabled in `features.ts` only after the owner selected it; until then it is absent from the production
  build (QG-18, T-201).
- The tests below pass in CI stages S1 to S5 and `verify` is green on the head sha of every package pull request
  (CLAUDE.md, Git and merge).
- Behaviour per entry, from its plain explanation, is reachable by a signed-in person in Romanian and covered by a
  test:
    - PF-002 Food diary with calorie and macro totals: A daily diary that adds up what the person ate into a calorie
      total and macro totals (carbohydrate, protein, fat).
    - PF-014 Quick add and multi-day repeat logging: The person quickly adds calories or macros for a meal without
      choosing a food, and can repeat a food over up to 7 days in one go.
    - PF-022 Macro totals and breakdown: The person sees how much carbohydrate, protein and fat they ate, in totals
      and as a breakdown.
    - PF-034 Exercise, steps and activity logging: The person records activities, workouts and steps by hand, and the
      app shows an estimate of the calories those activities burned.
    - PF-035 Workout ideas and videos: The app offers home and gym workout ideas with step-by-step videos, so a person
      who tracks food can also find something to train with.
    - PF-049 Data export: The person exports their own data, for example by emailing the diary and measurement history
      as an Excel file.
    - PF-076 Nutritionist or specialist collaboration: The person picks a nutritionist or specialist inside the app,
      messages them, and receives meal plans, daily activities and video workouts; the specialist sees the person's
      food journal and progress and sends feedback.
    - PF-092 Reminders: The person receives reminders to log their food, and can set their own custom notifications,
      with meal and water reminders.
    - PF-099 Pilot measurement event log: Ritm records on the server, without any journal content, a small event each
      time a measured action happens (for example a first save or a barcode result), so the owner can see during the
      pilot whether the app works for real people.
    - PF-100 Workout draft recovery: If the app is closed, sent to the background or killed in the middle of a
      workout, the same unfinished session comes back at the next open with its sets in order.
    - PF-101 Sheets CSV import: A person who kept their training history in a spreadsheet uploads it as a CSV file,
      says which column is which, checks a preview and imports the past sessions without double entries.
    - PF-102 Completed workout calendar: The person opens a month grid that marks the dates with a completed workout,
      taps a date and opens that session.
    - PF-103 Set-triggered rest timer: When the person marks a set as done, an optional countdown for the rest between
      sets starts, and they can adjust or stop it.
    - PF-104 Plate breakdown for a target load: The person enters a target weight for a barbell lift, confirms the bar
      and the plates they own, and sees which plates go on each side, or that the target cannot be made with those
      plates.
    - PF-105 Pending coaching invitations: A trainer who has sent several invitations sees one list of those not yet
      answered, with which are still valid and which have expired, and can send a new one.
    - PF-106 Pinned trainer preparation note: The trainer writes a short reminder about a client that only the trainer
      can see, pins it, and removes it when it is done.
    - PF-107 Client comments on workout sessions: After a workout, the client can add a comment, for example to
      explain why they swapped an exercise, and the trainer sees it next to the session.
    - PF-108 Server-side authorization on every protected request: Whatever a screen shows, the server checks every
      read and every write against who is asking and what the owner of the data has agreed to share.
    - PF-109 Journal persistence and save confirmation: A save either is confirmed or can be safely tried again: a
      save that timed out does not create a duplicate entry, and an edit made on out-of-date data is refused instead
      of overwriting newer data.
- Backlog and gaps ledger rows for the milestone change status only with evidence, and the ids stay unique (`pnpm
  docs:check`, `pnpm check:ids`).

Tests (ids from `docs/flow-06/test-matrix.md`):

- Register features of the entries that have matrix sections: F-003 (T-010 to T-020); F-004 (T-021 to T-026); F-006
  (T-027 to T-029); F-007 (T-030 to T-033); F-008 (T-034 to T-037); F-013 (T-038 to T-043); F-014 (T-044 to T-057);
  F-017 (T-058 to T-065); F-018 (T-066 to T-074); F-019 (T-075 to T-082); F-020 (T-083 to T-093); F-021 (T-094 to
  T-099); F-022 (T-100 to T-108); F-023 (T-109 to T-120); F-032 (T-121 to T-125); F-033 (T-126 to T-130); F-045 (T-131
  to T-136); F-048 (T-137 to T-140); F-051 (T-141 to T-152); F-056 (T-153 to T-155); F-060 (T-156 to T-161); F-067
  (T-162 to T-165); F-068 (T-166 to T-169); F-069 (T-170 to T-173).
- Marked blocked in the matrix: T-088 (OPEN-305), T-159 (OPEN-312), T-160 (OPEN-312), T-163 (OPEN-305); they run only
  after the owner item is answered.
- Authorization and storage, always: T-010, T-013, T-017, T-018, T-020 (QG-13); migrations T-203, T-204; log marker
  scan T-181; index check T-199.
- Interface, always: T-191, T-194, T-195, T-196, T-197, T-198 (accessibility, responsive, theme); T-216 (Romanian
  formatting).
- Network and secrets: T-176, T-178, T-180, T-177, T-186 (one network door, CSP origins, no telemetry package, no
  secret in `src/` or `dist/`, fixed search path).
- Device store: T-202, T-244 (schema upgrade keeps a draft; a pending command survives a reload).
- Deletion and export: T-189, T-190, T-227 (the matrix marks T-189 and T-190 blocked by OD-5).
- Authorization changes: T-187, T-224 (denied and not-found look alike; a self-registered trainer reads nothing
  unshared).
- New tests needed: SQL tests (stage S3) for each new table, function and policy set; unit tests (S1) for each new
  model file; find-it tests (S2) for each new screen.

Quality gates (`docs/flow-06/quality-gates.md`):

- QG-03: domain boundaries EN-1 to EN-8 hold for each new domain folder and table prefix.
- QG-05: no journal content or personal data in any log; the marker scan stays at zero hits.
- QG-07: every visible string through `t()` with a typed Romanian key, `ro-RO` formatting.
- QG-08: exact pins, licence and telemetry check for each new dependency, no analytics package.
- QG-09: each changed behaviour updates or adds the tests mapped to it in the matrix.
- QG-10: forward-only migrations, an applied file never edited.
- QG-12: no secret in the repository, build output or CI logs.
- QG-13: authorization tests always run and pass; no skip, no quarantine.
- QG-15: typed error values, no silent clamping, every error kind has a message key.
- QG-16: WCAG 2.2 AA as the engineering target on every new route.
- QG-17: every happy path found by role and visible text at phone and desktop width.
- QG-24: a model, data, schema or network change cites or creates an ADR and keeps the matrix in step.
- QG-26: journal reads use an index on the owning client column.

Risk: the largest entry is PF-092 Reminders (effort 52, 18 percent of the milestone); open owner items OA-06, OD-5,
OPEN-301, OPEN-304, OPEN-305, OPEN-306, OPEN-312, OPEN-314, OPEN-316, OPEN-321, OPEN-323, OPEN-401; ADR candidates
touching it: 15.

Stop conditions of `docs/flow-07/operating-model.md` 7.2 that the milestone would hit: item 1 (needs an ADR): a new
domain or edge, a new outside origin, a new runtime for server code and its secrets, authorization (a trainer reads a
new data kind), authorization (the one predicate), the device store schema; and the contract-type questions of the
other candidates; item 2 (deletes or rewrites user data, or a migration over existing rows): PA-013 or PA-021; item 3
(owner item): OA-06, OD-5, OPEN-301, OPEN-304, OPEN-305, OPEN-306, OPEN-312, OPEN-314, OPEN-316, OPEN-321, OPEN-323,
OPEN-401 and provider accounts or spend where named; item 6 only in `auto` mode, item 5 cannot be predicted.
### PM-02 Nothing to decide

Entries with no ADR candidate and no owner item: only the owner scope decision stands before them. 5 entries, effort
sum 87, layers 0 to 1 of the S24 graph.

| PF id | Name | Effort | Scope selection |
| --- | --- | --- | --- |
| PF-023 | Advanced calorie tools (store wording) | 7 | not in register |
| PF-024 | Insights and long-term trend analysis | 36 | not selected |
| PF-053 | Downloadable progress reports | 24 | not selected |
| PF-094 | Web app access | 1 | not in register |
| PF-122 | Estimated one-rep max | 19 | not selected |

Prerequisites:

- Earlier milestones (hard needs, S24): PM-01 (PF-002, PF-034).
- ADR candidates decided before it starts (first needed here): none. Already needed by an earlier milestone: PA-005. A
  candidate stays a proposal until the owner or an accepted ADR decides it.
- Owner items named by its entries, first met here: none; all named here: none. OD-1 and OD-2 are accepted (S26), so
  they are not counted; provider accounts and spending stay owner actions. Scope: the owner decision on every entry
  marked "not selected" or "not in register", 5 of 5 entries; nothing is approved here.

Exit criteria:

- Every ADR candidate named above is an accepted ADR or a recorded owner answer, and every owner item above is
  answered, before the first package of the milestone starts.
- Each entry is enabled in `features.ts` only after the owner selected it; until then it is absent from the production
  build (QG-18, T-201).
- The tests below pass in CI stages S1 to S5 and `verify` is green on the head sha of every package pull request
  (CLAUDE.md, Git and merge).
- Behaviour per entry, from its plain explanation, is reachable by a signed-in person in Romanian and covered by a
  test:
    - PF-023 Advanced calorie tools (store wording): The store text of one app promises extra calorie tools, with no
      feature named.
    - PF-024 Insights and long-term trend analysis: The person sees patterns and long-term trends in what they eat
      over time.
    - PF-053 Downloadable progress reports: The person downloads a progress report to keep or share.
    - PF-094 Web app access: The person uses the app in a web browser on a computer, to log from there.
    - PF-122 Estimated one-rep max: Next to the real sets, the app can show an estimated one-rep max, clearly labelled
      as an estimate.
- Backlog and gaps ledger rows for the milestone change status only with evidence, and the ids stay unique (`pnpm
  docs:check`, `pnpm check:ids`).

Tests (ids from `docs/flow-06/test-matrix.md`):

- Authorization and storage, always: T-010, T-013, T-017, T-018, T-020 (QG-13); migrations T-203, T-204; log marker
  scan T-181; index check T-199.
- Interface, always: T-191, T-194, T-195, T-196, T-197, T-198 (accessibility, responsive, theme); T-216 (Romanian
  formatting).
- Scope: T-201 (a disabled feature is absent from the bundle).
- New tests needed: SQL tests (stage S3) for each new table, function and policy set; unit tests (S1) for each new
  model file; find-it tests (S2) for each new screen. Entries with no selected register feature in the matrix have no
  T id yet: PF-023, PF-024, PF-053, PF-094, PF-122.

Quality gates (`docs/flow-06/quality-gates.md`):

- QG-05: no journal content or personal data in any log; the marker scan stays at zero hits.
- QG-07: every visible string through `t()` with a typed Romanian key, `ro-RO` formatting.
- QG-09: each changed behaviour updates or adds the tests mapped to it in the matrix.
- QG-10: forward-only migrations, an applied file never edited.
- QG-13: authorization tests always run and pass; no skip, no quarantine.
- QG-15: typed error values, no silent clamping, every error kind has a message key.
- QG-16: WCAG 2.2 AA as the engineering target on every new route.
- QG-17: every happy path found by role and visible text at phone and desktop width.
- QG-18: a feature not enabled in `features.ts` is absent from the build.
- QG-24: a model, data, schema or network change cites or creates an ADR and keeps the matrix in step.
- QG-26: journal reads use an index on the owning client column.

Risk: the largest entry is PF-024 Insights and long-term trend analysis (effort 36, 41 percent of the milestone); no
owner item is named; ADR candidates touching it: 1.

Stop conditions of `docs/flow-07/operating-model.md` 7.2 that the milestone would hit: item 1 (needs an ADR): only the
contract-type questions of the candidates named above; item 3 (owner item): none named by the entries; item 7 (outside
the approved scope): 5 entries; item 6 only in `auto` mode, item 5 cannot be predicted.
### PM-03 ADRs the owner can take

Entries behind ADR candidates that are architecture questions only; no outside owner item named. 18 entries, effort
sum 707, layers 0 to 3 of the S24 graph.

| PF id | Name | Effort | Scope selection |
| --- | --- | --- | --- |
| PF-004 | Custom foods and recipes creation | 69 | not selected |
| PF-005 | Saved (custom) meals | 51 | not selected |
| PF-019 | Nutrient analysis and in-depth food analysis | 46 | selected |
| PF-037 | Training schedule inputs and in-week overrides | 53 | not selected |
| PF-038 | Carb-first fuel top-ups | 44 | not in register |
| PF-054 | Grocery list from diary or plan | 63 | not in register |
| PF-057 | User-built weekly meal plan with drafts | 56 | not selected |
| PF-064 | Plan review and meal swapping | 25 | not in register |
| PF-065 | Batch-prep plan (Prep Session) | 42 | not in register |
| PF-067 | Recipes with calories and macros per portion | 29 | mixed |
| PF-068 | Kitchen Mode (step-by-step cooking view) | 25 | not in register |
| PF-073 | Recipe and grocery list sharing | 39 | not selected |
| PF-074 | Meal Prep Mode and Diet Preference | 7 | not in register |
| PF-079 | Specialist plan export | 53 | mixed |
| PF-113 | Save a measured household serving for one food | 27 | not selected |
| PF-114 | Scheduled food suggestions | 44 | not selected |
| PF-120 | Undo a workout import batch | 10 | not selected |
| PF-123 | Previous set reference by routine | 24 | not selected |

Prerequisites:

- Earlier milestones (hard needs, S24): PM-01 (PF-002, PF-034, PF-101).
- ADR candidates decided before it starts (first needed here): PA-016. Already needed by an earlier milestone: PA-001,
  PA-004, PA-005, PA-017, PA-018. A candidate stays a proposal until the owner or an accepted ADR decides it.
- Owner items named by its entries, first met here: none; all named here: none. OD-1 and OD-2 are accepted (S26), so
  they are not counted; provider accounts and spending stay owner actions. Scope: the owner decision on every entry
  marked "not selected" or "not in register", 15 of 18 entries; nothing is approved here.
- Moved up by a hard need (the dependent moves, never the dependency): PF-123 (needs PF-037).

Exit criteria:

- Every ADR candidate named above is an accepted ADR or a recorded owner answer, and every owner item above is
  answered, before the first package of the milestone starts.
- Each entry is enabled in `features.ts` only after the owner selected it; until then it is absent from the production
  build (QG-18, T-201).
- The tests below pass in CI stages S1 to S5 and `verify` is green on the head sha of every package pull request
  (CLAUDE.md, Git and merge).
- Behaviour per entry, from its plain explanation, is reachable by a signed-in person in Romanian and covered by a
  test:
    - PF-004 Custom foods and recipes creation: The person creates their own foods and recipes, and the app works out
      the values per serving, so home dishes can be logged again later.
    - PF-005 Saved (custom) meals: The person saves a whole meal once and adds it to a later day in one step.
    - PF-019 Nutrient analysis and in-depth food analysis: The person gets a deeper look at what they eat, for example
      fibre, sugar, salt and saturated fat compared with recommendations.
    - PF-037 Training schedule inputs and in-week overrides: The person sets which days are hard, easy or rest, and
      can move, retime, skip or change the intensity of a session during the week; the day's screen and meals then
      reorder to follow.
    - PF-038 Carb-first fuel top-ups: When a training session moves, the app suggests extra carbohydrate-first
      top-ups, up to 3 a week.
    - PF-054 Grocery list from diary or plan: A shopping list is built from the diary or the meal plan, combined
      across recipes and, in one app, grouped by store section.
    - PF-057 User-built weekly meal plan with drafts: The person builds their own Monday to Sunday plan from their own
      meals and recipes, can assign one meal to several days and save drafts.
    - PF-064 Plan review and meal swapping: The person reviews the planned meals and swaps a dish for a replacement
      before accepting the week; swapping stays open until shopping, prep or logging starts.
    - PF-065 Batch-prep plan (Prep Session): The app groups prep steps shared by the week's recipes into one prep
      session and portions batches in whole grams.
    - PF-067 Recipes with calories and macros per portion: Each recipe shows ingredient amounts, steps and calories
      and macros per portion.
    - PF-068 Kitchen Mode (step-by-step cooking view): A cooking view shows one step at a time in large type with the
      screen kept on and timers.
    - PF-073 Recipe and grocery list sharing: The person shares a recipe or a shopping list with someone else.
    - PF-074 Meal Prep Mode and Diet Preference: A help text lists Meal Prep Mode and Diet Preference as extras.
    - PF-079 Specialist plan export: A specialist exports meal plans as PDF or Word, or sends them by email, and
      delivers plans, daily activities and video workouts to clients through the in-app chat.
    - PF-113 Save a measured household serving for one food: The person weighs a scoop or a slice once, names it, and
      from then on logs that serving by name instead of weighing again.
    - PF-114 Scheduled food suggestions: Meals the person eats on a routine appear as suggestions on the due day, and
      they confirm, edit or dismiss each one instead of typing it again.
    - PF-120 Undo a workout import batch: If a spreadsheet import used the wrong column mapping, the person previews
      and removes the records of that import that are still untouched.
    - PF-123 Previous set reference by routine: When the person starts a set, the app shows the previous set from the
      same routine, labelled with the routine and the date, so the reference is not misleading.
- Backlog and gaps ledger rows for the milestone change status only with evidence, and the ids stay unique (`pnpm
  docs:check`, `pnpm check:ids`).

Tests (ids from `docs/flow-06/test-matrix.md`):

- Register features of the entries that have matrix sections: F-014 (T-044 to T-057); F-017 (T-058 to T-065).
- Authorization and storage, always: T-010, T-013, T-017, T-018, T-020 (QG-13); migrations T-203, T-204; log marker
  scan T-181; index check T-199.
- Interface, always: T-191, T-194, T-195, T-196, T-197, T-198 (accessibility, responsive, theme); T-216 (Romanian
  formatting).
- Scope: T-201 (a disabled feature is absent from the bundle).
- New tests needed: SQL tests (stage S3) for each new table, function and policy set; unit tests (S1) for each new
  model file; find-it tests (S2) for each new screen. Entries with no selected register feature in the matrix have no
  T id yet: PF-004, PF-005, PF-037, PF-038, PF-054, PF-057, PF-064, PF-065, PF-068, PF-073, PF-074, PF-079, PF-113,
  PF-114, PF-120, PF-123.

Quality gates (`docs/flow-06/quality-gates.md`):

- QG-03: domain boundaries EN-1 to EN-8 hold for each new domain folder and table prefix.
- QG-05: no journal content or personal data in any log; the marker scan stays at zero hits.
- QG-07: every visible string through `t()` with a typed Romanian key, `ro-RO` formatting.
- QG-09: each changed behaviour updates or adds the tests mapped to it in the matrix.
- QG-10: forward-only migrations, an applied file never edited.
- QG-13: authorization tests always run and pass; no skip, no quarantine.
- QG-15: typed error values, no silent clamping, every error kind has a message key.
- QG-16: WCAG 2.2 AA as the engineering target on every new route.
- QG-17: every happy path found by role and visible text at phone and desktop width.
- QG-18: a feature not enabled in `features.ts` is absent from the build.
- QG-24: a model, data, schema or network change cites or creates an ADR and keeps the matrix in step.
- QG-26: journal reads use an index on the owning client column.

Risk: the largest entry is PF-004 Custom foods and recipes creation (effort 69, 10 percent of the milestone); no owner
item is named; ADR candidates touching it: 6.

Stop conditions of `docs/flow-07/operating-model.md` 7.2 that the milestone would hit: item 1 (needs an ADR): a new
domain or edge; and the contract-type questions of the other candidates; item 3 (owner item): none named by the
entries; item 7 (outside the approved scope): 15 entries; item 6 only in `auto` mode, item 5 cannot be predicted.
### PM-04 Open items and narrow ADRs

Entries behind an OPEN item or a narrow ADR (authorization reads, constraints, generators, device store). 15 entries,
effort sum 486, layers 0 to 2 of the S24 graph.

| PF id | Name | Effort | Scope selection |
| --- | --- | --- | --- |
| PF-012 | Meal category reassignment and entry timestamps | 34 | not selected |
| PF-026 | Personalised calorie and macro goals | 42 | not in register |
| PF-032 | Meal-level calorie and macro targets | 30 | not in register |
| PF-033 | Flexible weekly calorie budget | 39 | not in register |
| PF-039 | Watch, tablet and other device apps | 42 | not selected |
| PF-051 | Progress charts and history graphs | 20 | not in register |
| PF-052 | Weekly summary and recall | 63 | not selected |
| PF-093 | Home-screen widget | 30 | not in register |
| PF-095 | Personalisation (colours, customisable meals) | 39 | not in register |
| PF-115 | Mark a food journal day as reviewed | 34 | not selected |
| PF-116 | Superset grouping | 25 | not selected |
| PF-117 | Mark a set as warm-up | 25 | not selected |
| PF-118 | Record perceived effort on a set | 22 | not selected |
| PF-121 | Reassign exercise history | 22 | not selected |
| PF-125 | Finish a workout without connectivity | 19 | not selected |

Prerequisites:

- Earlier milestones (hard needs, S24): PM-01 (PF-002, PF-034, PF-076, PF-100, PF-108, PF-109).
- ADR candidates decided before it starts (first needed here): PA-014. Already needed by an earlier milestone: PA-001,
  PA-004, PA-005, PA-015, PA-016, PA-017, PA-018, PA-020. A candidate stays a proposal until the owner or an accepted
  ADR decides it.
- Owner items named by its entries, first met here: OPEN-302, OPEN-303, OPEN-307, OPEN-309; all named here: OPEN-302,
  OPEN-303, OPEN-307, OPEN-309. OD-1 and OD-2 are accepted (S26), so they are not counted; provider accounts and
  spending stay owner actions. Scope: the owner decision on every entry marked "not selected" or "not in register", 15
  of 15 entries; nothing is approved here.
- Moved up by a hard need (the dependent moves, never the dependency): PF-032 (needs PF-012, PF-026); PF-033 (needs
  PF-026).

Exit criteria:

- Every ADR candidate named above is an accepted ADR or a recorded owner answer, and every owner item above is
  answered, before the first package of the milestone starts.
- Each entry is enabled in `features.ts` only after the owner selected it; until then it is absent from the production
  build (QG-18, T-201).
- The tests below pass in CI stages S1 to S5 and `verify` is green on the head sha of every package pull request
  (CLAUDE.md, Git and merge).
- Behaviour per entry, from its plain explanation, is reachable by a signed-in person in Romanian and covered by a
  test:
    - PF-012 Meal category reassignment and entry timestamps: The person sees the time of each entry and can move a
      logged meal between breakfast, lunch, dinner and snacks by long-pressing it.
    - PF-026 Personalised calorie and macro goals: The app suggests a daily calorie and macro target from the person's
      profile, for example weight, height, age, activity and goal, and shows progress against it.
    - PF-032 Meal-level calorie and macro targets: The person sets calorie and macro targets per meal, so each meal
      fits the day's macros.
    - PF-033 Flexible weekly calorie budget: The person gets a weekly calorie budget they can move between days.
    - PF-039 Watch, tablet and other device apps: The app also runs on a watch, a tablet or other devices, so the
      person can log on whichever device is at hand.
    - PF-051 Progress charts and history graphs: Charts that show the person's progress toward goals and their history
      over time.
    - PF-052 Weekly summary and recall: The person gets a weekly summary, which they can save as a photo, and a Weekly
      Recall pop-up to look back on the week's habits.
    - PF-093 Home-screen widget: A small panel on the phone's home screen that gives quick access to the app.
    - PF-095 Personalisation (colours, customisable meals): The person can pick the app's colours, customise the meals
      in their food journal and, per the catalogue note, set different goals per day.
    - PF-115 Mark a food journal day as reviewed: A trainer can see whether a client has marked a food day as
      reviewed, so a complete day is told apart from a partial one.
    - PF-116 Superset grouping: The person groups exercises that are done alternately, such as two lifts in turn, and
      the sets keep the order in which they were performed.
    - PF-117 Mark a set as warm-up: The person can label a set as a warm-up, so preparatory sets do not distort
      comparisons between sessions.
    - PF-118 Record perceived effort on a set: After a set, the person can note how hard it felt, and an authorized
      trainer can see it.
    - PF-121 Reassign exercise history: If sets were saved under the wrong exercise, the person previews a correction
      and moves them to the right one, keeping dates, quantities and units.
    - PF-125 Finish a workout without connectivity: If the gym has no signal, the person can finish the workout on the
      phone and sees later when the server has confirmed it.
- Backlog and gaps ledger rows for the milestone change status only with evidence, and the ids stay unique (`pnpm
  docs:check`, `pnpm check:ids`).

Tests (ids from `docs/flow-06/test-matrix.md`):

- Authorization and storage, always: T-010, T-013, T-017, T-018, T-020 (QG-13); migrations T-203, T-204; log marker
  scan T-181; index check T-199.
- Interface, always: T-191, T-194, T-195, T-196, T-197, T-198 (accessibility, responsive, theme); T-216 (Romanian
  formatting).
- Scope: T-201 (a disabled feature is absent from the bundle).
- Device store: T-202, T-244 (schema upgrade keeps a draft; a pending command survives a reload).
- Authorization changes: T-187, T-224 (denied and not-found look alike; a self-registered trainer reads nothing
  unshared).
- New tests needed: SQL tests (stage S3) for each new table, function and policy set; unit tests (S1) for each new
  model file; find-it tests (S2) for each new screen; end-to-end tests (S5) for the multi-step or device flows
  (PF-039). Entries with no selected register feature in the matrix have no T id yet: PF-012, PF-026, PF-032, PF-033,
  PF-039, PF-051, PF-052, PF-093, PF-095, PF-115, PF-116, PF-117, PF-118, PF-121, PF-125.

Quality gates (`docs/flow-06/quality-gates.md`):

- QG-03: domain boundaries EN-1 to EN-8 hold for each new domain folder and table prefix.
- QG-05: no journal content or personal data in any log; the marker scan stays at zero hits.
- QG-07: every visible string through `t()` with a typed Romanian key, `ro-RO` formatting.
- QG-09: each changed behaviour updates or adds the tests mapped to it in the matrix.
- QG-10: forward-only migrations, an applied file never edited.
- QG-13: authorization tests always run and pass; no skip, no quarantine.
- QG-15: typed error values, no silent clamping, every error kind has a message key.
- QG-16: WCAG 2.2 AA as the engineering target on every new route.
- QG-17: every happy path found by role and visible text at phone and desktop width.
- QG-18: a feature not enabled in `features.ts` is absent from the build.
- QG-24: a model, data, schema or network change cites or creates an ADR and keeps the matrix in step.
- QG-26: journal reads use an index on the owning client column.

Risk: the largest entry is PF-052 Weekly summary and recall (effort 63, 13 percent of the milestone); open owner items
OPEN-302, OPEN-303, OPEN-307, OPEN-309; ADR candidates touching it: 9.

Stop conditions of `docs/flow-07/operating-model.md` 7.2 that the milestone would hit: item 1 (needs an ADR): a new
domain or edge, authorization (a trainer reads a new data kind), the device store schema, the platform shell; and the
contract-type questions of the other candidates; item 3 (owner item): OPEN-302, OPEN-303, OPEN-307, OPEN-309 and
provider accounts or spend where named; item 7 (outside the approved scope): 15 entries; item 6 only in `auto` mode,
item 5 cannot be predicted.
### PM-05 Providers, rights and spend (first part)

Entries behind a provider, a catalogue source, a provider account, spending or a new outside origin. Layers up to the
cut of that class. 21 entries, effort sum 774, layers 0 to 1 of the S24 graph.

| PF id | Name | Effort | Scope selection |
| --- | --- | --- | --- |
| PF-001 | Food database and food search | 76 | not selected |
| PF-003 | Barcode scanning | 59 | not selected |
| PF-006 | Nutri-Score display | 29 | not in register |
| PF-008 | Favourites and favourite-food tagging | 24 | not selected |
| PF-010 | Food and nutrition comparison | 24 | not in register |
| PF-011 | Search, previous-meal and manual-entry logging | 26 | mixed |
| PF-013 | Natural-language text meal description logging | 53 | not selected |
| PF-016 | Food ratings | 34 | not in register |
| PF-018 | Verified-foods filter | 27 | not selected |
| PF-020 | Micronutrient tracking | 34 | not in register |
| PF-036 | Health and fitness app and device sync | 85 | not selected |
| PF-055 | Recipe links to any URL | 22 | not selected |
| PF-069 | In-app recipe library | 49 | not in register |
| PF-085 | Ad-free experience | 3 | not in register |
| PF-089 | Priority customer support | 17 | not in register |
| PF-110 | OCR of the nutrition table | 39 | not selected |
| PF-112 | Manual code for a personal food | 27 | not selected |
| PF-119 | Equipment profiles by training location | 53 | not selected |
| PF-126 | Per-activity detail visibility | 25 | not selected |
| PF-128 | Scheduled coaching message | 36 | not selected |
| PF-129 | Daily coaching activity digest | 32 | not selected |

Prerequisites:

- Earlier milestones (hard needs, S24): PM-01 (PF-002, PF-034, PF-035, PF-076, PF-092, PF-108); PM-03 (PF-004,
  PF-019).
- ADR candidates decided before it starts (first needed here): PA-022. Already needed by an earlier milestone: PA-001,
  PA-003, PA-004, PA-005, PA-007, PA-008, PA-009, PA-014, PA-015, PA-016, PA-017, PA-018, PA-021. A candidate stays a
  proposal until the owner or an accepted ADR decides it.
- Owner items named by its entries, first met here: OA-01, OPEN-315, OPEN-322; all named here: OA-01, OA-06, OPEN-315,
  OPEN-322. OD-1 and OD-2 are accepted (S26), so they are not counted; provider accounts and spending stay owner
  actions. Scope: the owner decision on every entry marked "not selected" or "not in register", 20 of 21 entries;
  nothing is approved here.
- Moved up by a hard need (the dependent moves, never the dependency): PF-011 (needs PF-001); PF-126 (needs PF-036).

Exit criteria:

- Every ADR candidate named above is an accepted ADR or a recorded owner answer, and every owner item above is
  answered, before the first package of the milestone starts.
- Each entry is enabled in `features.ts` only after the owner selected it; until then it is absent from the production
  build (QG-18, T-201).
- The tests below pass in CI stages S1 to S5 and `verify` is green on the head sha of every package pull request
  (CLAUDE.md, Git and merge).
- Behaviour per entry, from its plain explanation, is reachable by a signed-in person in Romanian and covered by a
  test:
    - PF-001 Food database and food search: The person types a food name and picks it from a large built-in list
      instead of entering the numbers by hand.
    - PF-003 Barcode scanning: The person points the phone camera at a product barcode and the food is found and
      added, with no typing.
    - PF-006 Nutri-Score display: A food shows a simple quality grade (Nutri-Score) so the person can judge it at a
      glance.
    - PF-008 Favourites and favourite-food tagging: The person marks foods as favourites and tags them so they are
      easy to find again.
    - PF-010 Food and nutrition comparison: The person compares two foods side by side to choose between them.
    - PF-011 Search, previous-meal and manual-entry logging: The person adds a meal by searching foods, picking a
      previous meal, or typing serving size, calories and macros by hand, for breakfast, lunch, dinner or snacks.
    - PF-013 Natural-language text meal description logging: The person describes a meal in plain text and the app
      turns it into entries with an estimate of nutrition, without a photo.
    - PF-016 Food ratings: The person gives a rating to a logged food.
    - PF-018 Verified-foods filter: The person limits the food search to foods marked as verified, so entries are more
      reliable.
    - PF-020 Micronutrient tracking: The person tracks vitamins and minerals as well as macros each day.
    - PF-036 Health and fitness app and device sync: The app imports steps, calories burned and activity from a phone
      health app or a wearable such as Apple Health, Fitbit, Garmin or Health Connect, so activity arrives without
      typing.
    - PF-055 Recipe links to any URL: A saved recipe can link to any web address, not only video, so the person keeps
      the source.
    - PF-069 In-app recipe library: The app provides a library of ready recipes, with counts such as 2K+, 1,500+ or
      2,900+ in different sources, and filters and a cooking mode in one.
    - PF-085 Ad-free experience: The app shows no advertising.
    - PF-089 Priority customer support: Paying members get faster help when they have a problem.
    - PF-110 OCR of the nutrition table: The person photographs the nutrition table on a package and the app reads the
      numbers, then asks them to confirm energy and basis before saving.
    - PF-112 Manual code for a personal food: If the camera cannot read a product the person logs often, they type the
      printed code once and attach it to their own food, so a later scan finds it.
    - PF-119 Equipment profiles by training location: The person saves which equipment they have at home and at the
      gym, and the exercise search shows only what fits the place they are in.
    - PF-126 Per-activity detail visibility: For an imported activity, the person chooses what a trainer may see, for
      example the activity without its exact start time, and previews the trainer's view.
    - PF-128 Scheduled coaching message: The trainer writes one message and chooses when it is sent.
    - PF-129 Daily coaching activity digest: The trainer can opt in to one daily email that says there is something to
      read and links to a signed-in list of clients, instead of opening each client's journal in turn.
- Backlog and gaps ledger rows for the milestone change status only with evidence, and the ids stay unique (`pnpm
  docs:check`, `pnpm check:ids`).

Tests (ids from `docs/flow-06/test-matrix.md`):

- Register features of the entries that have matrix sections: F-014 (T-044 to T-057); F-032 (T-121 to T-125).
- Authorization and storage, always: T-010, T-013, T-017, T-018, T-020 (QG-13); migrations T-203, T-204; log marker
  scan T-181; index check T-199.
- Interface, always: T-191, T-194, T-195, T-196, T-197, T-198 (accessibility, responsive, theme); T-216 (Romanian
  formatting).
- Scope: T-201 (a disabled feature is absent from the bundle).
- Network and secrets: T-176, T-178, T-180, T-177, T-186 (one network door, CSP origins, no telemetry package, no
  secret in `src/` or `dist/`, fixed search path).
- Device store: T-202, T-244 (schema upgrade keeps a draft; a pending command survives a reload).
- New tests needed: SQL tests (stage S3) for each new table, function and policy set; unit tests (S1) for each new
  model file; find-it tests (S2) for each new screen; end-to-end tests (S5) for the multi-step or device flows
  (PF-003, PF-036, PF-110). Entries with no selected register feature in the matrix have no T id yet: PF-001, PF-003,
  PF-006, PF-008, PF-010, PF-013, PF-016, PF-018, PF-020, PF-036, PF-055, PF-069, PF-085, PF-089, PF-110, PF-112,
  PF-119, PF-126, PF-128, PF-129.

Quality gates (`docs/flow-06/quality-gates.md`):

- QG-03: domain boundaries EN-1 to EN-8 hold for each new domain folder and table prefix.
- QG-05: no journal content or personal data in any log; the marker scan stays at zero hits.
- QG-07: every visible string through `t()` with a typed Romanian key, `ro-RO` formatting.
- QG-08: exact pins, licence and telemetry check for each new dependency, no analytics package.
- QG-09: each changed behaviour updates or adds the tests mapped to it in the matrix.
- QG-10: forward-only migrations, an applied file never edited.
- QG-12: no secret in the repository, build output or CI logs.
- QG-13: authorization tests always run and pass; no skip, no quarantine.
- QG-15: typed error values, no silent clamping, every error kind has a message key.
- QG-16: WCAG 2.2 AA as the engineering target on every new route.
- QG-17: every happy path found by role and visible text at phone and desktop width.
- QG-18: a feature not enabled in `features.ts` is absent from the build.
- QG-24: a model, data, schema or network change cites or creates an ADR and keeps the matrix in step.
- QG-26: journal reads use an index on the owning client column.

Risk: the largest entry is PF-036 Health and fitness app and device sync (effort 85, 11 percent of the milestone);
open owner items OA-01, OA-06, OPEN-315, OPEN-322; ADR candidates touching it: 14.

Stop conditions of `docs/flow-07/operating-model.md` 7.2 that the milestone would hit: item 1 (needs an ADR): a new
domain or edge, a new outside origin, a new runtime for server code and its secrets, the device store schema, the
platform shell; and the contract-type questions of the other candidates; item 2 (deletes or rewrites user data, or a
migration over existing rows): PA-013 or PA-021; item 3 (owner item): OA-01, OA-06, OPEN-315, OPEN-322 and provider
accounts or spend where named; item 4 (a domain or legal fact is unknown): PA-022; item 7 (outside the approved
scope): 20 entries; item 6 only in `auto` mode, item 5 cannot be predicted.
### PM-06 Providers, rights and spend (second part)

Entries behind a provider, a catalogue source, a provider account, spending or a new outside origin. Layers beyond the
cut of that class. 13 entries, effort sum 427, layers 2 to 4 of the S24 graph.

| PF id | Name | Effort | Scope selection |
| --- | --- | --- | --- |
| PF-021 | Net carbs mode | 41 | not in register |
| PF-028 | Custom nutrient targets and per-day goals | 27 | not in register |
| PF-040 | Water tracking | 51 | not in register |
| PF-056 | Meal ideas fitting the calorie limit | 32 | not in register |
| PF-061 | Training-aware weekly meal plan | 30 | not in register |
| PF-062 | Selective meal-slot planning | 22 | not in register |
| PF-070 | Goal-based custom meal plans | 29 | not selected |
| PF-071 | Budget and time-friendly meal options | 27 | not in register |
| PF-072 | Grocery app syncing and delivery | 27 | not in register |
| PF-097 | Report a missing or wrong catalog product from a failed scan | 76 | not selected |
| PF-111 | Planned vs performed | 25 | not selected |
| PF-124 | Keep workout changes separate from the routine | 20 | not selected |
| PF-131 | Weekly workout adherence tags | 20 | not selected |

Prerequisites:

- Earlier milestones (hard needs, S24): PM-01 (PF-002, PF-034, PF-076); PM-03 (PF-004, PF-037, PF-054, PF-057, PF-067,
  PF-079); PM-04 (PF-026); PM-05 (PF-001, PF-003, PF-020, PF-069).
- ADR candidates decided before it starts (first needed here): none. Already needed by an earlier milestone: PA-001,
  PA-003, PA-004, PA-005, PA-006, PA-007, PA-008, PA-016, PA-017, PA-018, PA-020, PA-022. A candidate stays a proposal
  until the owner or an accepted ADR decides it.
- Owner items named by its entries, first met here: none; all named here: OPEN-322. OD-1 and OD-2 are accepted (S26),
  so they are not counted; provider accounts and spending stay owner actions. Scope: the owner decision on every entry
  marked "not selected" or "not in register", 13 of 13 entries; nothing is approved here.
- Moved up by a hard need (the dependent moves, never the dependency): PF-021 (needs an entry of a later class);
  PF-028 (needs an entry of a later class); PF-040 (needs PF-028); PF-062 (needs PF-061); PF-111 (needs PF-070);
  PF-124 (needs PF-070); PF-131 (needs PF-070).

Exit criteria:

- Every ADR candidate named above is an accepted ADR or a recorded owner answer, and every owner item above is
  answered, before the first package of the milestone starts.
- Each entry is enabled in `features.ts` only after the owner selected it; until then it is absent from the production
  build (QG-18, T-201).
- The tests below pass in CI stages S1 to S5 and `verify` is green on the head sha of every package pull request
  (CLAUDE.md, Git and merge).
- Behaviour per entry, from its plain explanation, is reachable by a signed-in person in Romanian and covered by a
  test:
    - PF-021 Net carbs mode: A setting shows carbohydrate with fibre and sugar alcohol taken off, so the person tracks
      net carbs.
    - PF-028 Custom nutrient targets and per-day goals: The person sets targets beyond calories, such as protein,
      sodium or fibre, and can set different goals for different days of the week, in grams or percent.
    - PF-040 Water tracking: The person logs how much water they drank, including custom amounts, and one app adds
      reminders.
    - PF-056 Meal ideas fitting the calorie limit: The app suggests meal ideas that fit the person's calorie limit;
      the counts differ between sources, 300+ or 350+.
    - PF-061 Training-aware weekly meal plan: The app generates a week of meals whose size follows hard, easy and rest
      training days, starting from today when joined mid-week.
    - PF-062 Selective meal-slot planning: The person asks the plan to cover only some meals, for example weekday
      lunches and dinners, and can set their own baseline targets.
    - PF-070 Goal-based custom meal plans: The app builds a meal plan for the person's goal, and some versions log the
      planned meals automatically.
    - PF-071 Budget and time-friendly meal options: Meal plan options can be filtered by budget or time to cook.
    - PF-072 Grocery app syncing and delivery: The shopping list can be synced to a grocery app for delivery, in the
      United States only.
    - PF-097 Report a missing or wrong catalog product from a failed scan: When a barcode scan finds nothing, returns
      the wrong food or cannot read the code, the person still saves what they ate: they search another catalog entry
      by name or type the label values.
    - PF-111 Planned vs performed: The trainer sees the planned session and the performed session side by side, so
      skipped or replaced exercises stand out at once.
    - PF-124 Keep workout changes separate from the routine: Temporary changes made during a workout do not overwrite
      the person's saved routine.
    - PF-131 Weekly workout adherence tags: A trainer with several clients can filter those whose planned workouts may
      need a follow-up after the week closes.
- Backlog and gaps ledger rows for the milestone change status only with evidence, and the ids stay unique (`pnpm
  docs:check`, `pnpm check:ids`).

Tests (ids from `docs/flow-06/test-matrix.md`):

- Authorization and storage, always: T-010, T-013, T-017, T-018, T-020 (QG-13); migrations T-203, T-204; log marker
  scan T-181; index check T-199.
- Interface, always: T-191, T-194, T-195, T-196, T-197, T-198 (accessibility, responsive, theme); T-216 (Romanian
  formatting).
- Scope: T-201 (a disabled feature is absent from the bundle).
- Network and secrets: T-176, T-178, T-180, T-177, T-186 (one network door, CSP origins, no telemetry package, no
  secret in `src/` or `dist/`, fixed search path).
- Authorization changes: T-187, T-224 (denied and not-found look alike; a self-registered trainer reads nothing
  unshared).
- New tests needed: SQL tests (stage S3) for each new table, function and policy set; unit tests (S1) for each new
  model file; find-it tests (S2) for each new screen; end-to-end tests (S5) for the multi-step or device flows
  (PF-072, PF-097). Entries with no selected register feature in the matrix have no T id yet: PF-021, PF-028, PF-040,
  PF-056, PF-061, PF-062, PF-070, PF-071, PF-072, PF-097, PF-111, PF-124, PF-131.

Quality gates (`docs/flow-06/quality-gates.md`):

- QG-03: domain boundaries EN-1 to EN-8 hold for each new domain folder and table prefix.
- QG-05: no journal content or personal data in any log; the marker scan stays at zero hits.
- QG-07: every visible string through `t()` with a typed Romanian key, `ro-RO` formatting.
- QG-08: exact pins, licence and telemetry check for each new dependency, no analytics package.
- QG-09: each changed behaviour updates or adds the tests mapped to it in the matrix.
- QG-10: forward-only migrations, an applied file never edited.
- QG-12: no secret in the repository, build output or CI logs.
- QG-13: authorization tests always run and pass; no skip, no quarantine.
- QG-15: typed error values, no silent clamping, every error kind has a message key.
- QG-16: WCAG 2.2 AA as the engineering target on every new route.
- QG-17: every happy path found by role and visible text at phone and desktop width.
- QG-18: a feature not enabled in `features.ts` is absent from the build.
- QG-24: a model, data, schema or network change cites or creates an ADR and keeps the matrix in step.
- QG-26: journal reads use an index on the owning client column.

Risk: the largest entry is PF-097 Report a missing or wrong catalog product from a failed scan (effort 76, 18 percent
of the milestone); open owner items OPEN-322; ADR candidates touching it: 12.

Stop conditions of `docs/flow-07/operating-model.md` 7.2 that the milestone would hit: item 1 (needs an ADR): a new
domain or edge, a new outside origin, a new runtime for server code and its secrets, authorization (a trainer reads a
new data kind); and the contract-type questions of the other candidates; item 3 (owner item): OPEN-322 and provider
accounts or spend where named; item 4 (a domain or legal fact is unknown): PA-022; item 7 (outside the approved
scope): 13 entries; item 6 only in `auto` mode, item 5 cannot be predicted.
### PM-07 Health data basis (first part)

Entries behind OD-5 and the health-data question: body, health, relationship kinds, anonymous use, deletion. Layers up
to the cut of that class. 16 entries, effort sum 936, layers 0 to 0 of the S24 graph.

| PF id | Name | Effort | Scope selection |
| --- | --- | --- | --- |
| PF-009 | Meal photos in the diary | 73 | not selected |
| PF-027 | Body-stat calculators (BMR, BMI, TDEE and related) | 24 | not in register |
| PF-031 | Weight logging and weight goal tracking | 66 | not in register |
| PF-041 | Body measurements | 49 | not in register |
| PF-042 | Intermittent fasting | 53 | not in register |
| PF-043 | Menstrual cycle tracking | 54 | not in register |
| PF-044 | Progress photos | 73 | not in register |
| PF-045 | Digestion and bowel monitoring | 49 | not in register |
| PF-047 | GLP-1 medication logging | 56 | not in register |
| PF-048 | Mood, symptom and body metric tracking | 49 | not in register |
| PF-078 | Friends' diary sharing | 42 | selected |
| PF-080 | Care Circle (child feeding and caregiver coordination) | 90 | not in register |
| PF-081 | Community forum | 73 | not in register |
| PF-082 | AI nutrition coach and guidance | 69 | not in register |
| PF-084 | Friends and support groups | 75 | not in register |
| PF-096 | Instant start without signup | 41 | not in register |

Prerequisites:

- Earlier milestones (hard needs, S24): none; this milestone needs no entry of another milestone.
- ADR candidates decided before it starts (first needed here): PA-002, PA-011, PA-012. Already needed by an earlier
  milestone: PA-001, PA-005, PA-006, PA-007, PA-008, PA-009, PA-010, PA-013, PA-017. A candidate stays a proposal
  until the owner or an accepted ADR decides it.
- Owner items named by its entries, first met here: none; all named here: OA-01, OD-5, OPEN-314. OD-1 and OD-2 are
  accepted (S26), so they are not counted; provider accounts and spending stay owner actions. Scope: the owner
  decision on every entry marked "not selected" or "not in register", 15 of 16 entries; nothing is approved here.

Exit criteria:

- Every ADR candidate named above is an accepted ADR or a recorded owner answer, and every owner item above is
  answered, before the first package of the milestone starts.
- Each entry is enabled in `features.ts` only after the owner selected it; until then it is absent from the production
  build (QG-18, T-201).
- The tests below pass in CI stages S1 to S5 and `verify` is green on the head sha of every package pull request
  (CLAUDE.md, Git and merge).
- Behaviour per entry, from its plain explanation, is reachable by a signed-in person in Romanian and covered by a
  test:
    - PF-009 Meal photos in the diary: The person attaches photos to meals so the diary is visual.
    - PF-027 Body-stat calculators (BMR, BMI, TDEE and related): A small calculator where a person enters age, height,
      weight, sex and how active they are, and gets estimates such as basal metabolic rate, body mass index and daily
      calorie need, with calorie and macro splits for their goal.
    - PF-031 Weight logging and weight goal tracking: The person records their body weight over time and sets a weight
      goal, then sees how they are doing against it.
    - PF-041 Body measurements: The person writes down body measurements and sees how they change over time.
    - PF-042 Intermittent fasting: The person sets a fasting plan and times their fasts, with timers and plans such as
      16:8.
    - PF-043 Menstrual cycle tracking: A cycle tracker inside the food app so a person can log their menstrual cycle
      next to their nutrition.
    - PF-044 Progress photos: The person adds photos of themselves over time to see visible change.
    - PF-045 Digestion and bowel monitoring: The person notes digestion and bowel movements, to see how food affects
      them.
    - PF-047 GLP-1 medication logging: The person logs doses of a GLP-1 medication and side effects, and Lose It! also
      shows estimated medication levels.
    - PF-048 Mood, symptom and body metric tracking: The person tracks extra values such as mood, symptoms and body
      metrics and can link them to what they eat.
    - PF-078 Friends' diary sharing: The person views friends' diaries, goals and progress, copies their meals and
      shares their own food library.
    - PF-080 Care Circle (child feeding and caregiver coordination): A family can create child profiles, log feeding
      and nappy events, see who recorded each entry, share feeding reminders with a live countdown and invite parents,
      grandparents or sitters with different permissions.
    - PF-081 Community forum: A public forum where members of the app talk to each other for peer support.
    - PF-082 AI nutrition coach and guidance: An AI coach gives nutrition and workout guidance from the person's
      diary, suggests meals from a photo of the fridge and gives weekly insights.
    - PF-084 Friends and support groups: The person connects with friends and joins support groups to stay
      accountable.
    - PF-096 Instant start without signup: The person starts using the app before registering an account.
- Backlog and gaps ledger rows for the milestone change status only with evidence, and the ids stay unique (`pnpm
  docs:check`, `pnpm check:ids`).

Tests (ids from `docs/flow-06/test-matrix.md`):

- Register features of the entries that have matrix sections: F-002 (T-006 to T-009); F-021 (T-094 to T-099).
- Authorization and storage, always: T-010, T-013, T-017, T-018, T-020 (QG-13); migrations T-203, T-204; log marker
  scan T-181; index check T-199.
- Interface, always: T-191, T-194, T-195, T-196, T-197, T-198 (accessibility, responsive, theme); T-216 (Romanian
  formatting).
- Scope: T-201 (a disabled feature is absent from the bundle).
- Network and secrets: T-176, T-178, T-180, T-177, T-186 (one network door, CSP origins, no telemetry package, no
  secret in `src/` or `dist/`, fixed search path).
- Deletion and export: T-189, T-190, T-227 (the matrix marks T-189 and T-190 blocked by OD-5).
- Authorization changes: T-187, T-224 (denied and not-found look alike; a self-registered trainer reads nothing
  unshared).
- New tests needed: SQL tests (stage S3) for each new table, function and policy set; unit tests (S1) for each new
  model file; find-it tests (S2) for each new screen; end-to-end tests (S5) for the multi-step or device flows
  (PF-009, PF-044). Entries with no selected register feature in the matrix have no T id yet: PF-009, PF-027, PF-031,
  PF-041, PF-042, PF-043, PF-044, PF-045, PF-047, PF-048, PF-080, PF-081, PF-082, PF-084, PF-096.

Quality gates (`docs/flow-06/quality-gates.md`):

- QG-03: domain boundaries EN-1 to EN-8 hold for each new domain folder and table prefix.
- QG-05: no journal content or personal data in any log; the marker scan stays at zero hits.
- QG-07: every visible string through `t()` with a typed Romanian key, `ro-RO` formatting.
- QG-08: exact pins, licence and telemetry check for each new dependency, no analytics package.
- QG-09: each changed behaviour updates or adds the tests mapped to it in the matrix.
- QG-10: forward-only migrations, an applied file never edited.
- QG-12: no secret in the repository, build output or CI logs.
- QG-13: authorization tests always run and pass; no skip, no quarantine.
- QG-15: typed error values, no silent clamping, every error kind has a message key.
- QG-16: WCAG 2.2 AA as the engineering target on every new route.
- QG-17: every happy path found by role and visible text at phone and desktop width.
- QG-18: a feature not enabled in `features.ts` is absent from the build.
- QG-24: a model, data, schema or network change cites or creates an ADR and keeps the matrix in step.
- QG-26: journal reads use an index on the owning client column.

Risk: the largest entry is PF-080 Care Circle (child feeding and caregiver coordination) (effort 90, 10 percent of the
milestone); open owner items OA-01, OD-5, OPEN-314; ADR candidates touching it: 12.

Stop conditions of `docs/flow-07/operating-model.md` 7.2 that the milestone would hit: item 1 (needs an ADR): a new
domain for body and health data, a new domain or edge, a new outside origin, a new runtime for server code and its
secrets, authorization (a read without a signed-in actor), authorization (the one predicate); and the contract-type
questions of the other candidates; item 2 (deletes or rewrites user data, or a migration over existing rows): PA-013
or PA-021; item 3 (owner item): OA-01, OD-5, OPEN-314 and provider accounts or spend where named; item 4 (a domain or
legal fact is unknown): PA-012; item 7 (outside the approved scope): 15 entries; item 6 only in `auto` mode, item 5
cannot be predicted.
### PM-08 Health data basis (second part)

Entries behind OD-5 and the health-data question: body, health, relationship kinds, anonymous use, deletion. Layers
beyond the cut of that class. 15 entries, effort sum 541, layers 1 to 4 of the S24 graph.

| PF id | Name | Effort | Scope selection |
| --- | --- | --- | --- |
| PF-007 | AI calorie estimation from meal photos | 86 | not selected |
| PF-015 | Voice logging | 42 | not in register |
| PF-017 | Combined food, exercise and weight logging | 38 | selected |
| PF-025 | Advanced macros and health metrics | 10 | not in register |
| PF-029 | Free web macro calculator with sample week | 25 | not in register |
| PF-030 | Weekly weight check-in and adaptive calorie targets | 58 | not selected |
| PF-046 | GLP-1 three-meal plan mode | 22 | not in register |
| PF-050 | Measurement report | 29 | not in register |
| PF-058 | Recipe builder and dictation | 29 | not selected |
| PF-063 | Allergy and cooking-routine filtering | 29 | not in register |
| PF-066 | Daily meal and training checklist | 46 | not in register |
| PF-075 | Weight-loss diet plans | 39 | not in register |
| PF-098 | Breastfeeding calorie setting | 29 | not in register |
| PF-127 | End a coaching connection and keep the client journal | 25 | not selected |
| PF-130 | Schedule a recurring client questionnaire | 34 | not selected |

Prerequisites:

- Earlier milestones (hard needs, S24): PM-01 (PF-022, PF-076, PF-108); PM-03 (PF-004, PF-037, PF-057); PM-04
  (PF-026); PM-05 (PF-001, PF-013); PM-06 (PF-056, PF-061, PF-070); PM-07 (PF-009, PF-027, PF-031).
- ADR candidates decided before it starts (first needed here): none. Already needed by an earlier milestone: PA-001,
  PA-002, PA-003, PA-004, PA-005, PA-006, PA-007, PA-008, PA-010, PA-011, PA-012, PA-020, PA-022. A candidate stays a
  proposal until the owner or an accepted ADR decides it.
- Owner items named by its entries, first met here: OPEN-317, OPEN-318, OPEN-325; all named here: OD-5, OPEN-317,
  OPEN-318, OPEN-325. OD-1 and OD-2 are accepted (S26), so they are not counted; provider accounts and spending stay
  owner actions. Scope: the owner decision on every entry marked "not selected" or "not in register", 14 of 15
  entries; nothing is approved here.
- Moved up by a hard need (the dependent moves, never the dependency): PF-017 (needs an entry of a later class);
  PF-029 (needs an entry of a later class); PF-058 (needs PF-015).

Exit criteria:

- Every ADR candidate named above is an accepted ADR or a recorded owner answer, and every owner item above is
  answered, before the first package of the milestone starts.
- Each entry is enabled in `features.ts` only after the owner selected it; until then it is absent from the production
  build (QG-18, T-201).
- The tests below pass in CI stages S1 to S5 and `verify` is green on the head sha of every package pull request
  (CLAUDE.md, Git and merge).
- Behaviour per entry, from its plain explanation, is reachable by a signed-in person in Romanian and covered by a
  test:
    - PF-007 AI calorie estimation from meal photos: The person photographs a meal and the app proposes what is on the
      plate and its calories.
    - PF-015 Voice logging: The person speaks what they ate and the app logs it, so no typing is needed.
    - PF-017 Combined food, exercise and weight logging: One place where a person writes down what they ate, the
      exercise they did and their body weight, so they see the whole picture of the day.
    - PF-025 Advanced macros and health metrics: The person tracks finer macro detail and health numbers such as blood
      pressure, glucose and sleep next to food.
    - PF-029 Free web macro calculator with sample week: A web page, open before anyone signs up, where a person
      enters their weight, height, age, sex, activity, goal and hard training days and sees daily macro targets plus a
      sample week.
    - PF-030 Weekly weight check-in and adaptive calorie targets: Once a week the person optionally logs their weight,
      and the app uses the weight trend and meal tick-offs to propose adjusted calorie targets for the coming weeks,
      within built-in limits and never changing an accepted plan without approval.
    - PF-046 GLP-1 three-meal plan mode: A mode cuts the meal plan down to three meals a day for people on this type
      of medication.
    - PF-050 Measurement report: A report of the person's body measurements so they can review progress.
    - PF-058 Recipe builder and dictation: The person builds a recipe by typing, pasting or dictating itemised
      ingredients, and the app calculates the per-serving nutrition.
    - PF-063 Allergy and cooking-routine filtering: The person picks allergies and a cooking style (cook fresh, prep
      ahead or packaged) so the plan avoids allergens.
    - PF-066 Daily meal and training checklist: One daily list showing planned meals and workouts together; the person
      taps meals as done or skipped and the day's macros add up without typing in food.
    - PF-075 Weight-loss diet plans: The person follows a structured diet plan for weight loss.
    - PF-098 Breastfeeding calorie setting: The person marks that they are breastfeeding, and the daily calorie target
      allows for it.
    - PF-127 End a coaching connection and keep the client journal: When a coaching arrangement ends, the connection
      is closed and the client keeps logging and viewing their own journal.
    - PF-130 Schedule a recurring client questionnaire: Before the weekly review, a short questionnaire is sent to the
      client on a schedule.
- Backlog and gaps ledger rows for the milestone change status only with evidence, and the ids stay unique (`pnpm
  docs:check`, `pnpm check:ids`).

Tests (ids from `docs/flow-06/test-matrix.md`):

- Register features of the entries that have matrix sections: F-017 (T-058 to T-065); F-018 (T-066 to T-074).
- Authorization and storage, always: T-010, T-013, T-017, T-018, T-020 (QG-13); migrations T-203, T-204; log marker
  scan T-181; index check T-199.
- Interface, always: T-191, T-194, T-195, T-196, T-197, T-198 (accessibility, responsive, theme); T-216 (Romanian
  formatting).
- Scope: T-201 (a disabled feature is absent from the bundle).
- Network and secrets: T-176, T-178, T-180, T-177, T-186 (one network door, CSP origins, no telemetry package, no
  secret in `src/` or `dist/`, fixed search path).
- Deletion and export: T-189, T-190, T-227 (the matrix marks T-189 and T-190 blocked by OD-5).
- Authorization changes: T-187, T-224 (denied and not-found look alike; a self-registered trainer reads nothing
  unshared).
- New tests needed: SQL tests (stage S3) for each new table, function and policy set; unit tests (S1) for each new
  model file; find-it tests (S2) for each new screen; end-to-end tests (S5) for the multi-step or device flows
  (PF-007, PF-015). Entries with no selected register feature in the matrix have no T id yet: PF-007, PF-015, PF-025,
  PF-029, PF-030, PF-046, PF-050, PF-058, PF-063, PF-066, PF-075, PF-098, PF-127, PF-130.

Quality gates (`docs/flow-06/quality-gates.md`):

- QG-03: domain boundaries EN-1 to EN-8 hold for each new domain folder and table prefix.
- QG-05: no journal content or personal data in any log; the marker scan stays at zero hits.
- QG-07: every visible string through `t()` with a typed Romanian key, `ro-RO` formatting.
- QG-08: exact pins, licence and telemetry check for each new dependency, no analytics package.
- QG-09: each changed behaviour updates or adds the tests mapped to it in the matrix.
- QG-10: forward-only migrations, an applied file never edited.
- QG-12: no secret in the repository, build output or CI logs.
- QG-13: authorization tests always run and pass; no skip, no quarantine.
- QG-15: typed error values, no silent clamping, every error kind has a message key.
- QG-16: WCAG 2.2 AA as the engineering target on every new route.
- QG-17: every happy path found by role and visible text at phone and desktop width.
- QG-18: a feature not enabled in `features.ts` is absent from the build.
- QG-24: a model, data, schema or network change cites or creates an ADR and keeps the matrix in step.
- QG-26: journal reads use an index on the owning client column.

Risk: the largest entry is PF-007 AI calorie estimation from meal photos (effort 86, 16 percent of the milestone);
open owner items OD-5, OPEN-317, OPEN-318, OPEN-325; ADR candidates touching it: 13.

Stop conditions of `docs/flow-07/operating-model.md` 7.2 that the milestone would hit: item 1 (needs an ADR): a new
domain for body and health data, a new domain or edge, a new outside origin, a new runtime for server code and its
secrets, authorization (a read without a signed-in actor), authorization (a trainer reads a new data kind),
authorization (the one predicate); and the contract-type questions of the other candidates; item 3 (owner item): OD-5,
OPEN-317, OPEN-318, OPEN-325 and provider accounts or spend where named; item 4 (a domain or legal fact is unknown):
PA-012 and PA-022; item 7 (outside the approved scope): 14 entries; item 6 only in `auto` mode, item 5 cannot be
predicted.
### PM-09 Deferred domains (first part)

Discovery and commerce entries and what only they carry; last because the register defers them. Layers up to the cut
of that class. 15 entries, effort sum 654, layers 0 to 5 of the S24 graph.

| PF id | Name | Effort | Scope selection |
| --- | --- | --- | --- |
| PF-059 | Community recipe feed, social interactions and badges | 100 | not in register |
| PF-060 | Pre-subscription plan preview | 41 | not in register |
| PF-077 | Share a day or meal as an image | 47 | not selected |
| PF-083 | Nutrition coach content | 29 | not selected |
| PF-086 | Pricing and plans (non-feature rows) | 29 | not in register |
| PF-087 | Pro trial, subscriptions and onboarding walkthrough | 95 | not selected |
| PF-088 | Privacy controls, account deletion and membership screen | 40 | mixed |
| PF-090 | PRO subscription unlocking extras and removing ads | 56 | not selected |
| PF-091 | Cross-platform Premium entitlement | 29 | not selected |
| PF-132 | Public trainer profile and offers | 36 | not selected |
| PF-133 | Search trainers by format and location | 17 | not selected |
| PF-134 | Inquiries with accept or decline | 27 | not selected |
| PF-139 | Asynchronous coaching offer | 15 | not selected |
| PF-140 | Course with lessons | 56 | not selected |
| PF-141 | Standalone video purchase | 37 | not selected |

Prerequisites:

- Earlier milestones (hard needs, S24): PM-01 (PF-076, PF-092, PF-108); PM-03 (PF-004); PM-04 (PF-026); PM-06 (PF-061,
  PF-070).
- ADR candidates decided before it starts (first needed here): none. Already needed by an earlier milestone: PA-001,
  PA-004, PA-005, PA-006, PA-007, PA-008, PA-009, PA-010, PA-011, PA-013, PA-014, PA-018, PA-021. A candidate stays a
  proposal until the owner or an accepted ADR decides it.
- Owner items named by its entries, first met here: none; all named here: OA-01, OD-5, OPEN-314. OD-1 and OD-2 are
  accepted (S26), so they are not counted; provider accounts and spending stay owner actions. Scope: the owner
  decision on every entry marked "not selected" or "not in register", 14 of 15 entries; nothing is approved here.
- Moved up by a hard need (the dependent moves, never the dependency): PF-088 (needs PF-090).

Exit criteria:

- Every ADR candidate named above is an accepted ADR or a recorded owner answer, and every owner item above is
  answered, before the first package of the milestone starts.
- Each entry is enabled in `features.ts` only after the owner selected it; until then it is absent from the production
  build (QG-18, T-201).
- The tests below pass in CI stages S1 to S5 and `verify` is green on the head sha of every package pull request
  (CLAUDE.md, Git and merge).
- Behaviour per entry, from its plain explanation, is reachable by a signed-in person in Romanian and covered by a
  test:
    - PF-059 Community recipe feed, social interactions and badges: The person browses recipes posted by other users,
      saves favourites, follows creators, replies to comments, earns badges and can edit, hide or delete their own
      recipe posts.
    - PF-060 Pre-subscription plan preview: Before paying or starting a trial, the person can preview the first day's
      meals and the full week's calorie and macro targets, to see that the plan fits.
    - PF-077 Share a day or meal as an image: The person shares a day, or a meal, as an image to show it to others.
    - PF-083 Nutrition coach content: The app has a nutrition coach that supplies coaching content to the person.
    - PF-086 Pricing and plans (non-feature rows): The catalogue lists four price rows for one vendor's paid plan:
      monthly, six-month, annual and a plain PRO entry.
    - PF-087 Pro trial, subscriptions and onboarding walkthrough: The person gets a guided walkthrough when they
      start, a working password-recovery flow, a two-week Pro trial that starts when they choose a Pro feature, and
      monthly or annual plans.
    - PF-088 Privacy controls, account deletion and membership screen: The person controls their privacy, can delete
      their own account inside the app, can opt out of analytics, and sees a membership screen with the trial offer
      and billing date.
    - PF-090 PRO subscription unlocking extras and removing ads: The person subscribes to a paid plan, which unlocks
      extra features and removes advertisements, to get the full app.
    - PF-091 Cross-platform Premium entitlement: One paid subscription works on the phone and on the web: a purchase
      in one store unlocks that phone system and the web, and a web purchase works everywhere.
    - PF-132 Public trainer profile and offers: A trainer publishes a shareable profile with a description, services,
      conditions and availability.
    - PF-133 Search trainers by format and location: A visitor searches trainers by format, such as online or in
      person, and by place, and sees matching public profiles.
    - PF-134 Inquiries with accept or decline: A visitor who found a trainer sends an inquiry, the trainer accepts or
      declines, and the visitor sees the status.
    - PF-139 Asynchronous coaching offer: A client buys support without a call: an agreed period, a channel and a
      response time.
    - PF-140 Course with lessons: A client buys a course and gets access to its published lessons.
    - PF-141 Standalone video purchase: A client buys one technique video and opens it from their library after the
      payment is confirmed.
- Backlog and gaps ledger rows for the milestone change status only with evidence, and the ids stay unique (`pnpm
  docs:check`, `pnpm check:ids`).

Tests (ids from `docs/flow-06/test-matrix.md`):

- Register features of the entries that have matrix sections: F-001 (T-001 to T-005); F-021 (T-094 to T-099).
- Authorization and storage, always: T-010, T-013, T-017, T-018, T-020 (QG-13); migrations T-203, T-204; log marker
  scan T-181; index check T-199.
- Interface, always: T-191, T-194, T-195, T-196, T-197, T-198 (accessibility, responsive, theme); T-216 (Romanian
  formatting).
- Scope: T-201 (a disabled feature is absent from the bundle).
- Network and secrets: T-176, T-178, T-180, T-177, T-186 (one network door, CSP origins, no telemetry package, no
  secret in `src/` or `dist/`, fixed search path).
- Deletion and export: T-189, T-190, T-227 (the matrix marks T-189 and T-190 blocked by OD-5).
- Authorization changes: T-187, T-224 (denied and not-found look alike; a self-registered trainer reads nothing
  unshared).
- New tests needed: SQL tests (stage S3) for each new table, function and policy set; unit tests (S1) for each new
  model file; find-it tests (S2) for each new screen; end-to-end tests (S5) for the multi-step or device flows
  (PF-060, PF-087, PF-090, PF-139). Entries with no selected register feature in the matrix have no T id yet: PF-059,
  PF-060, PF-077, PF-083, PF-086, PF-087, PF-090, PF-091, PF-132, PF-133, PF-134, PF-139, PF-140, PF-141.

Quality gates (`docs/flow-06/quality-gates.md`):

- QG-03: domain boundaries EN-1 to EN-8 hold for each new domain folder and table prefix.
- QG-05: no journal content or personal data in any log; the marker scan stays at zero hits.
- QG-07: every visible string through `t()` with a typed Romanian key, `ro-RO` formatting.
- QG-08: exact pins, licence and telemetry check for each new dependency, no analytics package.
- QG-09: each changed behaviour updates or adds the tests mapped to it in the matrix.
- QG-10: forward-only migrations, an applied file never edited.
- QG-12: no secret in the repository, build output or CI logs.
- QG-13: authorization tests always run and pass; no skip, no quarantine.
- QG-15: typed error values, no silent clamping, every error kind has a message key.
- QG-16: WCAG 2.2 AA as the engineering target on every new route.
- QG-17: every happy path found by role and visible text at phone and desktop width.
- QG-18: a feature not enabled in `features.ts` is absent from the build.
- QG-24: a model, data, schema or network change cites or creates an ADR and keeps the matrix in step.

Risk: the largest entry is PF-059 Community recipe feed, social interactions and badges (effort 100, 15 percent of the
milestone); open owner items OA-01, OD-5, OPEN-314; ADR candidates touching it: 13.

Stop conditions of `docs/flow-07/operating-model.md` 7.2 that the milestone would hit: item 1 (needs an ADR): a new
domain or edge, a new outside origin, a new runtime for server code and its secrets, authorization (a read without a
signed-in actor), authorization (the one predicate), the platform shell; and the contract-type questions of the other
candidates; item 2 (deletes or rewrites user data, or a migration over existing rows): PA-013 or PA-021; item 3 (owner
item): OA-01, OD-5, OPEN-314 and provider accounts or spend where named; item 7 (outside the approved scope): 14
entries; item 6 only in `auto` mode, item 5 cannot be predicted.
### PM-10 Deferred domains (second part)

Discovery and commerce entries and what only they carry; last because the register defers them. Layers beyond the cut
of that class. 6 entries, effort sum 152, layers 6 to 8 of the S24 graph.

| PF id | Name | Effort | Scope selection |
| --- | --- | --- | --- |
| PF-135 | Availability, slot booking and rescheduling | 30 | not selected |
| PF-136 | Lead time and booking horizon for self-booking | 17 | not selected |
| PF-137 | Live online session offer | 27 | not selected |
| PF-138 | In-person training offer | 22 | not selected |
| PF-142 | Bundle (service + video package) | 19 | not selected |
| PF-143 | Direct checkout links for a specific offer | 37 | not selected |

Prerequisites:

- Earlier milestones (hard needs, S24): PM-09 (PF-087, PF-132, PF-134, PF-139, PF-140, PF-141).
- ADR candidates decided before it starts (first needed here): PA-019. Already needed by an earlier milestone: PA-001,
  PA-005, PA-008. A candidate stays a proposal until the owner or an accepted ADR decides it.
- Owner items named by its entries, first met here: none; all named here: OD-5. OD-1 and OD-2 are accepted (S26), so
  they are not counted; provider accounts and spending stay owner actions. Scope: the owner decision on every entry
  marked "not selected" or "not in register", 6 of 6 entries; nothing is approved here.

Exit criteria:

- Every ADR candidate named above is an accepted ADR or a recorded owner answer, and every owner item above is
  answered, before the first package of the milestone starts.
- Each entry is enabled in `features.ts` only after the owner selected it; until then it is absent from the production
  build (QG-18, T-201).
- The tests below pass in CI stages S1 to S5 and `verify` is green on the head sha of every package pull request
  (CLAUDE.md, Git and merge).
- Behaviour per entry, from its plain explanation, is reachable by a signed-in person in Romanian and covered by a
  test:
    - PF-135 Availability, slot booking and rescheduling: A client picks a free slot of a trainer and gets a confirmed
      reservation.
    - PF-136 Lead time and booking horizon for self-booking: A trainer sets how much notice a booking needs and how
      far ahead clients may book, and only fitting slots are offered.
    - PF-137 Live online session offer: A client buys a live online session.
    - PF-138 In-person training offer: A client books a training session at a gym.
    - PF-142 Bundle (service + video package): A trainer sells a service together with videos as one package.
    - PF-143 Direct checkout links for a specific offer: A trainer sends a link that opens the checkout for one
      specific offer, so a client who has already agreed does not have to go through search again.
- Backlog and gaps ledger rows for the milestone change status only with evidence, and the ids stay unique (`pnpm
  docs:check`, `pnpm check:ids`).

Tests (ids from `docs/flow-06/test-matrix.md`):

- Authorization and storage, always: T-010, T-013, T-017, T-018, T-020 (QG-13); migrations T-203, T-204; log marker
  scan T-181; index check T-199.
- Interface, always: T-191, T-194, T-195, T-196, T-197, T-198 (accessibility, responsive, theme); T-216 (Romanian
  formatting).
- Scope: T-201 (a disabled feature is absent from the bundle).
- Network and secrets: T-176, T-178, T-180, T-177, T-186 (one network door, CSP origins, no telemetry package, no
  secret in `src/` or `dist/`, fixed search path).
- New tests needed: SQL tests (stage S3) for each new table, function and policy set; unit tests (S1) for each new
  model file; find-it tests (S2) for each new screen; end-to-end tests (S5) for the multi-step or device flows
  (PF-135, PF-136, PF-143). Entries with no selected register feature in the matrix have no T id yet: PF-135, PF-136,
  PF-137, PF-138, PF-142, PF-143.

Quality gates (`docs/flow-06/quality-gates.md`):

- QG-03: domain boundaries EN-1 to EN-8 hold for each new domain folder and table prefix.
- QG-05: no journal content or personal data in any log; the marker scan stays at zero hits.
- QG-07: every visible string through `t()` with a typed Romanian key, `ro-RO` formatting.
- QG-08: exact pins, licence and telemetry check for each new dependency, no analytics package.
- QG-09: each changed behaviour updates or adds the tests mapped to it in the matrix.
- QG-10: forward-only migrations, an applied file never edited.
- QG-12: no secret in the repository, build output or CI logs.
- QG-13: authorization tests always run and pass; no skip, no quarantine.
- QG-15: typed error values, no silent clamping, every error kind has a message key.
- QG-16: WCAG 2.2 AA as the engineering target on every new route.
- QG-17: every happy path found by role and visible text at phone and desktop width.
- QG-18: a feature not enabled in `features.ts` is absent from the build.
- QG-24: a model, data, schema or network change cites or creates an ADR and keeps the matrix in step.

Risk: the largest entry is PF-143 Direct checkout links for a specific offer (effort 37, 24 percent of the milestone);
open owner items OD-5; ADR candidates touching it: 4.

Stop conditions of `docs/flow-07/operating-model.md` 7.2 that the milestone would hit: item 1 (needs an ADR): a new
domain or edge, a new outside origin, the time model; and the contract-type questions of the other candidates; item 3
(owner item): OD-5 and provider accounts or spend where named; item 7 (outside the approved scope): 6 entries; item 6
only in `auto` mode, item 5 cannot be predicted.
### Script (S27)

```python
import re, collections, textwrap
R = '/home/user/RitM/docs/research/'
PLAN = R + 'ritm-implementation-plan.md'
MATRIX = '/home/user/RitM/docs/flow-06/test-matrix.md'
MARK = '## Milestones (S27)'
raw = open(PLAN, encoding='utf-8').read()
plan = raw.split('\n' + MARK)[0] + '\n'           # earlier sections only, so a re-run reads the same input
props = open(R + 'ritm-feature-proposals.md', encoding='utf-8').read()

# ---------- data: proposal table, entries, hard edges, PA lists ----------
rows = {}
for l in props.split('## Proposal table')[1].split('## Summary')[0].split('\n'):
    c = [x.strip() for x in l.split('|')]
    if len(c) > 10 and c[1].startswith('PF-'):
        rows[c[1]] = dict(dom=c[4], rid=c[6], scope=c[7], impl=c[9])
E = {}
parts = re.split(r'^#### (PF-\d+) (.+)$', props.split('\n## Entries\n')[1].split('\n## Dependencies, conflicts')[0], flags=re.M)
for k in range(1, len(parts), 3):
    b = parts[k + 2]
    v = dict(name=parts[k + 1].strip(), eff=int(re.search(r'^- Effort: (\d+)', b, re.M).group(1)))
    m = re.search(r'^- Needs ADR: (.*?)(?=\n- |\n\n|\Z)', b, re.M | re.S)
    v['adr'] = ' '.join(m.group(1).split()) if m else ''
    m = re.search(r'- Plain explanation: (.*?)\n- Technical', b, re.S)
    first = ' '.join(m.group(1).split())
    first = re.sub(r'\s*\((?:chapter )?lines? [^)]*\)', '', first)
    v['plain'] = re.split(r'(?<=[a-z\)])\. ', first)[0].rstrip('.') + '.'
    E[parts[k]] = v
ALL = sorted(E)
hard = {}
for l in plan.split('### Edge table')[1].split('### Most needed')[0].split('\n'):
    if l.startswith('| PF-'):
        c = [x.strip() for x in l.split(' | ')]
        hard[c[0][2:]] = re.findall(r'PF-\d+', c[3])
        E[c[0][2:]]['layer'] = int(c[2])
PA, PAOWN = {}, {}
for l in plan.split('### Candidate table')[1].split('### Coverage')[0].split('\n'):
    if l.startswith('| PA-'):
        cc = l.split(' | ')
        PA[l[2:8]] = sorted(set(re.findall(r'PF-\d+', cc[4])))
mem = collections.defaultdict(list)
for p, l in PA.items():
    for i in l:
        mem[i].append(p)
for i, v in E.items():
    v['own'] = sorted(set(re.findall(r'(?:OD-\d|OA-\d+|OPEN-\d+)', v['adr'])))
    v['prov'] = bool(re.search(r'provider|account|spend|payment|price|cost|licen', v['adr'], re.I))
    v['pa'] = [p for p in mem[i] if p != 'PA-005']          # PA-005 is a policy question for all entries
    v['paall'] = mem[i]

def sc(i):
    s = rows[i]['scope']
    return 'sel' if s == 'selected' else 'mix' if s.startswith('mixed') else 'not' if s == 'not selected' else 'new'
def built(i):
    return rows[i]['impl'].startswith(('yes', 'partly'))

# ---------- rules: gate class of every entry ----------
TAKE = {'PA-001', 'PA-004', 'PA-016', 'PA-017', 'PA-018', 'PA-019'}        # architecture only
OPENQ = {'PA-011', 'PA-014', 'PA-015', 'PA-020', 'PA-021', 'PA-022'}       # wait on an OPEN item or an unnamed owner fact
PROV = {'PA-003', 'PA-006', 'PA-007', 'PA-008', 'PA-009'}                  # provider, rights, accounts, spend, origins
HEALTH = {'PA-002', 'PA-010', 'PA-012', 'PA-013'}                          # OD-5, ADR-021, deletion rule
PROVOWN = {'OA-01', 'OA-06', 'OD-1', 'OD-2', 'OPEN-322'}
def rank(i):
    v = E[i]; pa = set(v['pa']); own = set(v['own'])
    if rows[i]['dom'] in ('discovery', 'commerce'): return 5
    if pa & HEALTH or 'OD-5' in own: return 4
    if pa & PROV or own & PROVOWN or v['prov']: return 3
    if pa & OPENQ or own: return 2
    if pa: return 1
    return 0
base = {i: (-1 if sc(i) in ('sel', 'mix') and built(i) else rank(i)) for i in ALL}
rk = dict(base)
ch = True
while ch:                                   # a dependent moves up to its dependency, never the reverse
    ch = False
    for i in ALL:
        m = max([rk[i]] + [rk[j] for j in hard[i]])
        if m != rk[i]:
            rk[i] = m; ch = True
band = {i: 0 for i in ALL}
for r in range(-1, 6):                      # a rank of more than 20 entries is cut at the median layer
    mem_r = [i for i in ALL if rk[i] == r]
    if len(mem_r) > 20:
        cnt = collections.Counter(E[i]['layer'] for i in mem_r)
        acc, cut = 0, 0
        for L in sorted(cnt):
            acc += cnt[L]
            if acc * 2 >= len(mem_r):
                cut = L; break
        for i in mem_r:
            band[i] = 0 if E[i]['layer'] <= cut else 1
key = {i: (rk[i], band[i]) for i in ALL}
ch = True
while ch:
    ch = False
    for i in ALL:
        m = max([key[i]] + [key[j] for j in hard[i]])
        if m != key[i]:
            key[i] = m; ch = True
order = sorted(set(key.values()))
PM = {k: 'PM-%02d' % (n + 1) for n, k in enumerate(order)}
ms = {i: PM[key[i]] for i in ALL}
msl = lambda p: [i for i in ALL if ms[i] == p]
MS = [PM[k] for k in order]
MIDX = {p: n for n, p in enumerate(MS)}

# ---------- assertions ----------
assert len(ALL) == 143 and len(set(ALL)) == 143 and set(ms) == set(ALL)
assert sum(len(msl(p)) for p in MS) == 143
viol = [(i, j) for i in ALL for j in hard[i] if MIDX[ms[j]] > MIDX[ms[i]]]
assert not viol, viol
for p in MS:
    assert msl(p)

# ---------- test matrix sections: register feature -> T ids ----------
sect, cur, blocked = {}, None, {}
for l in open(MATRIX, encoding='utf-8').read().split('\n'):
    m = re.match(r'### (F-\d{3}) ', l)
    if m: cur = m.group(1); sect[cur] = []; continue
    if l.startswith('### ') or l.startswith('## '): cur = None; continue
    m = re.match(r'\| (T-\d{3}) \|', l)
    if m and cur and 'retired' not in l:
        sect[cur].append(m.group(1))
        mb = re.search(r'blocked: ([A-Z]+-\d+)', l)
        if mb: blocked[m.group(1)] = mb.group(1)
def fsel(i):
    s = rows[i]['scope']
    if s == 'selected': return re.findall(r'F-\d{3}', rows[i]['rid'])
    return re.findall(r'(F-\d{3}) selected', s)
def rng(ts):
    ts = sorted(set(ts)); out = []; k = 0
    while k < len(ts):
        j = k
        while j + 1 < len(ts) and int(ts[j + 1][2:]) == int(ts[j][2:]) + 1: j += 1
        out.append(ts[k] if j == k else (ts[k] + ', ' + ts[j] if j == k + 1 else ts[k] + ' to ' + ts[j]))
        k = j + 1
    return ', '.join(out)

# ---------- text helpers ----------
W = lambda s, ind='', sub='': '\n'.join(textwrap.wrap(s, 118, initial_indent=ind, subsequent_indent=sub, break_long_words=False, break_on_hyphens=False))
def ids(l): return ', '.join(l) if l else 'none'
RANKNAME = {-1: ('Finish the approved scope', 'Complete what the approved V1 scope already selects and the code already part-built.'),
            0: ('Nothing to decide', 'Entries with no ADR candidate and no owner item: only the owner scope decision stands before them.'),
            1: ('ADRs the owner can take', 'Entries behind ADR candidates that are architecture questions only; no outside owner item named.'),
            2: ('Open items and narrow ADRs', 'Entries behind an OPEN item or a narrow ADR (authorization reads, constraints, generators, device store).'),
            3: ('Providers, rights and spend', 'Entries behind a provider, a catalogue source, a provider account, spending or a new outside origin.'),
            4: ('Health data basis', 'Entries behind OD-5 and the health-data question: body, health, relationship kinds, anonymous use, deletion.'),
            5: ('Deferred domains', 'Discovery and commerce entries and what only they carry; last because the register defers them.')}
def name_of(p):
    k = order[MIDX[p]]; r, b = k
    nm = RANKNAME[r][0]
    n_in_rank = len([x for x in order if x[0] == r])
    if n_in_rank > 1: nm += ' (first part)' if b == 0 else ' (second part)'
    return nm
def purpose_of(p):
    r = order[MIDX[p]][0]; s = RANKNAME[r][1]
    if len([x for x in order if x[0] == r]) > 1:
        s += ' Layers ' + ('up to the cut' if order[MIDX[p]][1] == 0 else 'beyond the cut') + ' of that class.'
    return s

QGT = {
 'QG-05': 'no journal content or personal data in any log; the marker scan stays at zero hits',
 'QG-07': 'every visible string through `t()` with a typed Romanian key, `ro-RO` formatting',
 'QG-08': 'exact pins, licence and telemetry check for each new dependency, no analytics package',
 'QG-09': 'each changed behaviour updates or adds the tests mapped to it in the matrix',
 'QG-10': 'forward-only migrations, an applied file never edited',
 'QG-12': 'no secret in the repository, build output or CI logs',
 'QG-13': 'authorization tests always run and pass; no skip, no quarantine',
 'QG-15': 'typed error values, no silent clamping, every error kind has a message key',
 'QG-16': 'WCAG 2.2 AA as the engineering target on every new route',
 'QG-17': 'every happy path found by role and visible text at phone and desktop width',
 'QG-18': 'a feature not enabled in `features.ts` is absent from the build',
 'QG-24': 'a model, data, schema or network change cites or creates an ADR and keeps the matrix in step',
 'QG-26': 'journal reads use an index on the owning client column',
 'QG-03': 'domain boundaries EN-1 to EN-8 hold for each new domain folder and table prefix',
}
ITEM1 = {'PA-001': 'a new domain or edge', 'PA-002': 'a new domain for body and health data', 'PA-008': 'a new outside origin',
         'PA-007': 'a new runtime for server code and its secrets', 'PA-010': 'authorization (the one predicate)',
         'PA-011': 'authorization (a read without a signed-in actor)', 'PA-015': 'the device store schema',
         'PA-020': 'authorization (a trainer reads a new data kind)', 'PA-019': 'the time model', 'PA-014': 'the platform shell'}

summary, sections, pa_first, own_seen = [], [], {}, set()
seen_pa = set()
for p in MS:
    L = msl(p); eff = sum(E[i]['eff'] for i in L)
    lay = (min(E[i]['layer'] for i in L), max(E[i]['layer'] for i in L))
    pas_all = sorted({q for i in L for q in E[i]['paall']})
    pas_new = [q for q in pas_all if q not in seen_pa]
    pas_old = [q for q in pas_all if q in seen_pa]
    seen_pa |= set(pas_all)
    for q in pas_new: pa_first[q] = p
    own = sorted({o for i in L for o in E[i]['own'] if o not in ('OD-1', 'OD-2')})
    own_new = [o for o in own if o not in own_seen]; own_seen |= set(own)
    nsel = sum(1 for i in L if sc(i) == 'sel'); nmix = sum(1 for i in L if sc(i) == 'mix'); nout = len(L) - nsel - nmix
    scope = 'all' if nsel == len(L) else 'no' if nsel + nmix == 0 else 'partly'
    scopedet = f'{scope} ({nsel} selected, {nmix} mixed, {nout} outside)'
    summary.append((p, name_of(p), purpose_of(p), len(L), eff, lay, pas_new, own_new, scopedet, scope))
    # ----- subsection
    o = [f'### {p} {name_of(p)}', '', W(f'{purpose_of(p)} {len(L)} entries, effort sum {eff}, layers {lay[0]} to {lay[1]} of the S24 graph.'), '',
         '| PF id | Name | Effort | Scope selection |', '| --- | --- | --- | --- |']
    for i in sorted(L): o.append(f'| {i} | {E[i]["name"]} | {E[i]["eff"]} | {rows[i]["scope"].split(":")[0]} |')
    o += ['', 'Prerequisites:', '']
    need = collections.defaultdict(set)
    for i in L:
        for j in hard[i]:
            if ms[j] != p: need[ms[j]].add(j)
    o.append(W('- Earlier milestones (hard needs, S24): ' + ('; '.join(f'{q} ({", ".join(sorted(need[q]))})' for q in sorted(need)) if need else 'none; this milestone needs no entry of another milestone') + '.', '', '  '))
    o.append(W(f'- ADR candidates decided before it starts (first needed here): {ids(pas_new)}. Already needed by an earlier milestone: {ids(pas_old)}. A candidate stays a proposal until the owner or an accepted ADR decides it.', '', '  '))
    o.append(W(f'- Owner items named by its entries, first met here: {ids(own_new)}; all named here: {ids(own)}. OD-1 and OD-2 are accepted (S26), so they are not counted; provider accounts and spending stay owner actions.' + (' Scope: the owner decision on every entry marked "not selected" or "not in register", ' + str(nout) + ' of ' + str(len(L)) + ' entries; nothing is approved here.' if nout else ''), '', '  '))
    if base[L[0]] == -1:
        o.append(W('- Reading note: the candidates and owner items above come from the Needs ADR marks of the whole entries (S22, S26). The built part of these entries rests on accepted ADRs and existing work packages (`docs/research/work/ritm-current-state.md`), so a candidate is due before the unbuilt or varied part of an entry, not before the built part [VERIFY per entry]. OD-5 gates the pilot, not the build (S26, owner questions table).', '', '  '))
    pushed = [i for i in L if base[i] != rk[i]]
    if pushed:
        o.append(W('- Moved up by a hard need (the dependent moves, never the dependency): ' + '; '.join(f'{i} (needs {", ".join(j for j in hard[i] if MIDX[ms[j]] == MIDX[ms[i]] or ms[j] == p) or "an entry of a later class"})' for i in pushed) + '.', '', '  '))
    o += ['', 'Exit criteria:', '']
    o.append(W('- Every ADR candidate named above is an accepted ADR or a recorded owner answer, and every owner item above is answered, before the first package of the milestone starts.', '', '  '))
    o.append(W('- Each entry is enabled in `features.ts` only after the owner selected it; until then it is absent from the production build (QG-18, T-201).', '', '  '))
    o.append(W('- The tests below pass in CI stages S1 to S5 and `verify` is green on the head sha of every package pull request (CLAUDE.md, Git and merge).', '', '  '))
    o.append(W('- Behaviour per entry, from its plain explanation, is reachable by a signed-in person in Romanian and covered by a test:', '', '  '))
    for i in sorted(L): o.append(W(f'{i} {E[i]["name"]}: {E[i]["plain"]}', '    - ', '      '))
    o.append(W('- Backlog and gaps ledger rows for the milestone change status only with evidence, and the ids stay unique (`pnpm docs:check`, `pnpm check:ids`).', '', '  '))
    # tests
    fts = sorted({f for i in L for f in fsel(i) if f in sect})
    ft = [t for f in fts for t in sect[f]]
    pset = set(pas_all)
    noF = [i for i in L if not [f for f in fsel(i) if f in sect]]
    o += ['', 'Tests (ids from `docs/flow-06/test-matrix.md`):', '']
    if ft:
        o.append(W('- Register features of the entries that have matrix sections: ' + '; '.join(f'{f} ({rng(sect[f])})' for f in fts) + '.', '', '  '))
        bl = sorted((t, blocked[t]) for t in set(ft) if t in blocked)
        if bl: o.append(W('- Marked blocked in the matrix: ' + ', '.join(f'{t} ({b})' for t, b in bl) + '; they run only after the owner item is answered.', '', '  '))
    o.append(W('- Authorization and storage, always: T-010, T-013, T-017, T-018, T-020 (QG-13); migrations T-203, T-204; log marker scan T-181; index check T-199.', '', '  '))
    o.append(W('- Interface, always: T-191, T-194, T-195, T-196, T-197, T-198 (accessibility, responsive, theme); T-216 (Romanian formatting).', '', '  '))
    if nout: o.append(W('- Scope: T-201 (a disabled feature is absent from the bundle).', '', '  '))
    if pset & {'PA-008', 'PA-003', 'PA-007'}: o.append(W('- Network and secrets: T-176, T-178, T-180, T-177, T-186 (one network door, CSP origins, no telemetry package, no secret in `src/` or `dist/`, fixed search path).', '', '  '))
    if pset & {'PA-015'}: o.append(W('- Device store: T-202, T-244 (schema upgrade keeps a draft; a pending command survives a reload).', '', '  '))
    if pset & {'PA-012', 'PA-013'}: o.append(W('- Deletion and export: T-189, T-190, T-227 (the matrix marks T-189 and T-190 blocked by OD-5).', '', '  '))
    if pset & {'PA-010', 'PA-011', 'PA-020'}: o.append(W('- Authorization changes: T-187, T-224 (denied and not-found look alike; a self-registered trainer reads nothing unshared).', '', '  '))
    kinds = ['SQL tests (stage S3) for each new table, function and policy set', 'unit tests (S1) for each new model file', 'find-it tests (S2) for each new screen']
    e2e = [i for i in L if re.search(r'photo|camera|voice|scan|payment|checkout|subscription|device|sync|booking|OCR', E[i]['name'], re.I)]
    if e2e: kinds.append('end-to-end tests (S5) for the multi-step or device flows (' + ', '.join(e2e) + ')')
    o.append(W('- New tests needed: ' + '; '.join(kinds) + (f'. Entries with no selected register feature in the matrix have no T id yet: {ids(noF)}' if noF else '') + '.', '', '  '))
    # gates
    g = ['QG-13', 'QG-10', 'QG-24', 'QG-07', 'QG-09', 'QG-05', 'QG-15', 'QG-16', 'QG-17']
    if nout: g.append('QG-18')
    if pset & {'PA-007', 'PA-008', 'PA-003', 'PA-009'}: g += ['QG-08', 'QG-12']
    if any(rows[i]['dom'] in ('food', 'strength') for i in L): g.append('QG-26')
    if pset & {'PA-001', 'PA-002', 'PA-004', 'PA-016', 'PA-017', 'PA-018'}: g.append('QG-03')
    g = sorted(set(g))
    o += ['', 'Quality gates (`docs/flow-06/quality-gates.md`):', '']
    for q in g: o.append(W(f'- {q}: {QGT[q]}.', '', '  '))
    big = max(L, key=lambda i: E[i]['eff'])
    o += ['', W(f'Risk: the largest entry is {big} {E[big]["name"]} (effort {E[big]["eff"]}, {round(100 * E[big]["eff"] / eff)} percent of the milestone); ' + (f'open owner items {ids(own)}; ' if own else 'no owner item is named; ') + f'ADR candidates touching it: {len(pas_all)}.'), '']
    sc_ = ['Stop conditions of `docs/flow-07/operating-model.md` 7.2 that the milestone would hit:']
    trig = sorted({ITEM1[q] for q in pset if q in ITEM1})
    sc_.append('item 1 (needs an ADR): ' + (', '.join(trig) + '; and the contract-type questions of the other candidates' if trig else 'only the contract-type questions of the candidates named above') + ';')
    if pset & {'PA-013', 'PA-021'}: sc_.append('item 2 (deletes or rewrites user data, or a migration over existing rows): PA-013 or PA-021;')
    sc_.append('item 3 (owner item): ' + (ids(own) + ' and provider accounts or spend where named' if own else 'none named by the entries') + ';')
    if pset & {'PA-012', 'PA-022'}: sc_.append('item 4 (a domain or legal fact is unknown): ' + ' and '.join(q for q in ('PA-012', 'PA-022') if q in pset) + ';')
    if nout: sc_.append(f'item 7 (outside the approved scope): {nout} entries;')
    sc_.append('item 6 only in `auto` mode, item 5 cannot be predicted.')
    o.append(W(' '.join(sc_)))
    sections.append('\n'.join(o))

tot = sum(s[4] for s in summary)
# ---------- document ----------
d = [MARK, '',
 W('Step S27 of `goals/ritm-feature-plan.md`. Proposals only: no milestone below is approved and nothing here changes the approved scope. '
   'The PM ids are provisional and unchecked by CI. Every number, id list and assignment comes from the script at the end of this section, '
   'which reads the 143 entries of `docs/research/ritm-feature-proposals.md`, the layers and hard edges of the S24 section and the candidate table of S26.'), '',
 '### Rule of the section', '',
 W('Every entry gets one starting class from the first rule that matches: (a) the entry is selected or mixed in the scope column of the proposal table and the '
   'table shows it built or partly built: class A, the opening milestone, to be finished first; (b) its domain is discovery or commerce: class F, deferred domains, last; '
   '(c) one of its ADR candidates is PA-002, PA-010, PA-012 or PA-013, or its Needs ADR bullet names OD-5: class E, the health data basis; '
   '(d) one of its candidates is PA-003, PA-006, PA-007, PA-008 or PA-009, or its bullet names OA-01, OA-06, OD-1, OD-2 or OPEN-322, or it names a provider, account, spend, price or licence: class D, providers, rights and spend; '
   '(e) one of its candidates is PA-011, PA-014, PA-015, PA-020, PA-021 or PA-022, or its bullet names any other owner or OPEN id: class C, open items and narrow ADRs; '
   '(f) it has any other candidate (PA-001, PA-004, PA-016 to PA-019): class B, ADRs the owner can take; (g) otherwise class N, nothing to decide. '
   'PA-005 is the policy question for all entries (S26) and does not set a class. The classes run A, N, B, C, D, E, F, so the gates that the owner clears most easily come first and the legal gate OD-5 comes late. '
   'The sets of candidates in rules (c) to (e) follow the S26 table "Owner questions that block candidates": health data and deletion wait on OD-5 and OPEN-314, provider and catalogue candidates on OPEN-322 and on the provider accounts OA-01 and OA-06, and the open-item candidates on the OPEN items the entries name.'), '',
 W('Dependencies then move entries, never milestones: an entry whose hard need (S24) sits in a later class moves up to that class, so no dependency points to a later milestone (script-asserted). '
   'A class of more than 20 entries is cut in two at the layer where its running count first reaches half, so the milestones stay readable; the cut keeps layers together. '
   'Milestones are numbered in order of class and part. Entries already in the approved scope that move up are named in the prerequisites of the milestone that takes them.'), '',
 W('Scope column of the summary: "all" when every entry is selected, "partly" when some are selected or mixed, "no" when none is. A "mixed" entry maps to several register features and only some are selected, '
   'so a milestone that holds one is "partly" even if all its other entries are selected. "Outside" counts entries marked "not selected" or "not in register"; each needs an owner scope decision (stop condition 7.2 item 7) before it is built.'), '',
 W('Owner items are the OD, OPEN and OA ids found in the Needs ADR bullets of the entries (the same source as S26), minus OD-1 and OD-2, which S26 records as accepted. '
   'The ADR candidates column lists the candidates whose earliest milestone is that milestone; later milestones reuse them. Tests are ids read from `docs/flow-06/test-matrix.md` (the register-feature sections of the entries, and the cross-cutting rows named in each subsection); '
   'quality gates are ids read from `docs/flow-06/quality-gates.md`. Exit criteria use only repository rules, the entries\' own plain explanations and the ids above; no number is invented.'), '',
 '### Summary', '',
 '| PM | Name | Purpose | Entries | Effort sum | Layers | Needs ADR candidates (decided before it starts) | Owner items before it starts | In approved scope? |',
 '| --- | --- | --- | --- | --- | --- | --- | --- | --- |']
for s in summary:
    d.append(f'| {s[0]} | {s[1]} | {s[2]} | {s[3]} | {s[4]} | {s[5][0]} to {s[5][1]} | {", ".join(s[6]) or "none new"} | {", ".join(s[7]) or "none new"} | {s[8]} |')
d.append(f'| Total | | | {sum(s[3] for s in summary)} | {tot} | | | | |')
d += ['', W('Effort: the sums are the S23 scores added up; the scale is relative and a milestone sum is not a time or cost estimate. ' + ' '.join(f'{s[0]} {s[4]} ({round(100 * s[4] / tot)} percent).' for s in summary)), '']
inside = [s[0] for s in summary if s[9] == 'all']; partly = [s[0] for s in summary if s[9] == 'partly']; no = [s[0] for s in summary if s[9] == 'no']
inpm1 = msl(MS[0]); mx = [i for i in inpm1 if sc(i) == 'mix']
late = [i for i in ALL if sc(i) in ('sel', 'mix') and ms[i] != MS[0]]
d += ['### Scope reading', '',
      W(f'Fully inside the approved scope (every entry selected): {ids(inside)}. {MS[0]} is the milestone the approved scope fills: {sum(1 for i in inpm1 if sc(i) == "sel")} selected and {len(mx)} mixed entries; the part of {ids(mx)} that the register does not select needs an owner scope decision. '
        f'Entries that are selected or mixed but sit in a later milestone: ' + '; '.join(f'{i} in {ms[i]} ({"moved up by a hard need" if base[i] != rk[i] else "its own class: not built, or behind a gate"})' for i in late) + '. '
        f'Milestones with no selected entry at all, which need a scope decision for every entry: {ids(no)}. Every other milestone holds at least one entry that needs it. Nothing is approved here; the owner decides scope.'), '',
      W('One case to check with the owner: PF-088 (privacy controls, account deletion and membership screen) is mixed and its register part is selected, but its membership screen reads the entitlement of the PRO entry PF-090, so the S24 hard edge moves the whole entry to the deferred commerce milestones. Splitting the membership screen from the deletion and privacy part would return the selected part to an earlier milestone [VERIFY the edge].'), '']
d += sections
d += ['### Script (S27)', '', '```python', open('/tmp/claude-0/s/748617228305/scratchpad/s27_milestones.py').read().rstrip(), '```', '']
chk = [f'Assertions (script): entries assigned {sum(len(msl(p)) for p in MS)} of {len(ALL)}, each exactly once; milestones {len(MS)}; entries whose milestone is earlier than a hard need: {len(viol)}; '
       f'effort total {tot}; effort over entries {sum(E[i]["eff"] for i in ALL)}.']
d += ['### Output (S27)', '', '```text'] + [textwrap.fill(chk[0], 118)]
for s in summary: d.append(f'{s[0]} {s[1]}: {s[3]} entries, effort {s[4]}, layers {s[5][0]}-{s[5][1]}, scope {s[9]}')
d.append('PA first milestone: ' + ', '.join(f'{q} {pa_first[q]}' for q in sorted(pa_first)))
d += ['```', '']
sec = '\n'.join(d)

# ---------- write: new section at the end, Milestone column of the S26 table ----------
head, tail = plan.split('\n### Candidate table\n', 1)
head += '\n'
tbl, rest = tail.split('### Coverage', 1)
out = []
for l in tbl.split('\n'):
    if l.startswith('| PA-'):
        cc = l.split(' | ')
        cc[6] = pa_first[l[2:8]]
        l = ' | '.join(cc)
    out.append(l)
tbl = '\n'.join(out).rstrip('\n') + '\n\n' + ('' if 'Milestone column (filled in S27)' in tbl else W('Milestone column (filled in S27): the earliest milestone that holds an entry of the candidate, so the decision is due before that milestone starts; the script of the Milestones section computes it as the lowest milestone over the PF entries in the candidate row.') + '\n\n')
body = head + '### Candidate table\n' + tbl + '### Coverage' + rest
open(PLAN, 'w', encoding='utf-8').write(body.rstrip('\n') + '\n\n' + sec)
print(chk[0])
for s in summary: print(s[0], s[1], s[3], s[4], s[5], s[9])
```

### Output (S27)

```text
Assertions (script): entries assigned 143 of 143, each exactly once; milestones 10; entries whose milestone is earlier
than a hard need: 0; effort total 5052; effort over entries 5052.
PM-01 Finish the approved scope: 19 entries, effort 288, layers 0-1, scope partly
PM-02 Nothing to decide: 5 entries, effort 87, layers 0-1, scope no
PM-03 ADRs the owner can take: 18 entries, effort 707, layers 0-3, scope partly
PM-04 Open items and narrow ADRs: 15 entries, effort 486, layers 0-2, scope no
PM-05 Providers, rights and spend (first part): 21 entries, effort 774, layers 0-1, scope partly
PM-06 Providers, rights and spend (second part): 13 entries, effort 427, layers 2-4, scope no
PM-07 Health data basis (first part): 16 entries, effort 936, layers 0-0, scope partly
PM-08 Health data basis (second part): 15 entries, effort 541, layers 1-4, scope partly
PM-09 Deferred domains (first part): 15 entries, effort 654, layers 0-5, scope partly
PM-10 Deferred domains (second part): 6 entries, effort 152, layers 6-8, scope no
PA first milestone: PA-001 PM-01, PA-002 PM-07, PA-003 PM-01, PA-004 PM-01, PA-005 PM-01, PA-006 PM-01, PA-007 PM-01, PA-008 PM-01, PA-009 PM-01, PA-010 PM-01, PA-011 PM-07, PA-012 PM-07, PA-013 PM-01, PA-014 PM-04, PA-015 PM-01, PA-016 PM-03, PA-017 PM-01, PA-018 PM-01, PA-019 PM-10, PA-020 PM-01, PA-021 PM-01, PA-022 PM-05
```
