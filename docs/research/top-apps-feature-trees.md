# Competitor features: top food and exercise trackers (feature trees)

Research input only; it does not change Ritm's scope or feature register. Companion to
`docs/research/competitor-features.md` (Eat & Track). Feature tree only: no change timelines and no review appraisal.

## How the three apps were chosen

Owner request: the top 3 similar apps worldwide, ranked by downloads across iOS, Android and web. No readable source ranks
food and exercise trackers by worldwide downloads on all platforms (Appfigures, Sensor Tower and Similarweb dashboards
were not accessible). Evidence found, 2026-12-11, metrics not comparable and never summed:

- **MyFitnessPal (firm #1):** 23.3M downloads on both stores, Nov 2024 to Nov 2025, rank 6 of Health & Fitness
  (AppTweak: https://www.apptweak.com/en/reports/most-downloaded-health-fitness-apps); Semrush 6.38M web visits in
  Jun 2025 and Similarweb 8.9M in Nov 2025 (secondary pages).
- **YAZIO (provisional #2):** Statista 2025 ranks it 2nd in calorie and weight tracker downloads (figures masked,
  search snippet only); Google Play 50M+ (Android-only, cumulative); company-stated ~95M to 100M users (secondary,
  conflicting).
- **Lose It! (provisional #3):** company-stated 57M members (secondary report); Google Play 10M+. fatsecret has
  Google Play 50M+ and no other data; the tie with Lose It! could not be broken, and the owner chose Lose It!.

Ranks 2 and 3 are the owner's choice from low-confidence evidence `[VERIFY]`.

## Review status

These trees were not independently reviewed (the goal's C3 review ran only for Eat & Track). Official pricing and
help-center pages returned 403 for several apps, and Google Play pages returned only titles, so Android, web and many tiers
are `[VERIFY]`.

## 1. MyFitnessPal

### A. Identity

- Name: MyFitnessPal (store title: "MyFitnessPal: Calorie Counter") [2]
- Developer: MyFitnessPal, Inc. [2]; Category (App Store): Health & Fitness [2]
- Links: App Store https://apps.apple.com/us/app/myfitnesspal-calorie-counter/id341232718 [2]; Google Play https://play.google.com/store/apps/details?id=com.myfitnesspal.android [3, page not readable]; web https://www.myfitnesspal.com [5]
- Platforms: iPhone, iPad, Apple Watch [2]; Wear OS mentioned in App Store description [2]; Android and web: existence [VERIFY] (Play page unreadable; web per user brief)
- Plan names found: Free, Premium, Premium+ [1][4]
- Research date: 2026-12-11. Rounds used: 2 of max 2.

### B. Feature inventory

Prices (US, official pages): Premium $79.99/yr, $19.99/mo [1]; Premium+ $99.99/yr, $24.99/mo [4]. Store IAP also lists $9.99 and $49.99 Premium items [2] (meaning [VERIFY]). Trial: 7 days [1][5]; a search snippet of a help article says 1 month [7] [VERIFY].

| Feature | Description | Tier | Platform | Sources |
|---|---|---|---|---|
| Calorie/food diary and food search | Log food, search from home screen | Free | iOS [2]; web/Android [VERIFY] | [2][5] |
| Food database | 20.5M+ foods incl. restaurant dishes (homepage also says 18M) | Free | iOS [2] | [2][5] |
| Macro, vitamin, micronutrient tracking | Daily nutrient tracking | Free | Platform [VERIFY] | [5] |
| Custom nutrient targets (protein, sodium, fiber) | Targets beyond calories | Tier [VERIFY] (store text) | iOS [2] | [2] |
| Custom Macro Goals | Custom macro goals; grams or %, per-weekday goals | Premium | Platform [VERIFY] | [1][2][5] |
| Net Carbs Mode | Subtracts fiber and sugar-alcohol carbs | Premium | iOS [2]; others [VERIFY] | [1][2] |
| Quick-log macros/calories per meal | Quick add | Premium | [VERIFY] | [1] |
| Multi-day logging | Repeat food for up to 7 days | Premium | [VERIFY] | [1][4] |
| Water tracker | Water intake | Free | [VERIFY] | [2][5] |
| Weight goal tracking | Weight goals | Free | [VERIFY] | [5] |
| BMR/BMI calculators | Set calorie and weight goals | Free | [VERIFY] | [5] |
| Exercise tracking | Workouts, steps, calorie burn | Free | iOS [2] | [1][2][5] |
| Save own foods and recipes | Custom foods, recipes | Free | [VERIFY] | [5] |
| In-app recipes | "2K+" recipes (homepage) | Free | [VERIFY] | [5] |
| Community forum | Forum | Free | [VERIFY] | [5] |
| Integrations (40+) | Apple Health, Garmin, Google Health, Health Connect, Samsung Health, Strava, Fitbit, smart scales | Free | iOS/Android partly implied by names [VERIFY] | [2][5] |
| Barcode Scan | Scan packaged foods | Premium (Premium-only since 2022-10-01) | [VERIFY] | [1][5][8] |
| Meal Scan | Photo of a meal to log | Premium (per [1]); homepage states no tier [5] | [VERIFY] | [1][2][5] |
| Voice Log | Log by speaking | Premium (per [1]); homepage states no tier [5] | [VERIFY] | [1][2][5] |
| AI Coach | Nutrition/workout guidance, fridge-photo meal ideas, weekly insights | Premium (per [1]); store [2] states no tier | iOS [2] | [1][2][5] |
| Intermittent fasting tracker | Fasting timer | Premium | iOS [2] | [1][2][5] |
| Ad-free logging | No ads | Premium | [VERIFY] | [1][2][4] |
| GLP-1 support | Log medication, side effects, reminders | Tier unconfirmed | iOS [2] | [2][5] |
| Meal planner / Meal Plan Builder | Custom meal plans, auto meal-plan logging | Premium+ | [VERIFY] | [2][4] |
| 1,500+ recipes | Premium+ recipe library | Premium+ | [VERIFY] | [2][4] |
| Budget/time-friendly meal options | Meal plan filters | Premium+ | [VERIFY] | [4] |
| Automated grocery/ingredient lists | Lists from plans | Premium+ | [VERIFY] | [4] |
| Grocery app syncing / delivery | U.S. only | Premium+ | [VERIFY] | [2][4] |
| Recipe and grocery list sharing | Share | Premium+ | [VERIFY] | [4] |
| Meal Prep Mode, Diet Preference | Listed Premium+ in a help-center snippet | Premium+ | [VERIFY] | [6] |
| Downloadable progress reports | Reports | Premium+ page lists it under both plans; Premium page [1] omits it | [VERIFY] | [4] |
| Priority customer support | Support | Premium and Premium+ | n/a | [4][7] |
| Wearable apps | Apple Watch; Wear OS mentioned | Tier [VERIFY] | iOS [2] | [2] |

### E. Feature tree

```
MyFitnessPal
├─ Log what I eat
│  ├─ Diary and search
│  │  ├─ Food diary
│  │  │  └─ As a member, I want to log food from a searchable database, so that I can track calories [Free] [iOS; others VERIFY] [2][5]
│  │  ├─ Own foods and recipes
│  │  │  └─ As a member, I want to save my own foods and recipes, so that I can re-log them [Free] [VERIFY] [5]
│  │  └─ Water
│  │     └─ As a member, I want to log water, so that I track hydration [Free] [VERIFY] [5]
│  ├─ Fast logging
│  │  ├─ Barcode Scan
│  │  │  └─ As a member, I want to scan a barcode, so that I skip manual search [Premium] [VERIFY] [1][8]
│  │  ├─ Meal Scan
│  │  │  └─ As a member, I want to photograph a meal to log it, so that logging is quick [Premium] [VERIFY] [1][2]
│  │  ├─ Voice Log
│  │  │  └─ As a member, I want to log by speaking, so that logging is hands-free [Premium] [VERIFY] [1]
│  │  └─ Multi-day and quick-add
│  │     └─ As a member, I want to repeat food for up to 7 days and quick-add macros, so that I save time [Premium] [VERIFY] [1]
│  └─ Ad-free
│     └─ As a member, I want ad-free logging, so that I am not interrupted [Premium] [VERIFY] [1][2]
├─ Reach my nutrition goals
│  ├─ Targets
│  │  ├─ Custom Macro Goals
│  │  │  └─ As a member, I want per-day macro goals in grams or %, so that I follow my plan [Premium] [VERIFY] [1]
│  │  ├─ Net Carbs Mode
│  │  │  └─ As a member, I want fiber and sugar-alcohol carbs subtracted, so that I track net carbs [Premium] [iOS; others VERIFY] [1][2]
│  │  └─ Goal calculators
│  │     └─ As a member, I want BMR/BMI-based calorie and weight goals, so that I start with a target [Free] [VERIFY] [5]
│  ├─ Fasting
│  │  └─ As a member, I want an intermittent fasting tracker, so that I time my fasts [Premium] [iOS; others VERIFY] [1][2]
│  └─ Coaching
│     ├─ AI Coach
│     │  └─ As a member, I want nutrition guidance from my diary, so that I get tailored advice [Premium (VERIFY)] [iOS; others VERIFY] [1][2]
│     └─ GLP-1 support
│        └─ As a member on GLP-1 medication, I want to log doses and side effects, so that I track them [Tier unconfirmed] [iOS] [2]
├─ Plan meals (Premium+)
│  ├─ Meal planner
│  │  └─ As a member, I want a custom meal plan with automatic logging, so that I follow it easily [Premium+] [VERIFY] [4]
│  ├─ Recipes
│  │  └─ As a member, I want 1,500+ recipes with budget/time options, so that I cook to plan [Premium+] [VERIFY] [4]
│  └─ Groceries
│     └─ As a member, I want automated grocery lists, app syncing (U.S.) and sharing, so that I shop faster [Premium+] [VERIFY] [4]
├─ Track exercise and body
│  ├─ Exercise tracking
│  │  └─ As a member, I want to log workouts and steps, so that I see calories burned [Free] [iOS; others VERIFY] [2][5]
│  ├─ Weight goals
│  │  └─ As a member, I want to track weight against a goal, so that I see progress [Free] [VERIFY] [5]
│  └─ Integrations
│     └─ As a member, I want to sync 40+ apps and devices, so that data flows in [Free] [VERIFY] [2][5]
├─ Review and support
│  ├─ Progress reports
│  │  └─ As a member, I want downloadable progress reports, so that I can share them [Premium+ (also Premium per [4]) VERIFY] [VERIFY] [4]
│  ├─ Priority support
│  │  └─ As a paying member, I want priority support, so that issues are resolved faster [Premium] [n/a] [4][7]
│  └─ Community
│     └─ As a member, I want a community forum, so that I get peer support [Free] [VERIFY] [5]
```

### F. Gaps and [VERIFY]

- Blocked (HTTP 403): help-center articles [6][7] (only search snippets seen), /pricing [9]. Google Play page [3] returned no content, so Android features, IAP list and version are unconfirmed.
- Web vs Android vs iOS differences: no source read; platform shown only where the App Store listing [2] supports it.
- Tier of Meal Scan, Voice Log, AI Coach: Premium page [1] says Premium; homepage [5] and store [2] state no tier.
- Premium+ vs Premium on progress reports: [1] omits, [4] lists in both.
- Premium trial length 7 days [1][5] vs 1 month snippet [7]; IAP prices $9.99/$49.99 [2] unexplained.
- Database size 18M vs 20.5M [5]; "In-app recipes 2K+" [5] vs 1,500+ Premium+ [4].
- Challenges: not mentioned on homepage [5]; not confirmed either way.
- Out of scope per brief: changelog and review appraisal. Round 2 added no new feature beyond the barcode policy source [8].

### G. Sources

1. https://www.myfitnesspal.com/premium (fetched 2026-12-11)
2. https://apps.apple.com/us/app/myfitnesspal-calorie-counter/id341232718 (US region, v26.49.0)
3. https://play.google.com/store/apps/details?id=com.myfitnesspal.android (no content returned)
4. https://www.myfitnesspal.com/premium-plus
5. https://www.myfitnesspal.com/
6. https://support.myfitnesspal.com/hc/en-us/articles/34889191368077-What-s-the-difference-between-Free-Premium-and-Premium (403; search snippet only)
7. https://support.myfitnesspal.com/hc/en-us/articles/34347930588557-Premium (403; search snippet only)
8. https://blog.myfitnesspal.com/barcode-scan-moving-to-myfitnesspal-premium/ (search snippet only, not opened)
9. https://www.myfitnesspal.com/pricing (403)

## 2. YAZIO

### A. Identity

- Name: YAZIO (App Store title "Yazio: AI Calorie Tracker"; earlier title seen in search results: "YAZIO Calorie Counter & Diet") [1][7]
- Developer: YAZIO (App Store seller shown as YAZIO GmbH) [1]
- Category: Health & Fitness (App Store) [7]
- App Store: https://apps.apple.com/app/id946099227 (id946099227); found in regions US, GB, RO and others (search results listed US, GB, RO, AU, NZ, IN, HK, UA, PL, BG, AE, ZA, QA, and more) [1][8]
- Google Play: https://play.google.com/store/apps/details?id=com.yazio.android (title "Yazio: AI Calorie Tracker"); page content could not be read, see F [2][9]
- Web: https://www.yazio.com/en (marketing site with calculators and foods database; account login and cancel pages exist under /en/app/account/) [3]
- Platforms: iOS (iPhone iOS 16+, iPad iPadOS 16+, Apple Watch watchOS 9+) [1]; Android [3]; web (website, calculators, foods database; whether the diary runs in a browser is [VERIFY]) [3]
- Research date: 2026-12-11. Rounds: 2 (round 2 found no new feature).

### B. Feature inventory

| Feature | Description | Tier | Platform | Sources |
| --- | --- | --- | --- | --- |
| Food diary and calorie goals | Log meals, adjustable calorie goals | Free | iOS (Android [VERIFY]) | [1][4] |
| Food database | Listing claims 4 million+ items; web has a foods database page | Free | iOS, web | [1][3] |
| Barcode scanner | Log food by barcode | Free per listing; one review says free, an aggregate comparison says no. Unconfirmed | iOS; Android [VERIFY] | [1][6][5] |
| Macro and nutrition analysis | Macro and nutrient breakdown | Free | iOS | [1] |
| Food ratings | Rating of logged foods | Free | iOS | [1] |
| Custom meals | Save own meals | Free | iOS | [1] |
| Step, workout and symptom tracking | Manual tracking of steps, workouts, symptoms | Free | iOS | [1] |
| Water tracker and reminders | Water intake with reminders | Free | iOS, general | [1][3] |
| Visual history insights | History charts | Free | iOS | [1] |
| AI photo food logging | Estimates portions, calories, nutrients from a photo | Pro per one search summary of the listing; a review says it moved from free to Pro; the web page does not state a tier. Tier: unconfirmed | iOS, web mention | [3][6][10] |
| Fasting tracker | Timers and plans (16:8, 5:2, 6:1), meal-timing reminders | Free per listing; advanced protocols Pro per aggregate site (unverified) | iOS, web mention | [1][3][5] |
| Recipes | 2,900+ recipes (listing), 3,000+ (web), filters, cooking mode | Listing lists under free tools; help center says recipe database is PRO. Tier: unconfirmed, probably Free with limits [VERIFY] | iOS, web mention | [1][3][4] |
| Smart grocery list | Shopping list from recipes | Free per listing [VERIFY] | iOS | [1] |
| Meal plans | Custom meal plans for goals | Pro | iOS | [1][10] |
| Advanced calorie tracker and calorie deficit tools | Extra tracking tools | Pro | iOS | [1] |
| Custom calorie plan | Personal plan | Pro | iOS | [1] |
| In-depth food analysis | Deeper nutrient analysis | Pro | iOS | [1] |
| Fitbit, Garmin and other sync | Automatic step and activity import | Pro | iOS; Android [VERIFY] | [1][3] |
| Mood, symptom and body metric tracking | Extra tracked values | Pro | iOS | [1] |
| Long-term trend insights | Long-range analysis | Pro | iOS | [1] |
| Ad-free experience | No ads | Pro (free tier shows ads, per aggregate source) | iOS | [1][5] |
| Nutrition coach | Coaching content | Pro per one search summary of the listing [VERIFY] | iOS | [10] |
| Calculators | BMI, ideal weight, calorie intake, calories burned | Free (web pages, no login stated) | Web | [3] |
| Apple Watch and iPad apps | Companion and tablet apps | Tier unconfirmed | iOS | [1] |
| Instant start without signup | Use before registering | Free | iOS | [7] |
| Data export | Export own data | Pro per aggregate site only [VERIFY] | unconfirmed | [5] |

Plans (iOS in-app purchases, US store, names "12 Months", "3 Months", "Semi-Annual", "YAZIO PRO"; prices listed without mapping to plan: $11.90, $23.90, $23.99, $29.99, $32.99, $34.99, $47.90) [1]. A 7-day free trial is claimed only by an aggregate site [VERIFY] [10]. Help center states calorie-counting functions are always free and PRO covers additional values, features and recipe database [4].

### E. Feature tree

```
YAZIO
├─ Theme: Track what I eat and drink
│  ├─ Epic: Food diary
│  │  ├─ Feature: Daily food log with goals
│  │  │  └─ As a user, I want to log meals against an adjustable calorie goal, so that I stay within my target. [Free] [iOS] [1][4]
│  │  ├─ Feature: Food database and barcode
│  │  │  ├─ As a user, I want to search a large food database, so that I log food quickly. [Free] [iOS, web] [1][3]
│  │  │  └─ As a user, I want to scan a barcode, so that I avoid typing. [Free, unconfirmed] [iOS] [1][5][6] [VERIFY]
│  │  ├─ Feature: AI photo logging
│  │  │  └─ As a user, I want to snap a photo to estimate calories, so that logging takes seconds. [Tier unconfirmed, likely Pro] [iOS] [3][10] [VERIFY]
│  │  ├─ Feature: Custom meals
│  │  │  └─ As a user, I want to save my own meals, so that I reuse them. [Free] [iOS] [1]
│  │  └─ Feature: Water tracker
│  │     └─ As a user, I want to log water and get reminders, so that I stay hydrated. [Free] [iOS] [1]
│  └─ Epic: Understand my intake
│     ├─ Feature: Macro and nutrition analysis
│     │  └─ As a user, I want macro and nutrient breakdowns and food ratings, so that I judge my diet. [Free] [iOS] [1]
│     ├─ Feature: In-depth analysis
│     │  └─ As a user, I want deeper food analysis and long-term trends, so that I see patterns. [Pro] [iOS] [1]
│     └─ Feature: History insights
│        └─ As a user, I want visual history, so that I see progress. [Free] [iOS] [1]
├─ Theme: Move and measure my body
│  ├─ Epic: Activity
│  │  ├─ Feature: Manual steps, workouts
│  │  │  └─ As a user, I want to record steps and workouts, so that calories burned count. [Free] [iOS] [1]
│  │  └─ Feature: Tracker sync
│  │     └─ As a user, I want Fitbit, Garmin and others to sync, so that activity is automatic. [Pro] [iOS] [1][3]
│  └─ Epic: Body and wellbeing
│     └─ Feature: Mood, symptom, body metrics
│        └─ As a user, I want to track mood, symptoms and body metrics, so that I link them to food. [Pro; symptoms basic listed Free] [iOS] [1]
├─ Theme: Build habits
│  └─ Epic: Fasting
│     └─ Feature: Fasting timer and plans
│        └─ As a user, I want fasting timers (16:8, 5:2, 6:1) and meal-timing reminders, so that I keep a fasting routine. [Free basic; advanced unconfirmed] [iOS] [1][3][5] [VERIFY]
├─ Theme: Plan what to eat
│  ├─ Epic: Recipes
│  │  └─ Feature: Recipe library and grocery list
│  │     └─ As a user, I want filtered recipes, cooking mode and a grocery list, so that I cook to my goal. [Tier unconfirmed] [iOS, web mention] [1][3][4] [VERIFY]
│  └─ Epic: Meal plans
│     └─ Feature: Custom meal plan and calorie plan
│        └─ As a user, I want a plan built for my goal, so that I do not plan alone. [Pro] [iOS] [1]
├─ Theme: Tools without an account
│  └─ Epic: Web calculators
│     └─ Feature: BMI, ideal weight, calorie intake, calories burned
│        └─ As a visitor, I want calculators on the website, so that I get estimates before installing. [Free] [Web] [3]
└─ Theme: Plan and account
   ├─ Epic: Subscription
   │  └─ Feature: PRO subscription and ad removal
   │     └─ As a user, I want to subscribe to PRO to unlock extras and remove ads, so that I get the full app. [Pro] [iOS; Android, web [VERIFY]] [1][3][4]
   └─ Epic: Devices
      └─ Feature: Apple Watch and iPad
         └─ As an Apple user, I want watch and tablet apps, so that I log on any device. [Tier unconfirmed] [iOS] [1] [VERIFY]
```

### F. Gaps and [VERIFY]

- Blocked: Google Play listing returned only the title (twice); no Android-specific features, in-app purchase list, plan prices or tier differences read. Android column is [VERIFY].
- Blocked: help center article returned HTTP 403; only its search-result snippet is used [4]. https://www.yazio.com/en/pro returned 404; no official pricing page was found, so plan prices on yazio.com are not confirmed.
- App Store prices could not be mapped to plan names or regions [1].
- Tier of barcode scanner, AI photo, fasting, recipes, grocery list, data export, nutrition coach is conflicting or unconfirmed; the aggregate comparison [5] is a competitor's marketing page and is used only as a flag.
- Whether the full diary works in a web browser is not confirmed; the site shows calculators, foods and an account area [3].
- Reviews (Trustpilot [6]) used only from a search snippet.
- Recipe counts differ: 2,900+ (store) vs 3,000+ (web).
- Free trial availability claimed only by aggregate [10]; web page has a trial parameter only [3].

### G. Sources

1. Apple App Store, YAZIO listing, US store: https://apps.apple.com/app/id946099227 (fetched 2026-12-11)
2. Google Play listing: https://play.google.com/store/apps/details?id=com.yazio.android (title only read)
3. YAZIO website, English: https://www.yazio.com/en
4. YAZIO help center, "Why do I have to pay for YAZIO PRO": https://help.yazio.com/hc/en-us/articles/360000592809-Why-do-I-have-to-pay-for-YAZIO-PRO (snippet via search only; page 403)
5. Nutrola, "Yazio Free vs PRO" (competitor marketing, unverified): https://nutrola.app/en/blog/yazio-free-vs-pro-what-do-you-actually-get
6. Trustpilot reviews, YAZIO (search snippet): https://www.trustpilot.com/review/yazio.com?page=5
7. Apple App Store listing, US store alternate URL, category and rating: https://apps.apple.com/us/app/yazio-calorie-counter-diet/id946099227
8. Apple App Store, Romania: https://apps.apple.com/RO/app/id946099227 (listed in search results; not opened)
9. Google Play, English: https://play.google.com/store/apps/details?id=com.yazio.android&hl=en (title only)
10. Search summary of App Store listings and aggregate sites (web search, 2026-12-11), including https://nutriscan.app/blog/posts/yazio-pricing-2026-free-vs-pro-what-pro-unlocks-33b26f8fc7 (not opened)

## 3. Lose It!

### A. Identity

- Name: Lose It! (App Store title "Lose It! – Calorie Counter"; Google Play title "Calorie Counter by Lose It!")
- Developer: FitNow, Inc. (App Store [1]); Google Play shows FitNow, Inc. per search snippet [3]
- Category: Health & Fitness (App Store [1]); Play category [VERIFY]
- iOS: https://apps.apple.com/us/app/lose-it-calorie-counter/id297368629 [1]. Found in many regions (US, GB, CA, IE, IT, IL, etc.) via search [2]. Requires iOS 18.0+, iPadOS 18, macOS 15 (M1+), visionOS 2, watchOS 9 [1]. Rated 4.8, about 788K ratings; 245.9 MB; 18+ [1].
- Android: https://play.google.com/store/apps/details?id=com.fitnow.loseit [3]. Free, contains ads and in-app purchases, 10M+ downloads, 4.6 (snippet) [3].
- Web: loseit.com [4] (page blocked; see F). Web Premium sync rules come from a competitor blog only [5].
- Research date: 2026-12-11. Rounds used: 2 of 2 (round 2 re-checked stores and official site; no new feature found beyond round 1).

### B. Feature inventory

| Feature | Description | Tier | Platform | Sources |
| --- | --- | --- | --- | --- |
| Calorie tracking / daily budget | Personalized calorie budget and weight-loss plan from body composition and activity level | Free | iOS; Android and web [VERIFY] | [1][3] |
| Food, exercise, weight logging | Log food, exercise, weight | Free | iOS; Android/web [VERIFY] | [1][5] |
| Food database search | Manual search of a large food database (5 says 47M+; vendor figure [VERIFY]) | Free | iOS; others [VERIFY] | [5] |
| Basic macros (carb/protein/fat) | Macro totals in free tracking | Free (per [5]); store text lists macros under tracking | iOS; others [VERIFY] | [1][5] |
| Community and friends / support groups | Friends, support groups, challenges, forums | Free | iOS; others [VERIFY] | [1][5] |
| Snap It (photo meal logging) | Log a meal from a photo | Premium per [1] summary and [5]; one search snippet says free [2]; tier conflicting [VERIFY] | iOS (listing); Android [VERIFY] | [1][2][5] |
| Voice logging (AI voice / Say It) | Log meals by voice | Premium per [1][5] | iOS (listing); Android [VERIFY] | [1][5] |
| Barcode scanner (Scan It) | Scan food barcodes | Premium per [1]; [5] says new free accounts may not have it; [2] says core feature; conflicting [VERIFY] | iOS (listing); Android [VERIFY] | [1][2][5] |
| Advanced macros and health metrics | Advanced macronutrient and health-metric tracking | Premium | iOS; others [VERIFY] | [1] |
| Micronutrient tracking | Micronutrients | Premium per [5] only [VERIFY] | [VERIFY] | [5] |
| Intermittent fasting | Set a fasting plan, track fasts | Premium | iOS; others [VERIFY] | [1][2] |
| Meal planning and targets | Meal targets for macros/calories | Premium | iOS; others [VERIFY] | [1][2] |
| Weight-loss diet plans | Diet plans | Premium | iOS; others [VERIFY] | [1] |
| Fitness app and device syncs | Sync with fitness apps/devices; basic sync free per [5] | Premium (expanded); basic Free per [5] | iOS; others [VERIFY] | [1][5] |
| GLP-1 support | Log GLP-1 medication; view estimated GLP-1 levels | Tier unconfirmed (listed as "newer", not under Premium list) | iOS (listing); others [VERIFY] | [1] |
| Water and sleep tracking | Track water and sleep | Premium per [5] only [VERIFY] | [VERIFY] | [5] |
| Flexible weekly calorie budget | Weekly budget | Premium per [5] only [VERIFY] | [VERIFY] | [5] |
| Insights / pattern detection | Advanced insights | Premium per [5] only [VERIFY] | [VERIFY] | [5] |
| Body measurements | Track measurements | Premium per [5] only [VERIFY] | [VERIFY] | [5] |
| Ad-free experience | No ads (free has ads) | Premium per [5]; Play lists ads [3] | Android; others [VERIFY] | [3][5] |
| Verified-foods filter | Filter database to verified foods | Premium per [5] only [VERIFY] | [VERIFY] | [5] |
| Apple Watch / Mac / Vision builds | App runs on watchOS 9+, macOS 15+, visionOS 2+ | Tier unconfirmed | iOS ecosystem | [1] |
| Cross-platform Premium entitlement | App Store purchase unlocks iOS and web; Google Play purchase unlocks Android and web; web purchase works on all | Premium | All | [5] only [VERIFY] |

Plans and prices: the plan names on the App Store are "Lose It! Premium", "Premium Features", "Premium Lifetime" ("Year of premium features"). The US in-app list shows Premium at $9.99, $11.99, $19.99, $29.99, $39.99 and $79.99; Lifetime at $49.99 and $59.99 [1]. Billing periods are mostly unlabelled in [1] [VERIFY]. [5] states $79.99/yr and Lifetime $299.99, which conflicts with [1] [VERIFY]. No official pricing page could be read.

### E. Feature tree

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
│  │  │  └─ User story: As a user, I want to search a food database and log items, so that I track calories. [Free] [iOS; others VERIFY] [1][5]
│  │  └─ Feature: Verified-foods filter
│  │     └─ User story: As a user, I want to show only verified foods, so that entries are more reliable. [Premium] [VERIFY] [5][VERIFY]
│  └─ Epic: Fast logging
│     ├─ Feature: Snap It photo logging
│     │  └─ User story: As a user, I want to log a meal from a photo, so that logging is quick. [Premium; conflicting, VERIFY] [iOS; Android VERIFY] [1][2][5]
│     ├─ Feature: Voice logging
│     │  └─ User story: As a user, I want to log meals by voice, so that I do not type. [Premium] [iOS; Android VERIFY] [1][5]
│     └─ Feature: Barcode scanner
│        └─ User story: As a user, I want to scan a barcode, so that packaged food is logged fast. [Premium; conflicting, VERIFY] [iOS; Android VERIFY] [1][2][5]
├─ Theme: Understand nutrition
│  ├─ Epic: Macros and nutrients
│  │  ├─ Feature: Basic macros
│  │  │  └─ User story: As a user, I want carb, protein and fat totals, so that I see my intake. [Free] [iOS; others VERIFY] [1][5]
│  │  ├─ Feature: Advanced macros and health metrics
│  │  │  └─ User story: As a user, I want detailed macro and health metrics, so that I tune my diet. [Premium] [iOS; others VERIFY] [1]
│  │  └─ Feature: Micronutrients and insights
│  │     └─ User story: As a user, I want micronutrient data and pattern insights, so that I spot trends. [Premium] [VERIFY] [5][VERIFY]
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
│     └─ Feature: Friends, support groups, challenges
│        └─ User story: As a user, I want friends and support groups, so that I stay accountable. [Free] [iOS; others VERIFY] [1][5]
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

### F. Gaps and [VERIFY]

- Blocked: loseit.com (all pages, including /premium) and the Lose It! help center (loseit.zendesk.com, 403) could not be fetched. No official pricing page or help article was read.
- Google Play listing fetched truncated; description, category, IAP range and Android feature list are not confirmed. Android tier and platform per feature are [VERIFY] except as noted.
- Web feature set is not confirmed from any official source.
- Snap It and barcode scanner tier conflict between sources [1], [2], [5]. Need the official Premium comparison.
- Price conflict: [1] US IAP list ($39.99 and $79.99 Premium; Lifetime $49.99-$59.99) versus [5] ($79.99/yr; Lifetime $299.99). No monthly plan confirmed. Free trial claim (7 days) appeared only in a search summary [VERIFY].
- Items from [5] only (competitor-published blog) are [VERIFY]: micronutrients, water/sleep, weekly budget, insights, measurements, verified-foods filter, 47M database, entitlement rules.
- GLP-1 tier, Apple Watch / Mac / Vision features and Android availability: unconfirmed.
- Region differences not checked. Changelog, timeline and reviews skipped per instruction.

### G. Sources

1. Apple App Store, US listing, Lose It! – Calorie Counter (FitNow, Inc.): https://apps.apple.com/us/app/lose-it-calorie-counter/id297368629 (region US; summarised by fetch, not verbatim)
2. Web search result summaries of App Store regional listings (US, GB, CA, IE, IT, IL, ZA, MY, MT, NG and others): https://apps.apple.com/gb/app/lose-it-calorie-counter/id297368629 (search-engine paraphrase of listing text; secondary)
3. Google Play listing (fetch truncated; details from search snippet): https://play.google.com/store/apps/details?id=com.fitnow.loseit
4. Official site, blocked: https://www.loseit.com/ and https://www.loseit.com/premium/ (HTTP error; not read)
5. NutriScan (competitor) blog, "Lose It pricing 2026 free vs premium": https://nutriscan.app/blog/posts/lose-it-pricing-2026-free-vs-premium-2b4e921555 (independent/competitor; confirm only)
