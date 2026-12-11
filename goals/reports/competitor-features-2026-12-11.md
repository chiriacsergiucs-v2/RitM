# Goal report: Competitor feature tree

- Date: 2026-12-11. Loops: 1 of 3.
- Result: output written for **Eat & Track (EAT & TRACK S.R.L.)** only. Mero was dropped by the owner: the only
  food-related "Mero" found is a meal planner with no food or exercise logging.
- Output: `docs/research/competitor-features.md`. 35 inventory features, a user-story tree, 4 changelog-dated features.

## Checks

| Check | Result | Evidence |
| --- | --- | --- |
| C1 docs consistent | PASS | `pnpm docs:check`, no failures |
| C2 formatted | PASS | `pnpm format:check` |
| C3 stories cite sources, independent review | PASS after fixes | Reviewer opened 10 URLs, 7 held up, 2 blocked, 1 title only; findings fixed or tagged `[VERIFY]` (see the file's Review section). Fixes were not re-reviewed. |
| C4 research ended correctly | Round cap | 4 of 4 rounds; rounds 2–4 added no new feature |

## Known limits

- Google Play listing returned only its title: Android versions, tier and reviews are `[VERIFY]`.
- 2026 years in the App Store history are inferred and tagged.
- Reviews: 10 English App Store reviews; none mention a 2026 feature; no Reddit or forum hits.

## Extension: top 3 similar apps (owner request, same day)

- Output: `docs/research/top-apps-feature-trees.md`. Feature tree only (no timelines or review appraisal), owner's choice.
- Apps: MyFitnessPal, YAZIO, Lose It!. No readable source ranks food and exercise trackers by worldwide downloads on
  all platforms; only MyFitnessPal is firm (AppTweak, both stores). YAZIO and Lose It! are the owner's pick from
  low-confidence evidence.
- Independent review ran; findings applied (commit `574e89f`). The reviewer read only 3 to 8 pages per app, below the
  10-URL minimum, because pricing and help pages returned 403 and Google Play pages returned titles only. The fixes were
  not re-reviewed. Android and web tiers remain largely `[VERIFY]`.

## Extension: third-party report merged (owner request, same day)

- Source: the owner's "Eat and Track Mero Analysis" report (40-page PDF, and the same report as .docx; the .docx text
  was merged). Google Drive was not reachable from the session; the owner attached the file.
- Output: `docs/research/competitor-features.md` grew by about 740 lines (commit `e9853ff`). Added: 44 missing items
  for Eat & Track (S.R.L.), 7 conflicts recorded in its section F, and new sections for Eat and Track (Campbell
  Ventures LLC), Mero: Macro Meal Planner (with our own earlier research under "Our research") and Mero Aahar.
- Existing text was not removed; five tree lines changed only their connector glyphs.
- Not verified and not independently reviewed: every added line is "per report". The report's trees were flattened in
  the .docx, so line breaks were rebuilt from the Theme > Epic > Feature > Story keywords.
- `docs/research/top-apps-feature-trees.md` is unchanged: the report has no content on MyFitnessPal, YAZIO or Lose It!.
