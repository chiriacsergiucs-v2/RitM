### YAZIO — A. Identity

- Name: YAZIO (App Store title "AI Calorie Tracker by Yazio" (US), "AI Calorie Counter by Yazio" (RO); earlier title seen in search results: "YAZIO Calorie Counter & Diet") [1][7][8]
- Developer: YAZIO (App Store seller shown as YAZIO GmbH) [1]
- Category: Health & Fitness (App Store) [7]
- App Store: https://apps.apple.com/app/id946099227 (id946099227); found in regions US, GB, RO and others (region list from search results [VERIFY]: US, GB, RO, AU, NZ, IN, HK, UA, PL, BG, AE, ZA, QA, and more) [1][8]
- Google Play: https://play.google.com/store/apps/details?id=com.yazio.android (title "Yazio: AI Calorie Tracker"); page content could not be read, see F [2][9]
- Web: https://www.yazio.com/en (marketing site with calculators and foods database; account login and cancel pages exist under /en/app/account/) [3]
- Platforms: iOS (iPhone iOS 16+, iPad iPadOS 16+, Apple Watch watchOS 9+) [1]; Android [3]; web (website, calculators, foods database; whether the diary runs in a browser is [VERIFY]) [3]
- Research date: 2026-12-11. Rounds: 2 (round 2 found no new feature).

### YAZIO — B. Feature inventory

| Feature | Description | Tier | Platform | Sources |
| --- | --- | --- | --- | --- |
| Food diary and calorie goals | Log meals, adjustable calorie goals | Free | iOS (Android [VERIFY]) | [1][4] |
| Food database | Listing claims 4 million+ items; web has a foods database page | Free | iOS, web | [1][3] |
| Barcode scanner | Log food by barcode | Free | iOS; Android [VERIFY] | [1][5] |
| Macro and nutrition analysis | Macro and nutrient breakdown | Free | iOS | [1] |
| Food ratings | Rating of logged foods | Free | iOS | [1] |
| Custom meals | Save own meals | Free | iOS | [1] |
| Step, workout and symptom tracking | Manual tracking of steps, workouts, symptoms | Free | iOS | [1] |
| Water tracker and reminders | Water intake with reminders | Free | iOS, general | [1][3] |
| Visual history insights | History charts | Free | iOS | [1] |
| AI photo food logging | Estimates portions, calories, nutrients from a photo | Tier unconfirmed; competitor blog [10] (NutriScan) says Pro, added late 2025 [VERIFY]; store [1] does not describe a photo feature; the web page does not state a tier | iOS, web mention | [3][10] |
| Fasting tracker | Timers and plans, meal-timing reminders; 6:1 appears only on the website [3] | Conflict: store [1] lists 16:8 and 5:2 as free; Nutrola [5] says Free is 16:8 and 14:10, and 5:2, 18:6, 20:4, OMAD, alternate-day are Pro [VERIFY] | iOS, web mention | [1][3][5] |
| Recipes | 2,900+ recipes (listing), 3,000+ (web), filters, cooking mode | Conflict [VERIFY]: store [1] lists 2,900+ recipes and meal planning/grocery list as free; Nutrola [5] says full library and meal plans are Pro; help center snippet says recipe database is PRO (search snippet only [VERIFY]) | iOS, web mention | [1][3][4][5] |
| Smart grocery list | Shopping list from recipes | Free per listing [VERIFY] | iOS | [1] |
| Meal plans | Custom meal plans for goals | Pro | iOS | [1][10] |
| Advanced calorie tools | Extra tracking tools (store wording: "Advanced calorie tools and in-depth food analysis") | Pro | iOS | [1] |
| Custom meal plans | Personal plan (store wording: "Custom meal plans") | Pro | iOS | [1] |
| In-depth food analysis | Deeper nutrient analysis | Pro | iOS | [1] |
| Fitbit, Garmin and other sync | Automatic step and activity import | Pro | iOS; Android [VERIFY] | [1][3] |
| Mood, symptom and body metric tracking | Extra tracked values | Pro | iOS | [1] |
| Long-term trend insights | Long-range analysis | Pro | iOS | [1] |
| Ad-free experience | No ads | Pro (free tier shows ads, per aggregate source) | iOS | [1][5] |
| Nutrition coach | Coaching content | Tier unconfirmed; [10] describes no standalone nutrition coach [VERIFY] | iOS | [1][10] |
| Calculators | BMI, ideal weight, calorie intake, calories burned | Free (web pages, no login stated) | Web | [3] |
| Apple Watch and iPad apps | Companion and tablet apps | Tier unconfirmed | iOS | [1] |
| Instant start without signup | Use before registering | Free | iOS | [7] |
| Data export | Export own data | Pro per aggregate site only [VERIFY] | unconfirmed | [5] |

Plans (iOS in-app purchases, US store, names "12 Months", "3 Months", "Semi-Annual", "YAZIO PRO"; prices listed without mapping to plan: $11.90, $23.90, $23.99, $29.99, $32.99, $34.99, $47.90) [1]. Competitor blog [10] (NutriScan, opened) states a 7-day trial (card upfront), $47.90 for 12 months and a promotional $23.90 annual price [VERIFY]. Help center snippet says calorie-counting functions are always free and PRO covers additional values, features and recipe database (search snippet only, page 403 [VERIFY]) [4].

### YAZIO — E. Feature tree

```
YAZIO
├─ Theme: Track what I eat and drink
│  ├─ Epic: Food diary
│  │  ├─ Feature: Daily food log with goals
│  │  │  └─ As a user, I want to log meals against an adjustable calorie goal, so that I stay within my target. [Free] [iOS] [1][4]
│  │  ├─ Feature: Food database and barcode
│  │  │  ├─ As a user, I want to search a large food database, so that I log food quickly. [Free] [iOS, web] [1][3]
│  │  │  └─ As a user, I want to scan a barcode, so that I avoid typing. [Free] [iOS] [1][5]
│  │  ├─ Feature: AI photo logging
│  │  │  └─ As a user, I want to snap a photo to estimate calories, so that logging takes seconds. [Tier unconfirmed; competitor blog [10] says Pro] [iOS] [3][10] [VERIFY]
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
│        └─ As a user, I want fasting timers and meal-timing reminders, so that I keep a fasting routine. [Conflict: store [1] lists 16:8 and 5:2 free; Nutrola [5] says only 16:8 and 14:10 are Free, other protocols Pro; 6:1 only on website [3]] [iOS] [1][3][5] [VERIFY]
├─ Theme: Plan what to eat
│  ├─ Epic: Recipes
│  │  └─ Feature: Recipe library and grocery list
│  │     └─ As a user, I want filtered recipes, cooking mode and a grocery list, so that I cook to my goal. [Conflict: store [1] free, Nutrola [5] Pro] [iOS, web mention] [1][3][4][5] [VERIFY]
│  └─ Epic: Meal plans
│     └─ Feature: Custom meal plans
│        └─ As a user, I want a plan built for my goal, so that I do not plan alone. [Pro per [1][10]; Nutrola [5] also says meal plans are Pro, store [1] also lists meal planning as free VERIFY] [iOS] [1][5][10]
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

### YAZIO — F. Gaps and [VERIFY]

- Blocked: Google Play listing returned only the title (twice); no Android-specific features, in-app purchase list, plan prices or tier differences read. Android column is [VERIFY].
- Blocked: help center article returned HTTP 403; only its search-result snippet is used [4]. https://www.yazio.com/en/pro returned 404; no official pricing page was found, so plan prices on yazio.com are not confirmed.
- App Store prices could not be mapped to plan names or regions [1].
- Barcode scanner is Free per all readable sources ([1] store, [5] Nutrola). Tier of AI photo, fasting, recipes, grocery list, data export, nutrition coach is conflicting or unconfirmed; [5] and [10] are competitor pages and are used only as a flag.
- Fasting conflict: store [1] lists 16:8 and 5:2 as free; Nutrola [5] says Free is 16:8 and 14:10, and 5:2, 18:6, 20:4, OMAD, alternate-day are Pro; 6:1 appears only on the website [3].
- Recipes conflict: store [1] lists 2,900+ recipes and meal planning/grocery list as free; Nutrola [5] says full library and meal plans are Pro [VERIFY].
- AI photo: store [1] does not describe it; only competitor blog [10] says Pro, added late 2025 [VERIFY].
- Whether the full diary works in a web browser is not confirmed; the site shows calculators, foods and an account area [3].
- Trustpilot [6] used only from a search snippet and no longer supports any tier claim.
- Recipe counts differ: 2,900+ (store) vs 3,000+ (web).
- Free trial (7 days, card upfront) claimed only by competitor blog [10]; web page has a trial parameter only [3].

### YAZIO — G. Sources

1. Apple App Store, YAZIO listing, US store: https://apps.apple.com/app/id946099227 (fetched 2026-12-11)
2. Google Play listing: https://play.google.com/store/apps/details?id=com.yazio.android (title only read)
3. YAZIO website, English: https://www.yazio.com/en
4. YAZIO help center, "Why do I have to pay for YAZIO PRO": https://help.yazio.com/hc/en-us/articles/360000592809-Why-do-I-have-to-pay-for-YAZIO-PRO (search snippet only [VERIFY]; page 403)
5. Nutrola, "Yazio Free vs PRO" (competitor marketing, unverified): https://nutrola.app/en/blog/yazio-free-vs-pro-what-do-you-actually-get
6. Trustpilot reviews, YAZIO (search snippet): https://www.trustpilot.com/review/yazio.com?page=5
7. Apple App Store listing, US store alternate URL, category and rating: https://apps.apple.com/us/app/yazio-calorie-counter-diet/id946099227
8. Apple App Store, Romania: https://apps.apple.com/RO/app/id946099227 (listed in search results; not opened; title "AI Calorie Counter by Yazio")
9. Google Play, English: https://play.google.com/store/apps/details?id=com.yazio.android&hl=en (title only)
10. NutriScan (competitor blog), opened: https://nutriscan.app/blog/posts/yazio-pricing-2026-free-vs-pro-what-pro-unlocks-33b26f8fc7 (supports Pro for AI photo, meal plans, 7-day trial with card upfront, $47.90 12-month and promotional $23.90 annual; describes no standalone nutrition coach)

