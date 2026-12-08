# Delivery trace: three features from requirement to deploy

Repository: `chiriacsergiucs-v2/furniture-builder`. Collected 2026-12-08 (UTC) with `gh api` (REST) and the local clone
at `/home/user/furniture-builder` (HEAD `007b68ac83b67b4821af0436349e2b2cf787c973`, PR #446). The local clone is one
merge behind GitHub: PR #445 merged after #446 (merge sha `acea2cebc8d91bb0ffd11993807e82456e999f9d`).
Every number below comes from an API response or a file in this session. Nothing was modified in the repo or on GitHub.

## Repository settings

| Setting | Value | Source |
| --- | --- | --- |
| `allow_auto_merge` | true | `GET repos/{repo}` |
| `allow_squash_merge` | true | same |
| `allow_merge_commit` | true | same |
| `allow_rebase_merge` | true | same |
| `delete_branch_on_merge` | false | same |
| Branch protection on `main` | Not readable as protection: HTTP 404 `"Branch not protected"` | `GET repos/{repo}/branches/main/protection` |

So no required checks or reviews are enforced by GitHub on `main`; gating is done by the CI `verify` job, auto-merge,
and process rules in `CLAUDE.md`.

## Pipeline as defined in the repo

- `.github/workflows/ci.yml:3-7` runs CI on `pull_request` and on `push` to `main`.
- `ci.yml:19-39` `ship-check`: on a pull request whose head commit subject starts with `Ship ADR-`, `skip=true`, and the
  `checks`, `test`, `build` and `verify` jobs are skipped; `ship-docs-check` runs instead (`ci.yml:106-118`). Pushes to
  `main` always run in full.
- `.github/workflows/deploy.yml:1-24` "Deploy GitHub Pages" runs on `workflow_run` of CI completed on `main`; job `latest`
  deploys only when the CI run succeeded on a `push`, and only for main's newest commit.

## Trace 1: UI feature, PR #437

| Step | Evidence |
| --- | --- |
| Requirement | Backlog row N502, `docs/backlog.md:538`: user 2026-12-08 "In the hardware tab, add possibility to click on an entry and choose a product, choice can be applied to any or all". The PR body cites ADR-161 (existing picker) and open gap G-691. |
| PR | #437 "Choose a seller product from the Hardware tab, for one piece or all" |
| Branch | `claude/hardware-product-1796715533` -> `main` |
| Created / merged | 2026-12-08T07:49:33Z / 2026-12-08T07:51:29Z (1 min 56 s) |
| Merge method | Squash: PR has 5 commits; merge commit `10cbfbe246d6fe1c758887a81c4a6bb186dcc707` has one parent (`63e6e54d…`), committer `GitHub <noreply@github.com>`, subject ends `(#437)`. `auto_merge` set on the PR. |
| PR CI run | Run 48013980960, CI, `pull_request`, head `80569f10`, success |
| Check runs on head `80569f10e02cf5bb3afa1190ddd94fe4e703ff61` (9) | id-check success (147298445460); ship-check success (147298445953); build success (147298503519); checks success (147298503541); test (1) success (147298503648); test (2) success (147298503650); test (3) success (147298503540); ship-docs-check skipped (147298505334); verify success (147299257782) |
| CI on `main` after merge | Run 48014263893, `push`, success (2026-12-08T07:51:32Z to 07:53:42Z); jobs ship-check, checks, build, test (1-3), verify success; id-check and ship-docs-check skipped |
| Deploy | Run 48014578751 "Deploy GitHub Pages", `workflow_run`, success (07:53:44Z to 07:54:39Z); jobs latest, build, deploy all success |
| Live verification | Recorded later, not in this PR: gap G-691 `docs/adr/GAPS-archive.md:5409-5411` "Done (2026-12-08: live site, Chromium: tools/hardware-product/find-it.mjs 11/11 at 390 and 1280 px…)", landed by PR #439 (merge `4f0d1720`); backlog N502 `docs/backlog.md:538` "Live site 2026-12-08 (me, Chromium): tools/hardware-product 11/11". This is a record written by the agent; no CI artefact of the live run was found. |

## Trace 2: ADR-backed data change, PR #403 (ADR-311)

| Step | Evidence |
| --- | --- |
| Requirement | User decision D8, gap G-665; backlog row N478, `docs/backlog.md:531` (status Done, "ADR-311 Implemented"). ADR file `docs/adr-done/ADR-311-back-up-the-settings-bands-recently-deleted-and-account-link.md` (Status: Implemented, Date 2026-12-06). |
| PR | #403 "ADR-311: the backup includes settings, bands, Recently deleted and account links (N478)" |
| Branch | `ccr-af02f0ae-adhtm8` -> `main` (a long-lived cloud-session branch: 17 commits in the PR, including earlier MU-01..MU-33 work and merges from `main`; the same branch later carried #433, #434, #435 with 48-53 commits each) |
| Created / merged | 2026-12-06T16:44:27Z / 2026-12-06T18:46:36Z (2 h 2 min) |
| Merge method | Squash: merge commit `69d1d536effdc03c05e804ddd282d9f6bd78b312`, one parent (`fda25516…`), subject ends `(#403)`. `auto_merge` is null: the PR body says "Changes the backup file format, so it waits for review (ADR stop condition); not auto-merged". Merged by `chiriacsergiucs-v2`. |
| Ship commit | Head commit `66e7a4f5` "Ship ADR-311: … — mark implemented" (also `e5cd36e2`, same subject with "(N478)") |
| PR CI runs | Head `66e7a4f5`: run 47675243827 success. Previous commit `d6ccae00` (the implementation): run 47674977181 success. 15 more CI `pull_request` runs exist on this branch name after the merge (other PRs). |
| Check runs on head `66e7a4f580d24b3ff1e18f07206137e283f0f8c1` (7) | id-check success (146163411007); ship-check success (146163411330); ship-docs-check success (146163449044); checks skipped (146163450326); build skipped (146163450327); test skipped (146163450998); verify skipped (146163535951). The skip is by design (`ci.yml:19-39`): the head commit is a Ship ADR commit. |
| CI on `main` after merge | Run 47687327566, `push`, success (18:46:39Z to 18:48:36Z); full jobs incl. test (1-3), build, verify success |
| Deploy | Run 47687523217, success (18:48:38Z to 18:49:42Z); jobs latest, build, deploy success |
| Live verification | Not found. N478 evidence (`docs/backlog.md:531`) lists tests and local checks only; the PR body lists `pnpm test` 371 files, 3067 passed, run by the agent. |

## Trace 3: fix / process change, PR #446

| Step | Evidence |
| --- | --- |
| Requirement | Gap G-693 (`docs/adr/GAPS-archive.md:5433`, origin "N324/N388-era burst debt… catch-up 2026-12-08", request "catch up (user 2026-12-08)"); backlog row N508, `docs/backlog.md:534` (Done). The live script it added found a defect (English text in the Romanian Shopping CSV), fixed in the same PR. |
| PR | #446 "Close G-693: live print/CSV script; Shopping CSV in the print language (N508)" |
| Branch | `claude/gaps-693-694-1796770303` -> `main` |
| Created / merged | 2026-12-08T22:53:52Z / 2026-12-08T22:56:16Z (2 min 24 s) |
| Merge method | Squash: 1 PR commit; merge commit `007b68ac83b67b4821af0436349e2b2cf787c973`, one parent (`b6d85ee1…`), subject reworded from the PR title and ends `(#446)`. `auto_merge` set. |
| PR CI run | Run 48181218610, `pull_request`, head `fdac2100`, success |
| Check runs on head `fdac2100bb3f5a4caf087f69fd73045f1f1872f6` (9) | id-check success (147884371455); ship-check success (147884371845); build success (147884440241); checks success (147884440115); test (1) success (147884440322); test (2) success (147884440141); test (3) success (147884440111); ship-docs-check skipped (147884444581); verify success (147885625124) |
| CI on `main` after merge | Run 48181616890, `push`, success (22:56:19Z to 22:58:04Z) |
| Deploy | Run 48181916973, success (22:58:07Z to 22:59:02Z); jobs latest, build, deploy success |
| Live verification | Partial. G-693 archive entry and N508 record `tools/prints-exports/find-it-warnings.mjs` 34/34 on the live URL, but N508 (`docs/backlog.md:534`) says this run was "before the CSV fix". A live check of the CSV fix after deploy 48181916973: not found. |

## Last 100 workflow runs (all workflows)

`GET actions/runs?per_page=100&page=1`, total_count 2035; the page spans 2026-12-07T02:44:13Z to 2026-12-08T23:10:15Z.

| Workflow | Event | success | failure | cancelled | not finished |
| --- | --- | --- | --- | --- | --- |
| CI | pull_request | 36 | 1 | 3 | 1 (in progress) |
| CI | push (main) | 29 | 0 | 0 | 1 (queued) |
| Deploy GitHub Pages | workflow_run | 29 | 0 | 0 | 0 |
| Total | | 94 | 1 | 3 | 2 |

- The one failure: run 47867406579 (CI, `pull_request`, branch `ccr-09f7e0a2-20kbbe`, PR #419), jobs `test (2)` and
  `verify` failed; two earlier runs on that branch were cancelled by the concurrency rule (47867305349, 47867106107).
- Anomaly: run 47899525453 (CI, `push`, sha `6a0e90a…`, the merge of PR #426, created 2026-12-07T19:12:17Z) is still
  `queued`; no Deploy run exists for that sha. Later merges ran CI and deployed, so the content reached the site with
  the next deploy, but that merge itself was never checked on `main` (unverified why it is stuck).

## Last 30 merged pull requests (#417 to #446, merged 2026-12-07T02:46Z to 2026-12-08T22:59Z)

- All 30 target `main`. All 30 merge commits have exactly one parent and a subject ending in `(#N)`; 11 of them had 2 to
  53 PR commits, which proves squash for those 11; the other 19 had one commit and are consistent with squash
  (single-parent, `(#N)` subject). No merge commits and no evidence of rebase merges.
- Time open (created to merged), n=30: median 135 s (2 min 15 s); min 66 s; max 3991 s (66.5 min, #436). Two were
  open longer than 10 min (#436 3991 s, #426 2419 s); the next longest were #419 (491 s), #445 (489 s), #432 (349 s).
- Failing check before merge: 1 of 30 (#419: run 47867406579 failure, plus 2 cancelled runs, then green). Check runs on
  the final head sha: 0 failures in all 30.
- Branch reuse: #433, #434, #435 (and #403 earlier) came from the same branch `ccr-af02f0ae-adhtm8`, with 48 to 53
  commits each.

## Practices

| Practice | Status | Evidence |
| --- | --- | --- |
| Requirement traced to a backlog row / gap / ADR | Demonstrated | N502 `docs/backlog.md:538` -> #437; N478 + ADR-311 `docs/backlog.md:531` -> #403; G-693 + N508 `docs/backlog.md:534` -> #446 |
| ADR written and shipped in the same PR | Demonstrated | #403 head commit `66e7a4f5` "Ship ADR-311 … mark implemented"; ADR in `docs/adr-done/` |
| Pull request for every change to `main` | Demonstrated | 30 of 30 recent merge commits reference a PR number |
| Squash merge | Demonstrated | 30/30 single-parent; e.g. #437 (5 commits -> `10cbfbe2`), #403 (17 commits -> `69d1d536`) |
| CI on every PR with parallel test shards and a `verify` gate | Demonstrated | Runs 48013980960 (#437), 48181218610 (#446): test (1-3), build, checks, verify success |
| Id-collision check on PRs | Demonstrated | id-check success on #437 (147298445460), #403 (146163411007), #446 (147884371455) |
| Ship-only PRs skip the heavy checks | Demonstrated | #403 head check runs: checks/build/test/verify skipped, ship-docs-check success (146163449044) |
| Auto-merge on green | Demonstrated | `allow_auto_merge` true; #437 and #446 `auto_merge` set, merged within 2-3 min of opening |
| Human gate for an ADR / data-format change | Demonstrated | #403 `auto_merge` null, body "waits for review (ADR stop condition)", open 2 h 2 min |
| Full CI re-run on `main` after merge | Demonstrated | 47687327566, 48014263893, 48181616890 success; but one run stuck queued (47899525453) |
| Deploy only after green CI on `main` | Demonstrated | Deploy runs 47687523217, 48014578751, 48181916973 follow their CI runs; 29/29 deploys success |
| Live verification after deploy | Partly demonstrated (agent-recorded) | #437 via G-691 / PR #439 (11/11 on live site); #446 live run before the fix only; #403 not found |
| Branch protection / required checks on `main` | Not in place | `branches/main/protection` -> 404 "Branch not protected" |
| Short-lived branches | Not consistent | `ccr-af02f0ae-adhtm8` reused for #403, #433, #434, #435 |

## API errors

- `GET repos/{repo}/branches/main/protection`: HTTP 404 "Branch not protected".
- No other call failed.
