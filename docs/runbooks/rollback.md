# Rollback and its rehearsals (WP-082)

How a release is rolled back (`docs/flow-06/environments-and-operations.md` §8, ADR-019) and how the two rehearsals on
staging are run: T-207 client rollback and T-208 forward-fix migration (D-609). Staging only, synthetic accounts only
(D-601).

Status: written, not run. The deploy workflow and its rollback input exist (`.github/workflows/deploy.yml`, WP-080),
but no staging project, GitHub environment or setting exists yet (OA-01, OA-02, OA-03, OA-10), so neither rehearsal has
run (G-106).

## The rollback input

`.github/workflows/deploy.yml` has a manual dispatch with one input, `sha`:

- The deploy guard (`scripts/ci/deploy-guard.mjs`) accepts only a full 40-hex sha that is an ancestor of `main` (or its
  tip) and has a successful `verify` check run; anything else fails the run before any environment is used (RV4-008).
- The `approve` job waits for the `production` environment approval: the owner is its required reviewer (OA-03). Where
  the GitHub plan offers no environment protection (OA-10), the written owner approval quoted in the release record is
  the accepted substitute (D-711). The job fails closed while the `production` environment has no settings (OA-02).
- The `staging` job then builds that sha with the staging settings, serves it inside the runner (no hosted staging
  client, RV4-001 option (a)) and runs the browser smoke against the staging backend (S6).
- Migrations are not re-applied for a rollback: the schema goes forward only (QG-10). The rolled-back client must still
  work with the current schema, which ADR-019 guarantees for one release.

Start it from the Actions tab (Deploy › Run workflow, field `sha`) or with
`gh workflow run deploy.yml -f sha=<full sha>`.

## Decision rule (production, §8)

| Failed smoke | Response |
| --- | --- |
| Client only | Client rollback through the input above (needs the production jobs of WP-090) |
| Schema, no data loss | Forward-fix migration with the owner's approval (T-208 procedure below) |
| Data loss or exposure | Restore (§9, WP-086) and the incident procedure (`threat-model.md` §14) |

A rollback is verified by rerunning the smoke and the four-state check (T-012 in production, T-011 on staging).

## Rehearsal T-207: client rollback on staging

1. Note the current `main` tip `N` and its green Deploy run (S6 passed).
2. Pick the previous `main` commit `P` with a green `verify`: `git log --first-parent --format=%H -n 2 origin/main`.
3. Dispatch Deploy with `sha=P`; approve in the `production` environment when asked.
4. Pass: the guard accepts `P`, the `staging` job's step summary shows `staging rollback: sha P`, and the browser smoke
   passes.
5. Negative checks in the same session: dispatch with a short sha, with a sha of an unmerged branch, and with a `main`
   sha whose `verify` failed (if one exists); each must fail in the guard job.
6. Roll forward: dispatch with `sha=N` (or let the next push to `main` deploy) and confirm the smoke passes again.
7. Record below.

## Rehearsal T-208: forward-fix migration on staging

1. On a branch, add a deliberately faulty but non-destructive migration (for example a check constraint that rejects a
   valid synthetic value), merge it through the normal pull request (the `verify` check must stay green, so the fault
   is one the SQL tests do not cover, chosen for the rehearsal and named in the pull request).
2. The Deploy run on that `main` tip applies it to staging; confirm the fault with the synthetic account (the save is
   refused).
3. Write the forward fix as a new migration that reverses the change; never edit or delete the faulty file (QG-10;
   `supabase/scripts/check-migrations.sh immutable` fails otherwise).
4. Merge it; the next Deploy run applies it, the hosted migration list equals `main`
   (`check-migrations.sh remote` in `.github/workflows/db-migrate.yml`) and the smoke passes.
5. Record below.

## Record

Durations are recorded, not targets (WP-082 evidence).

| Date | Rehearsal | Sha(s) | Deploy run id(s) | Duration | Smoke after | Issues |
| --- | --- | --- | --- | --- | --- | --- |
| — | T-207 | — | — | — | — | not run (G-106) |
| — | T-208 | — | — | — | — | not run (G-106) |
