
### Lose It! — A. Identity

- Name: Lose It! (App Store title "Lose It! – Calorie Counter"; Google Play title "Calorie Counter by Lose It!")
- Developer: FitNow, Inc. (App Store [1]); Google Play shows FitNow, Inc. per search snippet only [3] [VERIFY]
- Category: Health & Fitness (App Store [1]); Play category [VERIFY]
- iOS: https://apps.apple.com/us/app/lose-it-calorie-counter/id297368629 [1]. Found in many regions (US, GB, CA, IE, IT, IL, etc.) via search [2]. Requires iOS 18.0+, iPadOS 18, macOS 15 (M1+), visionOS 2, watchOS 9 [1]. Rated 4.8, about 788K ratings; 245.9 MB; 18+ [1].
- Android: https://play.google.com/store/apps/details?id=com.fitnow.loseit [3]. Free, contains ads and in-app purchases, 10M+ downloads, 4.6 (search snippet only [3]) [VERIFY].
- Web: loseit.com [4] (page blocked; see F). Web Premium sync rules come from a competitor blog only [5].
- Research date: 2026-12-11. Rounds used: 2 of 2 (round 2 re-checked stores and official site; no new feature found beyond round 1).

### Lose It! — B. Feature inventory

| Feature | Description | Tier | Platform | Sources |
| --- | --- | --- | --- | --- |
| Calorie tracking / daily budget | Personalized calorie budget and weight-loss plan from body composition and activity level | Free | iOS; Android and web [VERIFY] | [1][3] |
| Food, exercise, weight logging | Log food, exercise, weight | Free | iOS; Android/web [VERIFY] | [1][5] |
| Food database search | Manual search of a large food database ([5] says 47M+; vendor figure [VERIFY]) | Free per [5]; conflict: store [1] and GB listing [2] list "Barcode scanner and database search" under Premium [VERIFY] | iOS; others [VERIFY] | [1][2][5] |
| Basic macros (carb/protein/fat) | Macro totals in free tracking | Free (per [5]); store text lists macros under tracking | iOS; others [VERIFY] | [1][5] |
| Community and friends / support groups | Friends and support groups confirmed by store [1]; challenges and forums [VERIFY] ([5] only) | Free | iOS; others [VERIFY] | [1][5] |
| Snap It (photo meal logging) | Log a meal from a photo; the name Snap It comes from [5] only [VERIFY] | Premium (GB listing [2], store [1] and [5] all lean Premium) | iOS (listing); Android [VERIFY] | [1][2][5] |
| Voice logging (AI voice / Say It) | Log meals by voice; the name Say It comes from [5] only [VERIFY] | Premium per [1][5] | iOS (listing); Android [VERIFY] | [1][5] |
| Barcode scanner | Scan food barcodes; the name "Scan It" was not found in any source [VERIFY] | Premium (store [1], GB listing [2] and [5] all lean Premium) | iOS (listing); Android [VERIFY] | [1][2][5] |
| Advanced macros and health metrics | Advanced macronutrient and health-metric tracking (blood pressure, glucose, sleep) | Premium | iOS; others [VERIFY] | [1] |
| Micronutrient tracking | Micronutrients | Premium per App Store listing [1]; [5] says micronutrients "not listed" [VERIFY] | iOS; others [VERIFY] | [1][5] |
| Intermittent fasting | Set a fasting plan, track fasts | Premium | iOS; others [VERIFY] | [1][2] |
| Meal planning and targets | Meal targets for macros/calories | Premium | iOS; others [VERIFY] | [1][2] |
| Weight-loss diet plans | Diet plans | Premium | iOS; others [VERIFY] | [1] |
| Fitness app and device syncs | Sync with fitness apps/devices; basic sync free per [5] | Premium (expanded); basic Free per [5] | iOS; others [VERIFY] | [1][5] |
| GLP-1 support | Log GLP-1 medication; view estimated GLP-1 levels | Tier unconfirmed (listed as "newer", not under Premium list) | iOS (listing); others [VERIFY] | [1] |
| Water and sleep tracking | Track water and sleep | Sleep: Premium per App Store listing [1] (health metrics); water: Premium per [5] only [VERIFY] | iOS (sleep); others [VERIFY] | [1][5] |
| Flexible weekly calorie budget | Weekly budget | Premium per [5] only [VERIFY] | [VERIFY] | [5] |
| Insights / pattern detection | Advanced insights | Premium per [5] only [VERIFY] | [VERIFY] | [5] |
| Body measurements | Track measurements | Premium per [5] only [VERIFY] | [VERIFY] | [5] |
| Ad-free experience | No ads (free has ads) | Premium per [5]; Play lists ads [3] | Android; others [VERIFY] | [3][5] |
| Verified-foods filter | Filter database to verified foods | Premium per [5] only [VERIFY] | [VERIFY] | [5] |
| Apple Watch / Mac / Vision builds | App runs on watchOS 9+, macOS 15+, visionOS 2+ | Tier unconfirmed | iOS ecosystem | [1] |
| Cross-platform Premium entitlement | App Store purchase unlocks iOS and web; Google Play purchase unlocks Android and web; web purchase works on all | Premium | All | [5] only [VERIFY] |

Plans and prices: the plan names on the App Store are "Lose It! Premium", "Premium Features", "Premium Lifetime" ("Year of premium features"). The US in-app list shows Premium at $9.99, $11.99, $19.99, $29.99, $39.99 and $79.99; Lifetime at $49.99 and $59.99 [1]. The listing also shows "Premium Features" at $39.99 and "Year of premium features" at $39.99 [1]. Billing periods are mostly unlabelled in [1] [VERIFY]. [5] states $79.99/yr and Lifetime $299.99, which conflicts with [1] [VERIFY]. No official pricing page could be read.

### Lose It! — E. Feature tree

```
Lose It!
├─ Theme: Set up and follow a weight goal
│  └─ Epic: Calorie budget and plan
│     ├─ Feature: Personalized budget and weight-loss plan
│     │  └─ User story: As a user, I want a calorie budget and plan based on my body and activity, so that I know my daily target. [Free] [iOS; Android/web VERIFY] [1][3]
│     └─ Feature: Flexible weekly budget
│        └─ User story: As a user, I want a weekly calorie budget, so that I can shift calories between days. [Premium] [VERIFY] [5][VERIFY]
├─ Theme: Log what I eat
│  ├─ Epic: Manual logging
│  │  ├─ Feature: Food search and logging
│  │  │  └─ User story: As a user, I want to search a food database and log items, so that I track calories. [Free per [5]; store [1] and GB listing [2] list database search under Premium: conflict VERIFY] [iOS; others VERIFY] [1][2][5]
│  │  └─ Feature: Verified-foods filter
│  │     └─ User story: As a user, I want to show only verified foods, so that entries are more reliable. [Premium] [VERIFY] [5][VERIFY]
│  └─ Epic: Fast logging
│     ├─ Feature: Snap It photo logging
│     │  └─ User story: As a user, I want to log a meal from a photo, so that logging is quick. [Premium] [iOS; Android VERIFY] [1][2][5]
│     ├─ Feature: Voice logging
│     │  └─ User story: As a user, I want to log meals by voice, so that I do not type. [Premium] [iOS; Android VERIFY] [1][5]
│     └─ Feature: Barcode scanner
│        └─ User story: As a user, I want to scan a barcode, so that packaged food is logged fast. [Premium] [iOS; Android VERIFY] [1][2][5]
├─ Theme: Understand nutrition
│  ├─ Epic: Macros and nutrients
│  │  ├─ Feature: Basic macros
│  │  │  └─ User story: As a user, I want carb, protein and fat totals, so that I see my intake. [Free] [iOS; others VERIFY] [1][5]
│  │  ├─ Feature: Advanced macros and health metrics
│  │  │  └─ User story: As a user, I want detailed macro and health metrics, so that I tune my diet. [Premium] [iOS; others VERIFY] [1]
│  │  └─ Feature: Micronutrients and insights
│  │     └─ User story: As a user, I want micronutrient data and pattern insights, so that I spot trends. [Premium (micronutrients per [1]; insights per [5] only VERIFY)] [iOS; others VERIFY] [1][5][VERIFY]
│  └─ Epic: Plans and targets
│     ├─ Feature: Meal planning and targets
│     │  └─ User story: As a user, I want meal targets, so that meals fit my macros. [Premium] [iOS; others VERIFY] [1][2]
│     ├─ Feature: Weight-loss diet plans
│     │  └─ User story: As a user, I want a diet plan, so that I follow a structure. [Premium] [iOS; others VERIFY] [1]
│     └─ Feature: Intermittent fasting
│        └─ User story: As a user, I want to set a fasting plan and track fasts, so that I fast alongside food logging. [Premium] [iOS; others VERIFY] [1][2]
├─ Theme: Track body and activity
│  ├─ Epic: Exercise and body
│  │  ├─ Feature: Exercise and weight logging
│  │  │  └─ User story: As a user, I want to log exercise and weight, so that I see progress. [Free] [iOS; others VERIFY] [1][5]
│  │  ├─ Feature: Body measurements, water, sleep
│  │  │  └─ User story: As a user, I want to log measurements, water and sleep, so that I see the full picture. [Premium] [VERIFY] [5][VERIFY]
│  │  └─ Feature: Fitness app and device sync
│  │     └─ User story: As a user, I want to sync fitness apps and devices, so that activity flows in. [Premium (expanded); basic Free per 5] [iOS; others VERIFY] [1][5]
│  └─ Epic: Medication
│     └─ Feature: GLP-1 support
│        └─ User story: As a user on GLP-1 medication, I want to log doses and see estimated levels, so that I track them with food. [Tier unconfirmed] [iOS; others VERIFY] [1]
├─ Theme: Stay motivated
│  └─ Epic: Community
│     └─ Feature: Friends, support groups (challenges, forums VERIFY)
│        └─ User story: As a user, I want friends and support groups, so that I stay accountable. [Free; friends and support groups per [1], challenges and forums VERIFY] [iOS; others VERIFY] [1][5]
└─ Theme: Account and platforms
   ├─ Epic: Plans
   │  ├─ Feature: Ad-free experience
   │  │  └─ User story: As a subscriber, I want no ads, so that the app is cleaner. [Premium] [Android; others VERIFY] [3][5]
   │  └─ Feature: Cross-platform entitlement
   │     └─ User story: As a subscriber, I want Premium on phone and web, so that I use either. [Premium] [All; VERIFY] [5][VERIFY]
   └─ Epic: Apple devices
      └─ Feature: Watch, Mac and Vision builds
         └─ User story: As an iPhone user, I want the app on Watch, Mac and Vision, so that I log on other devices. [Tier unconfirmed] [iOS ecosystem] [1]
```

### Lose It! — F. Gaps and [VERIFY]

- Blocked: loseit.com (all pages, including /premium) and the Lose It! help center (loseit.zendesk.com, 403) could not be fetched. No official pricing page or help article was read.
- Google Play listing fetched truncated; description, category, IAP range and Android feature list are not confirmed. Android tier and platform per feature are [VERIFY] except as noted.
- Web feature set is not confirmed from any official source.
- Photo logging, barcode and fasting/meal planning lean Premium in [1], [2] and [5]; the official Premium comparison was not read. Names Snap It, Say It and Scan It come from [5] only; "Scan It" was not found anywhere [VERIFY].
- Unresolved conflict: food database search is listed under Premium ("Barcode scanner and database search") by store [1] and GB listing [2], but Free in this file per [5] (47M+ foods, [VERIFY]).
- [5] is a competitor blog with an internal date inconsistency ("updated October 30, 2026" yet "2027" in headings).
- Google Play facts (free, ads, 10M+, 4.6, FitNow) rest on a search snippet [VERIFY]. Community: store [1] confirms friends and support groups only; challenges and forums [VERIFY].
- Price conflict: [1] US IAP list ($39.99 and $79.99 Premium; Lifetime $49.99-$59.99) versus [5] ($79.99/yr; Lifetime $299.99). No monthly plan confirmed. A 7-day trial is stated in [5] (competitor blog) [VERIFY]. US IAP list on [1] confirmed ($9.99, $11.99, $19.99, $29.99, $39.99, $79.99; Lifetime $49.99, $59.99; also "Premium Features" $39.99 and "Year of premium features" $39.99).
- Items from [5] only (competitor-published blog) are [VERIFY]: water, weekly budget, insights, measurements, verified-foods filter, 47M database, entitlement rules.
- GLP-1 tier, Apple Watch / Mac / Vision features and Android availability: unconfirmed.
- Region differences not checked. Changelog, timeline and reviews skipped per instruction.

### Lose It! — G. Sources

1. Apple App Store, US listing, Lose It! – Calorie Counter (FitNow, Inc.): https://apps.apple.com/us/app/lose-it-calorie-counter/id297368629 (region US; summarised by fetch, not verbatim)
2. Web search result summaries of App Store regional listings (US, GB, CA, IE, IT, IL, ZA, MY, MT, NG and others): https://apps.apple.com/gb/app/lose-it-calorie-counter/id297368629 (search-engine paraphrase of listing text; secondary)
3. Google Play listing (fetch truncated; details from search snippet): https://play.google.com/store/apps/details?id=com.fitnow.loseit
4. Official site, blocked: https://www.loseit.com/ and https://www.loseit.com/premium/ (HTTP error; not read)
5. NutriScan (competitor) blog, "Lose It pricing 2026 free vs premium": https://nutriscan.app/blog/posts/lose-it-pricing-2026-free-vs-premium-2b4e921555 (independent/competitor; confirm only)
