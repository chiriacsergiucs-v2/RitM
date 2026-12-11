# Dependency classification, PF-049 to PF-096 (S24, part 2)

Rule applied to every entry: HARD = the entry needs, builds on or extends the other PF, or reads or writes a table, column, function or type that the other PF introduces; SOFT = shared existing screen or entity, merge candidate, later extension that follows this entry (recorded as a hard need of that entry), alternative, conditional variant or background. Prerequisites that are not PF entries are ignored.

| Entry | Hard needs | Soft relations | Reasons |
| --- | --- | --- | --- |
| PF-049 | none | PF-031, PF-050, PF-051, PF-053 | soft: shares the transfer export screen and date range; measurement part is a later addition; same history series |
| PF-050 | PF-031 | PF-049, PF-051, PF-053 | PF-031: reads the weight and measurement tables that body-data entries introduce ("the data must exist first"); soft: same series, same print/download action, only a placement alternative if put in transfer |
| PF-051 | none | PF-024, PF-026, PF-031, PF-034, PF-050 | soft: series come from existing food_day_totals and strength sets; body series, goal overlay, trends are optional extensions |
| PF-052 | none | PF-002, PF-022, PF-034, PF-051, PF-077 | soft: derived from existing food_day_totals and strength data via new own views; image sharing is an optional extension under Stories rules; food totals exist today |
| PF-053 | none | PF-031, PF-049, PF-050, PF-051 | soft: composed on the device from existing day views; weight, measurement and progress parts are separate later compositions; same export screen as PF-049 |
| PF-054 | PF-004 | PF-057, PF-061, PF-067, PF-069, PF-072, PF-073 | PF-004: impl reads ingredient quantities of recipes (source_recipe_id) and "depends on recipes or a plan existing first"; soft: alternative list sources (plan, library recipes, per-portion values); delivery and sharing entries follow this one |
| PF-055 | PF-004 | PF-058, PF-067 | PF-004: adds food_recipes.source_url, a column on the Recipe entity that PF-004 introduces; soft: builder and recipe screens only display the field |
| PF-056 | PF-026, PF-067, PF-069 | PF-004, PF-071 | PF-026: filters on the calorie target / remaining energy ("needs the calorie target"); PF-067: filter column is energy_per_portion, introduced by per-portion recipe values; PF-069: curated meal set is food_library_recipes; soft: recipes entity reached via PF-067 and PF-069; PF-071 adds filter arguments to food_meal_ideas and so follows this entry |
| PF-057 | PF-004 | PF-054, PF-061, PF-062, PF-064, PF-066, PF-067 | PF-004: plan items hold a recipe or food reference to food_recipes; soft: per-portion values only displayed; extensions PF-061/062/064/066 and PF-054 follow this plan |
| PF-058 | PF-004, PF-015 | PF-009, PF-065, PF-067, PF-068 | PF-004: the builder is the recipe screen of the custom-foods entry; PF-015: dictation reuses the speech wrapper src/platform/speech introduced by voice logging; soft: per-portion values, shared recipe steps and photos are separate entries; instructions column only |
| PF-059 | PF-004 | PF-067, PF-069, PF-081, PF-084, PF-092 | PF-004: posts carry recipes, which need the recipe entity (F-042 recipe feature); soft: same user-content and social rules as forum and friends; recipe cards and reply notifications are optional |
| PF-060 | PF-026, PF-061, PF-070 | PF-086, PF-087, PF-096 | PF-026: preview content depends on macro targets; PF-061: preview content depends on a generated meal plan; PF-070: preview content depends on a generated meal plan; soft: trial, price and anonymous visitor are context; static sample slice avoids them |
| PF-061 | PF-026, PF-037, PF-057, PF-069 | PF-004, PF-062, PF-063, PF-064, PF-067, PF-070 | PF-026: generator needs targets from the goals entry; PF-037: needs the training schedule; PF-057: plan tables are the user-built plan tables; PF-069: generator needs a recipe set; soft: recipes/per-portion values reached through PF-069; PF-062/063/064/070 extend this generator and need it, not vice versa |
| PF-062 | PF-026, PF-057, PF-061 | none | PF-026: baseline targets come from the goals entry; PF-057: adds planned_slots to food_meal_plans and uses food_meal_plan_items; PF-061: an option on the training-aware plan ("needs that plan to exist first"); soft: none |
| PF-063 | PF-004, PF-056, PF-061 | PF-069, PF-071 | PF-004: adds allergens and cook_minutes columns to food_recipes; PF-056: filter is part of food_meal_ideas introduced by the ideas entry; PF-061: filters live in the plan generator and food_plan_settings it introduces; soft: recipe library tags optional; cook_minutes column shared with PF-071 (mutual) |
| PF-064 | PF-057 | PF-004, PF-061, PF-065, PF-069 | PF-057: adds locked column to food_meal_plan_items and edits plan items; soft: plan may also be PF-061; recipe sets PF-004/069 and PF-065 locking are optional relations |
| PF-065 | PF-004, PF-057 | PF-054, PF-058, PF-061, PF-067, PF-068 | PF-004: adds food_recipe_steps referencing recipes and reads their batch weight; PF-057: derived view over a plan (food_prep_session(plan id)); soft: PF-061 is an alternative plan, PF-067/PF-058/PF-054 share data or merge quantities, PF-068 reuses the steps table and so follows this entry |
| PF-066 | PF-037, PF-057 | PF-034, PF-061, PF-064 | PF-037: needs planned workouts, the training schedule; PF-057: checklist is useless without planned meals (the plan); soft: PF-061 alternative meal plan, PF-034 performed workouts, PF-064 swapping only related |
| PF-067 | PF-004 | PF-058, PF-065, PF-068, PF-069 | PF-004: adds portions column and per-portion view on the recipe entity of the custom-foods entry; soft: builder, library and steps entries relate only by display |
| PF-068 | PF-004, PF-065 | PF-058, PF-067, PF-069 | PF-004: reads the recipe and its steps; PF-065: reads the food_recipe_steps table introduced by the batch-prep entry; soft: per-portion values, instructions column and library recipes are optional |
| PF-069 | PF-004 | PF-056, PF-063, PF-065, PF-067, PF-068, PF-071 | PF-004: food_library_recipes mirrors food_recipes and Copy to my recipes writes into it; soft: per-portion values, steps, filters and ideas relate by shared data; PF-056/071/063 read the library and follow it |
| PF-070 | PF-026, PF-057, PF-061, PF-069 | PF-004, PF-075 | PF-026: generator needs targets and the goals table; PF-057: uses the plan tables of the user-built plan; PF-061: lives in the plan generator of the training-aware plan; PF-069: needs a recipe source (library recipes); soft: PF-075 is a merge candidate and builds on this entry; PF-004 reached via PF-069 |
| PF-071 | PF-004, PF-056, PF-069 | PF-061, PF-063 | PF-004: adds the same columns to food_recipes; PF-056: adds filter arguments to food_meal_ideas; PF-069: adds cook_minutes and cost_level to food_library_recipes; soft: PF-061/PF-063 share cook_minutes column (PF-063 mutual) |
| PF-072 | PF-054 | PF-073 | PF-054: sends the grocery list built by the list entry; soft: sharing of the same list is a parallel entry |
| PF-073 | PF-004, PF-054 | PF-067, PF-069, PF-078, PF-084 | PF-004: shares recipes; PF-054: shares lists (object type list in food_shares); soft: PF-067/069 recipes are variants; PF-078 and PF-084 use the same person-to-person concept (mutual) |
| PF-074 | none | PF-057, PF-061, PF-065, PF-070 | soft: capability undescribed: batch prep or diet type for plans are alternatives, all conditional |
| PF-075 | PF-057, PF-070 | PF-026, PF-031, PF-061 | PF-057: food_apply_template creates a draft plan in the plan tables; PF-070: plan template generated by the goal-based plan generator; soft: PF-061 generator reached via PF-070; goal and weight are only data inputs |
| PF-076 | none | PF-057, PF-078, PF-079, PF-080, PF-092 | soft: existing trainer mechanism is the base; PF-079 export, PF-092 notices, PF-078/080 relationship kinds and PF-057 plans are related or later; coaching plans are non-PF |
| PF-077 | none | PF-002, PF-009, PF-052 | soft: day values come from existing getFoodDay; PF-052 summary image and PF-009 photos only share the Stories rules |
| PF-078 | none | PF-004, PF-073, PF-084 | soft: friend relationship kind is an alternative design to PF-084; PF-073 same sharing concept; PF-004 only for sharing a food library (sub-part) |
| PF-079 | none | PF-049, PF-053, PF-057, PF-076 | soft: plan entity is the non-PF coaching_plans it introduces; PF-076, PF-057, PF-049, PF-053 supply a specialist, a client plan or a print pattern only |
| PF-080 | none | PF-076, PF-078, PF-084, PF-092 | soft: all other relationship kinds are alternatives that change the same authorization model; PF-092 reminders optional |
| PF-081 | none | PF-059, PF-084, PF-092 | soft: same moderation rules as PF-059, merge candidate with PF-084, reply notifications optional |
| PF-082 | none | PF-007, PF-009, PF-024, PF-052, PF-056, PF-083, PF-092 | soft: reads person week through RLS from existing data; PF-052/024/056/007/009/083/092 supply optional inputs, content or delivery |
| PF-083 | none | PF-069, PF-082, PF-087, PF-090 | soft: cheapest slice needs no commerce; recipe content, entitlement gating and the AI coach are conditional or optional |
| PF-084 | none | PF-059, PF-073, PF-078, PF-081 | soft: merge candidate with PF-078 and PF-081; same community rules as PF-059; sharing concept of PF-073 |
| PF-085 | none | PF-086, PF-087, PF-090 | soft: ads do not exist; paid-tier entries are context only if a tier were ever chosen |
| PF-086 | none | PF-060, PF-087, PF-090, PF-091 | soft: it prices the subscription entries PF-087/090/091 (they need it, not the reverse); PF-060 shows the offer |
| PF-087 | PF-086, PF-092 | PF-090, PF-091, PF-096 | PF-086: commerce_entitlements.plan_code refers to the plans entry; PF-092: the two-week notification re-prompt depends on the reminder entry; soft: PF-090/PF-091 build on this entitlement table; PF-096 first-run state is not needed for the walkthrough flag on identity_profiles |
| PF-088 | PF-090 | PF-049, PF-087, PF-096 | PF-090: membership screen reads commerce_get_my_entitlement() introduced by the PRO entry; soft: PF-049 export right, PF-087/PF-091 commerce context, PF-096 anonymous-account purge is its own job (mutual) |
| PF-089 | none | PF-087, PF-090 | soft: mailto support line needs no tier; priority by tier is conditional on PF-090/PF-087 |
| PF-090 | PF-086, PF-087 | PF-085, PF-091 | PF-086: commerce_feature_gates.required_plan refers to plans; PF-087: needs the commerce_entitlements record and checkout of the subscription entry; soft: PF-091 builds on this; PF-085 nothing to remove |
| PF-091 | PF-087, PF-090 | PF-036, PF-094 | PF-087: same commerce_entitlements table; PF-090: checked by private.has_entitlement introduced by the PRO entry; soft: native shell (PF-036) and web access (PF-094) are context |
| PF-092 | none | PF-040, PF-066, PF-087, PF-094 | soft: water log (PF-040), re-prompt (PF-087), planned-meal prompts (PF-066) and service worker (PF-094) are optional or later; F-056 exists today |
| PF-093 | none | PF-002, PF-094 | soft: installed web app and journal-today data exist already (PF-094, PF-002); shares service worker with PF-094 |
| PF-094 | none | PF-091, PF-093 | soft: access already built; PF-093 shares the service worker, PF-091 entitlement spans devices |
| PF-095 | none | PF-005, PF-028, PF-092 | soft: per-day goals are a separate item; saved meals share the meal-group row; identity preference record is only a nearest home |
| PF-096 | none | PF-060, PF-088 | soft: purge of abandoned accounts is its own job (PF-088); visitor preview (PF-060) optional |

## Mutual pairs

Both entries name each other and both directions are soft (no hard edge either way):

- PF-049 / PF-050
- PF-049 / PF-053
- PF-050 / PF-051
- PF-050 / PF-053
- PF-052 / PF-077
- PF-054 / PF-057
- PF-058 / PF-065
- PF-058 / PF-067
- PF-058 / PF-068
- PF-059 / PF-081
- PF-059 / PF-084
- PF-060 / PF-086
- PF-060 / PF-096
- PF-061 / PF-064
- PF-063 / PF-069
- PF-063 / PF-071
- PF-065 / PF-067
- PF-067 / PF-068
- PF-067 / PF-069
- PF-068 / PF-069
- PF-073 / PF-078
- PF-073 / PF-084
- PF-076 / PF-079
- PF-076 / PF-080
- PF-078 / PF-084
- PF-081 / PF-084
- PF-082 / PF-083
- PF-085 / PF-090
- PF-088 / PF-096
- PF-091 / PF-094
- PF-093 / PF-094
