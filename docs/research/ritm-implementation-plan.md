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
