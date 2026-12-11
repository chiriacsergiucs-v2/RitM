# Competitor features: Eat & Track

Research input only; it does not change Ritm's scope or feature register. Produced by `goals/competitor-features.md`.

Scope decisions (owner, 2026-12-11): "Eat and Track" is the Romanian nutrition journal "Eat & Track" by EAT & TRACK S.R.L.
The other candidate, JOJO APPS "Food Diary", was not researched. Mero was dropped: the only food-related "Mero" found
is a meal planner with no food or exercise logging, and the owner chose not to keep it.

## Eat & Track

Research date: 2026-12-11. Scope: only "Eat & Track" by EAT & TRACK S.R.L. (owner-identified). Mero and JOJO APPS "Food Diary" were not researched.

Convention: numbers in brackets refer to section G. Mark `[VERIFY]` = not confirmed by a source read in this session. Year caveat: the App Store Romania version history [1] prints dates for 2026 without a year (only 2025 entries carry a year). I read "30 Nov" etc. as 2026 because the entries run on from "11 Dec 2025" and a search snippet dates v1.11.3 to 28 Jul 2026 [10]. This is an inference, so every such year is `[VERIFY]`.

### A. Identity

| Field | Value |
|---|---|
| Name | Eat & Track [1] |
| Developer | EAT & TRACK S.R.L, Cluj-Napoca, Romania [1]; company reg. J12/1798/2021 [6] |
| App Store link | https://apps.apple.com/ro/app/eat-track/id1482365282 [1] (also US storefront [3]) |
| App Store category | Health & Fitness [1] |
| App Store regions found | Romania [1], United States [3]. Other regions not checked |
| Google Play link | https://play.google.com/store/apps/details?id=ro.eatntrack.eatntrack (package from third-party page [8]). The Play page itself returned only its title, no content, in 3 fetches (en, ro/RO, en_US/US) [11]. Developer, category and regions on Google Play: `[VERIFY]` |
| Availability | Both stores (Google Play existence: title seen [11], package via [8]) |
| Platform extras | App Store lists iPhone, iPad, iPod touch, Apple Vision; iOS 15.6+ [1] |
| Related products | Web platform for nutritionists/coaches [4]; the Eat & Track web app is a PRO item [2] |
| Research date | 2026-12-11 |

### B. Feature inventory

Tier column follows the developer pages. The App Store description [1] and the website [2] disagree in places; conflicts are noted. "First seen" = first dated source; for most features no launch date is available.

| Feature | Description | Tier | Platform | First seen | Status | Sources |
|---|---|---|---|---|---|---|
| Romanian food database | 50,000+ foods sold in Romania, plus recipes with nutrition values | Free | both (unconfirmed for Android) | unknown | active | [1][2] |
| Food diary | Diary with calorie and macro totals | Free | both (Android `[VERIFY]`) | unknown | active | [1][2] |
| Calorie/macro goals and calculator | Personalised goals, calorie-needs calculator | Free | both (Android `[VERIFY]`) | unknown | active | [1][2] |
| Barcode scanning | Scan products to add them | Free | both (Android `[VERIFY]`) | unknown | active | [1][2] |
| Custom foods and recipes | Create foods and recipes; per-serving nutrition computed | Free | both (Android `[VERIFY]`) | unknown | active | [1][2] |
| Saved meals | Reusable meals | Free | both (Android `[VERIFY]`) | unknown | active | [1] |
| Water tracking | Log water intake | Free | both (Android `[VERIFY]`) | unknown | active | [1][2] |
| Shopping list | Built from diary or meal plan | Free | both (Android `[VERIFY]`) | unknown | active | [1][2] |
| Reminders | Notifications; custom notifications are PRO [2] (meal vs water not itemised) | Free with limits (custom notifications PRO [2]) | both (Android `[VERIFY]`) | unknown | active | [1][2] |
| Activity logging | Activities with estimated calories burned | Free | both (Android `[VERIFY]`) | unknown | active | [1][2] |
| Body measurements | Track measurements | Free | both (Android `[VERIFY]`) | unknown | active | [1][2] |
| Nutritionist/coach collaboration | Pick a specialist, message in app; specialist can send meal plans and activities (video workouts `[VERIFY]`). Client app is free for clients of a specialist | Free (coach section labelled "Gratuit" [2]; specialist side has its own paid plans [4]) | both (Android `[VERIFY]`) | unknown | active | [1][2][4] |
| Intermittent fasting | Schedules and tracking | Free `[VERIFY]`: not labelled by source, inferred (site only; not in App Store description) | unconfirmed | unknown | active | [2] |
| Nutri-Score display | Shown for foods | Free `[VERIFY]`: not labelled by source, inferred (site only) | unconfirmed | unknown | active | [2] |
| Share a day or meal as image | Export a day as image `[VERIFY: meal]` | Free `[VERIFY]`: not labelled by source, inferred (site only) | unconfirmed | unknown | active | [2] |
| Menstrual cycle tracking | Cycle tracker. Site lists it as free; App Store changelog calls it new in 1.10.27 | Free (site [2]); tier in app `[VERIFY]` | iOS confirmed (changelog) [1]; Android `[VERIFY]` | iOS 1.10.27, 9 May 2026 `[VERIFY year]` | active | [1][2] |
| Recipe links to any URL | Recipes can link to any URL, not only YouTube | Tier unconfirmed | iOS (changelog) | iOS 1.10.27, 9 May 2026 `[VERIFY year]` | active | [1] |
| AI calorie estimation from meal photos | Analyse a meal photo with ChatGPT or Claude and import the result through a secure link (wording of changelog) | Tier unconfirmed | iOS (changelog) | iOS 1.10.28, 18 May 2026 `[VERIFY year]` | active | [1] |
| Favourite foods tagging | Tag favourite foods for easier search | PRO (favourites are PRO [1][2]) inferred; tagging itself `[VERIFY]` | iOS (changelog) | iOS 1.11.2, 22 Jul 2026 `[VERIFY year]` | active | [1][2] |
| Meal ideas | 300+ (App Store) or 350+ (site) meal ideas fitting the calorie limit. Counts conflict | PRO | both (Android `[VERIFY]`) | unknown | active | [1][2] |
| Workout ideas | Home/gym workout ideas with step-by-step videos | PRO (site only) | unconfirmed | unknown | active | [2] |
| Progress photos | Photo progress | PRO | both (Android `[VERIFY]`) | unknown | active | [1][2] |
| Meal photos in diary | Attach photos to meals | PRO | both (Android `[VERIFY]`) | unknown | active | [1][2] |
| Friends | View friends' diary, goals, progress; copy meals; share food library | PRO | both (Android `[VERIFY]`) | unknown | active | [1][2] |
| Food comparison | Compare foods | PRO | both (Android `[VERIFY]`) | unknown | active | [1][2] |
| Favourites | Favourites for foods, recipes, meal ideas | PRO | both (Android `[VERIFY]`) | unknown | active | [1][2] |
| Excel export | Email export of diary and measurement history | PRO | both (Android `[VERIFY]`) | unknown | active | [1][2] |
| Measurement report | Report of measurements | PRO (site only) | unconfirmed | unknown | active | [2] |
| Nutrient analysis | Fibre, sugar, salt, saturated fat vs recommendations | PRO (site only) | unconfirmed | unknown | active | [2] |
| Health/fitness sync | Steps and calories burned. App Store: Apple Health and Fitbit. Site: Garmin, Apple Health, Health Connect. Providers differ between sources | PRO | App Store lists Apple Health and Fitbit; site lists Garmin and Health Connect; platform split `[VERIFY]` | unknown | active | [1][2] |
| Home-screen widget | Widget | PRO (site only) | unconfirmed | unknown | active | [2] |
| Web app access | Use the web app | PRO (site only) | web | unknown | active | [2] |
| Personalisation | 16 colours, customisable journal meals, different goals per day (itemised list not seen in source `[VERIFY]`) | PRO (site only) | unconfirmed | unknown | active | [2] |
| Digestion/bowel monitoring | Digestion and transit tracking | PRO (site only) | unconfirmed | unknown | active | [2] |
| No ads | Ad-free | PRO (site only). App Store lists "Advertising" content note [1] | unconfirmed | unknown | active | [1][2] |

Removed features: none found in the sources read.

**Pricing (in-app purchases)**

| Item | Romania (RON) [1] | US (USD) [3] |
|---|---|---|
| Abonament PRO Lunar (monthly) | 24,99 lei | $3.99 |
| Abonament PRO - 6 Luni | 64,99 lei | $10.99 |
| Abonament PRO Anual (annual) | 64,99 lei | $13.49 |
| Eat & Track PRO | 89,99 lei | $17.49 |

The website lists PRO at 89.99 RON per year, the only price given [2]. Pricing differences between the 6-month and annual RON price (identical at 64,99 lei) and between "Eat & Track PRO" and the annual plan are not explained in the sources; `[VERIFY]`. Developer states the free features "are and will be free" (App Store description, via search summary [10]). Google Play pricing: `[VERIFY]`.

Specialist side (not the consumer app), for context [4]: Free 0 RON (up to 5 clients, 5 templates, 2 meal plans per client); Standard 99 RON/month (10 new clients/month); Profesional 179 RON/month (20); Nelimitat 349 RON/month (unlimited); paid plans billed monthly or annually with "2 luni gratis"; payment by card via Stripe. No effective date is shown.

### C. Change timeline

Window requested: last 24 months plus launch version. Only the App Store Romania listing exposes history, and only back to 18 Nov 2025 [1]. Google Play history was not reachable. Launch version not found; a search snippet gives a release date of 15 Aug 2020 for the App Store listing [9] (snippet only, `[VERIFY]`). Years for 2026 rows are inferred (see header).

| Platform | Version | Date | What changed | Source |
|---|---|---|---|---|
| iOS | 1.12.9 | 30 Nov 2026 `[VERIFY year]` | General performance and bug fixes | [1] |
| iOS | 1.12.8 | 25 Nov 2026 `[VERIFY year]` | General performance and bug fixes | [1] |
| iOS | 1.12.7 | 20 Nov 2026 `[VERIFY year]` | General performance and bug fixes | [1] |
| iOS | 1.12.5 | 15 Nov 2026 `[VERIFY year]` | General performance and bug fixes | [1] |
| iOS | 1.12.4 | 4 Nov 2026 `[VERIFY year]` | General performance and bug fixes | [1] |
| iOS | 1.12.3 | 24 Oct 2026 `[VERIFY year]` | General performance and bug fixes | [1] |
| iOS | 1.12.2 | 15 Oct 2026 `[VERIFY year]` | General performance and bug fixes | [1] |
| iOS | 1.12.1 | 31 Aug 2026 `[VERIFY year]` | General performance and bug fixes | [1] |
| iOS | 1.12.0 | 14 Aug 2026 `[VERIFY year]` | General performance and bug fixes | [1] |
| iOS | 1.11.4 | 6 Aug 2026 `[VERIFY year]` | General performance and bug fixes | [1] |
| iOS | 1.11.3 | 28 Jul 2026 `[VERIFY year]` | General performance and bug fixes (date also in [10]; a snippet there mentions "one-year access to all features" in a note, not seen in [1]; `[VERIFY]`) | [1][10] |
| iOS | 1.11.2 | 22 Jul 2026 `[VERIFY year]` | Favourite foods can be tagged for easier search | [1] |
| iOS | 1.11.1 | 1 Jul 2026 `[VERIFY year]` | General performance and bug fixes | [1] |
| iOS | 1.11.0 | 31 May 2026 `[VERIFY year]` | General performance and bug fixes | [1] |
| iOS | 1.10.29 | 21 May 2026 `[VERIFY year]` | General performance and bug fixes | [1] |
| iOS | 1.10.28 | 18 May 2026 `[VERIFY year]` | AI calorie estimation: analyse meal photos with ChatGPT or Claude, import results via secure link | [1] |
| iOS | 1.10.27 | 9 May 2026 `[VERIFY year]` | Menstrual cycle tracker; recipes can link to any URL, not just YouTube | [1] |
| iOS | 1.10.26 | 30 Mar 2026 `[VERIFY year]` | General performance and bug fixes | [1] |
| iOS | 1.10.25 | 11 Mar 2026 `[VERIFY year]` | General performance and bug fixes | [1] |
| iOS | 1.10.24 | 15 Feb 2026 `[VERIFY year]` | General performance and bug fixes | [1] |
| iOS | 1.10.23 | 4 Feb 2026 `[VERIFY year]` | General performance and bug fixes | [1] |
| iOS | 1.10.22 | 21 Jan 2026 `[VERIFY year]` | General performance and bug fixes | [1] |
| iOS | 1.10.21 | 14 Jan 2026 `[VERIFY year]` | General performance and bug fixes | [1] |
| iOS | 1.10.20 | 11 Dec 2025 | General performance and bug fixes | [1] |
| iOS | 1.10.19 | 18 Nov 2025 | General performance and bug fixes (oldest entry shown) | [1][3] |
| Android | not retrieved | last updated 13 Jan 2026 per third-party snippet; 671.2K installs, rating 4.4 from 10 reviews | `[VERIFY]` (Play page empty on fetch) | [8] |

Company blog (dated posts, none announce a feature) [5]: 14 Jan 2026 post on reasons to buy PRO (feature list not visible in index); 22 Mar 2025 post says PRO includes over 350 meal ideas; 19 Feb 2024 support post on moving to a new phone. No post found for AI photo, cycle tracker, widget, Health Connect, Garmin or web app. Site has no news section or FAQ [6].

### D. User appraisal of new features

Sample found: 10 unique App Store Romania reviews (all written in English, 2022 to Dec 2025) [7]; App Store US shows 154 ratings, 5.0 average [3], Romania shows 4.9 from 29k ratings [1] (search snippet elsewhere says 147 ratings and 9 reviews [9]; the counts differ by storefront and date). Google Play review text could not be retrieved (rating 4.4 from 10 reviews, third-party [8]). Reddit, forums and Trustpilot searches returned nothing about this app [10].

None of the reviews mention the new 2026 features. Per feature:

| Feature | Reviews found | Sentiment | Notes |
|---|---|---|---|
| AI photo estimation (1.10.28) | 0 (needed 10) | unknown | No review mentions it [7] |
| Menstrual cycle tracker (1.10.27) | 0 | unknown | [7] |
| Recipe URL links (1.10.27) | 0 | unknown | [7] |
| Favourite food tagging (1.11.2) | 0 | unknown | [7] |

Older-feature signals in the same sample, for context only (the 14 Dec 2025 review is the newest) [7]:
- Barcode scanning: negative. 28 Mar 2025 (English): "9 out of 10 products are not available at scan"; the developer replied in Romanian (30 Mar 2025) that it has the most complete Romanian database and that this looks like a bug. 14 Dec 2025 (English): "Scan camera doesn t work", camera view blurry.
- Apple Health: 27 Jun 2025 (English): "it doesn't push any data to my apple health"; reads steps and calories but does not write back.
- Praise: 02 Feb 2023: "I can search for food in my own language"; recipes and custom recipes praised (05 Jul 2022).
- Feature requests: Apple Watch app (17 Feb 2022), breastfeeding calorie setting (01 Jan 2023), vegetarian/vegan filter and a quick-add widget (16 Dec 2022).

Main praise: Romanian-language food database and recipes. Main complaint: products missing or failing in barcode scan. Both `[VERIFY]` as general conclusions (10-review sample).

### E. Feature tree of user stories

Roles shown by the sources: person tracking food (app user) [1][2]; client of a nutritionist/coach [1][2][4]; nutritionist/coach using the platform [4]. Stories are paraphrased from the feature descriptions; the benefit clause is the sources' stated purpose where given, otherwise marked `[VERIFY]`.

```
Eat & Track
├─ Theme: Log what I eat
│  ├─ Epic: Find foods
│  │  ├─ Feature: Romanian food database
│  │  │  └─ As a person tracking food, I want to search 50,000+ foods sold in Romania, so that I can log what I buy locally. [Free] [both; Android VERIFY] [unknown] [1][2]
│  │  ├─ Feature: Barcode scanning
│  │  │  └─ As a person tracking food, I want to scan a product barcode, so that I can add it quickly. [Free] [both; Android VERIFY] [unknown] [1][2]
│  │  ├─ Feature: Nutri-Score display
│  │  │  └─ As a person tracking food, I want to see a food's Nutri-Score, so that I can judge it. [Free] [unconfirmed] [unknown] [2] [VERIFY benefit]
│  │  └─ Feature: Food comparison
│  │     └─ As a person tracking food, I want to compare foods, so that I can choose between them. [Premium] [both; Android VERIFY] [unknown] [1][2] [VERIFY benefit]
│  ├─ Epic: Record meals
│  │  ├─ Feature: Food diary
│  │  │  └─ As a person tracking food, I want a diary with calorie and macro totals, so that I see my intake. [Free] [both; Android VERIFY] [unknown] [1][2]
│  │  ├─ Feature: Custom foods and recipes
│  │  │  └─ As a person tracking food, I want to create foods and recipes with per-serving nutrition, so that my own dishes are logged. [Free] [both; Android VERIFY] [unknown] [1][2]
│  │  ├─ Feature: Saved meals
│  │  │  └─ As a person tracking food, I want to save meals, so that I can reuse them. [Free] [both; Android VERIFY] [unknown] [1] [VERIFY benefit]
│  │  ├─ Feature: Meal photos in diary
│  │  │  └─ As a person tracking food, I want to attach photos to meals, so that my diary is visual. [Premium] [both; Android VERIFY] [unknown] [1][2] [VERIFY benefit]
│  │  ├─ Feature: AI calorie estimation from meal photos
│  │  │  └─ As a person tracking food, I want to analyse a meal photo with ChatGPT or Claude and import the result through a secure link, so that I can estimate calories. [Tier unconfirmed] [iOS changelog; Android VERIFY] [1.10.28, 18 May 2026 VERIFY year] [1] [VERIFY tier]
│  │  ├─ Feature: Favourite foods and tagging
│  │  │  └─ As a person tracking food, I want to favourite foods and tag them, so that I find them easily. [Premium for favourites; tagging tier VERIFY] [iOS changelog] [1.11.2, 22 Jul 2026 VERIFY year] [1][2]
│  │  ├─ Feature: Water tracking
│  │  │  └─ As a person tracking food, I want to log water, so that I track hydration. [Free] [both; Android VERIFY] [unknown] [1][2] [VERIFY benefit]
│  │  └─ Feature: Intermittent fasting
│  │     └─ As a person tracking food, I want fasting schedules and tracking, so that I follow a fasting routine. [Free] [unconfirmed] [unknown] [2] [VERIFY benefit]
│  └─ Epic: Plan and shop
│     ├─ Feature: Meal ideas
│     │  └─ As a person tracking food, I want 300+/350+ meal ideas fitting my calorie limit, so that I know what to eat. [Premium] [both; Android VERIFY] [unknown] [1][2]
│     ├─ Feature: Shopping list
│     │  └─ As a person tracking food, I want a shopping list from my diary or meal plan, so that I can shop for it. [Free] [both; Android VERIFY] [unknown] [1][2]
│     └─ Feature: Recipe links
│        └─ As a person tracking food, I want recipes to link to any URL, so that I keep the source. [Tier unconfirmed] [iOS changelog] [1.10.27, 9 May 2026 VERIFY year] [1] [VERIFY benefit]
├─ Theme: Set goals and understand my numbers
│  ├─ Epic: Goals
│  │  ├─ Feature: Calorie/macro goals and calculator
│  │  │  └─ As a person tracking food, I want personalised calorie and macro goals, so that I know my targets. [Free] [both; Android VERIFY] [unknown] [1][2]
│  │  └─ Feature: Different goals per day
│  │     └─ As a person tracking food, I want different goals for different days, so that targets fit my week. [Premium] [unconfirmed] [unknown] [2] [VERIFY benefit]
│  └─ Epic: Analysis
│     ├─ Feature: Nutrient analysis
│     │  └─ As a person tracking food, I want fibre, sugar, salt and saturated fat compared with recommendations, so that I see where I stand. [Premium] [unconfirmed] [unknown] [2]
│     └─ Feature: Measurement report
│        └─ As a person tracking food, I want a measurement report, so that I review progress. [Premium] [unconfirmed] [unknown] [2] [VERIFY benefit]
├─ Theme: Track my body and activity
│  ├─ Epic: Body
│  │  ├─ Feature: Body measurements
│  │  │  └─ As a person tracking food, I want to record body measurements, so that I follow changes. [Free] [both; Android VERIFY] [unknown] [1][2] [VERIFY benefit]
│  │  ├─ Feature: Progress photos
│  │  │  └─ As a person tracking food, I want progress photos, so that I see visual change. [Premium] [both; Android VERIFY] [unknown] [1][2] [VERIFY benefit]
│  │  ├─ Feature: Menstrual cycle tracking
│  │  │  └─ As a person tracking food, I want to track my menstrual cycle, so that I log it alongside nutrition. [Free per site; in-app tier VERIFY] [iOS changelog] [1.10.27, 9 May 2026 VERIFY year] [1][2] [VERIFY benefit]
│  │  └─ Feature: Digestion/bowel monitoring
│  │     └─ As a person tracking food, I want to monitor digestion and transit, so that I note effects of food. [Premium] [unconfirmed] [unknown] [2] [VERIFY benefit]
│  └─ Epic: Activity
│     ├─ Feature: Activity logging
│     │  └─ As a person tracking food, I want to log activities with estimated calories burned, so that I account for exercise. [Free] [both; Android VERIFY] [unknown] [1][2]
│     ├─ Feature: Health/fitness sync
│     │  └─ As a person tracking food, I want steps and calories burned synced from Apple Health, Fitbit, Garmin or Health Connect, so that activity is imported. [Premium] [provider by platform VERIFY] [unknown] [1][2]
│     └─ Feature: Workout ideas
│        └─ As a person tracking food, I want home/gym workout ideas with step-by-step videos, so that I can train. [Premium] [unconfirmed] [unknown] [2]
├─ Theme: Work with others
│  ├─ Epic: Nutritionist/coach
│  │  ├─ Feature: Choose a specialist and chat
│  │  │  └─ As a client, I want to choose a nutritionist and message them in the app, so that I get guidance. [Free] [both; Android VERIFY] [unknown] [1][2][4]
│  │  ├─ Feature: Plans and workouts from the coach
│  │  │  └─ As a client, I want to receive meal plans and daily activities from my specialist (video workouts [VERIFY]), so that I follow my specialist's plan. [Free] [unconfirmed] [unknown] [2][4]
│  │  └─ Feature: Specialist platform (web)
│  │     └─ As a nutritionist, I want to see each client's food journal and progress and send feedback and plans, so that I manage clients. [Free up to 5 clients; paid plans 99/179/349 RON per month] [web] [unknown] [4][6]
│  └─ Epic: Friends and sharing
│     ├─ Feature: Friends
│     │  └─ As a person tracking food, I want to view friends' journals, goals and progress and copy their meals, so that I share food with them. [Premium] [both; Android VERIFY] [unknown] [1][2]
│     └─ Feature: Share day or meal as image
│        └─ As a person tracking food, I want to share a day or meal as an image, so that I show it to others. [Free] [unconfirmed] [unknown] [2] [VERIFY benefit]
└─ Theme: Make the app mine
   ├─ Epic: Convenience
   │  ├─ Feature: Reminders
   │  │  └─ As a person tracking food, I want reminders, so that I remember to log. [Free; custom meal/water notifications Premium] [both; Android VERIFY] [unknown] [1][2]
   │  ├─ Feature: Home-screen widget
   │  │  └─ As a person tracking food, I want a home-screen widget, so that I reach the app quickly. [Premium] [unconfirmed] [unknown] [2] [VERIFY benefit]
   │  ├─ Feature: Web app access
   │  │  └─ As a person tracking food, I want to use the web app, so that I log from a computer. [Premium] [web] [unknown] [2] [VERIFY benefit]
   │  └─ Feature: Personalisation and no ads
   │     └─ As a person tracking food, I want 16 colours, customisable meals and no ads, so that the app suits me. [Premium] [unconfirmed] [unknown] [2] [VERIFY benefit]
   └─ Epic: Data out
      └─ Feature: Excel export
         └─ As a person tracking food, I want to email my diary and measurement history as Excel, so that I keep my data. [Premium] [both; Android VERIFY] [unknown] [1][2]
```

### F. Gaps and [VERIFY] items

1. Google Play listing unreadable (3 fetches returned only the title). Unknown: Play developer, category, regions, What's New, version history, in-app purchases, price, reviews. Third-party figures (671.2K installs, 4.4 from 10 reviews, updated 13 Jan 2026) come from a search snippet only [8].
2. Android vs iOS split of every feature is unconfirmed; only iOS changelog items are platform-confirmed.
3. 2026 years in the App Store version table are inferred.
4. Version history before 18 Nov 2025 is not on the page; launch version and first-seen dates for the core features are unknown. A release date of 15 Aug 2020 appears only in a search snippet [9].
5. App Store description [1] and website [2] conflict: meal-idea count (300+ vs 350+), sync providers (Apple Health/Fitbit vs Garmin/Apple Health/Health Connect), and the cycle tracker tier (free on site; changelog calls it new in May).
6. Tier of the AI photo feature, recipe URL links and favourite tagging is unconfirmed.
7. Price puzzles: 6-month and annual both 64,99 lei; "Eat & Track PRO" 89,99 lei vs annual 64,99 lei [1]; the site gives only 89.99 RON per year [2]. Explanation not found. A snippet mentions "one-year access to all features" in a v1.11.3 note [10] that does not appear on the Romania page [1].
8. Ratings differ by storefront (29k ratings 4.9 in RO [1]; 154 ratings 5.0 in US [3]; 147 ratings in a snippet [9]).
9. No user review mentions any 2026 feature; sample is 10 English reviews, below the 10-per-feature target. Reddit/forum/Trustpilot: nothing found.
10. Blog index has no feature announcements; the 14 Jan 2026 PRO post content was not read [5].
11. Language of the app UI: App Store lists English [1][3] while the description is Romanian; actual UI languages `[VERIFY]`.
12. The goal's rule "last 24 months" cannot be met: history covers about 12 months.

### G. Sources

1. App Store, Romania storefront, https://apps.apple.com/ro/app/eat-track/id1482365282 (read 2026-12-11; description, IAP, version history 1.10.19 to 1.12.9)
2. Developer page, https://eatntrack.ro/mobileapp (read 2026-12-11; free/PRO lists, 89.99 RON per year)
3. App Store, US storefront, https://apps.apple.com/us/app/eat-track/id1482365282 (read 2026-12-11; USD prices, 154 ratings)
4. Developer page, https://eatntrack.ro/descopera-platforma (read 2026-12-11; specialist plans)
5. Developer blog index, https://eatntrack.ro/blog (read 2026-12-11; 19 posts)
6. Developer home, https://eatntrack.ro (read 2026-12-11; navigation, no news section)
7. App Store reviews page, Romania, https://apps.apple.com/ro/app/eat-track/id1482365282?see-all=reviews&platform=iphone (read 2026-12-11; 10 reviews)
8. Third-party Android tracker, https://appwisp.com/app/android/ro.eatntrack.eatntrack (page fetch returned 503; figures from search snippet only)
9. Third-party iOS tracker, https://appshunter.io/ios/app/eat-and-track/id1482365282 (page fetch returned 403; figures from search snippets only)
10. App Store listing as shown in web search results, https://apps.apple.com/app/id1482365282 (search summaries, 2026-12-11)
11. Google Play, https://play.google.com/store/apps/details?id=ro.eatntrack.eatntrack (en, ro/RO, en_US/US attempts; only the title returned)

### Research log

- Round 1: Built the inventory from the App Store Romania listing [1], developer mobile-app page [2], and a web search for pricing and features. Free and PRO lists and IAP prices captured. New features: 32 (all inventory rows) of which 4 dated by changelog.
- Round 2: Tried the Google Play listing in 3 regions plus two third-party trackers [11][8][9], and a blog/announcement search. Play empty, trackers blocked; only snippets gained (Android updated 13 Jan 2026, 671.2K installs). New features: 0.
- Round 3: Read developer home [6], App Store reviews page [7], searched for Play, Reddit and forum opinion. Found 10 reviews, none on new features; no forum content. New features: 0 (3 older-feature signals and 4 unmet requests recorded).
- Round 4: Read blog index [5], pricing/platform page [4], US App Store page [3]. Added specialist plan pricing and USD prices; no new app feature (specialist platform is a separate product, listed as one tree item). New features: 0 by net count.
- Stop reason: round cap (4) reached; the last three rounds added no new app feature, so the no-new-feature stop condition also held from round 2 on.

### Review (C3)

An independent reviewer opened 10 cited URLs: 7 held up, [8] and [9] were blocked (503, 403) and [11] returned the
title only, as stated above. Findings applied: the tier of site-only features is marked inferred, the 1.11.3 year is
tagged, the company registration cites [6], and claims the reviewer could not see in the sources (video workouts,
itemised personalisation, "real time") are tagged `[VERIFY]` or removed. The "free features are and will be free" and
"one-year access" claims rest on search summary [10] only (`[VERIFY]`). Not re-opened: [10].
