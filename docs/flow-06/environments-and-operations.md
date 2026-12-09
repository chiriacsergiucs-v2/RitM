# FLOW 06 — Environments, deployment and production operations

- Stage: RUN FLOW 06, run 2026-12-08. Builds on ADR-005 (backend), ADR-008 (email), ADR-015 (configuration), ADR-016
  (monitoring), ADR-017 (tests), ADR-018 (hosting), ADR-019 (deployment), ADR-020 (backups), ADR-021 (privacy), and on
  Furniture Builder's demonstrated CI and deploy pattern (`docs/flow-01/engineering-reference.md` §C, §D;
  `docs/flow-01/delivery-trace.md`).
- **Owner decisions OD-1..OD-4 are pending.** This file designs around them; it names the recommended option of each ADR
  and an alternative, and never assumes that an account, project, domain, secret or permission exists. Every item that
  needs an owner action is marked **[owner]**.
- Prices: only the figures already verified in ADR-005/ADR-020 (supabase.com/pricing read on 2026-12-08) are repeated;
  every other cost is "not verified".

## 1. Environments

| Environment | Purpose | Client | Backend | Email | Data | Who deploys | Exists today |
| --- | --- | --- | --- | --- | --- | --- | --- |
| E-LOCAL | Development and debugging | `pnpm dev` (Vite) | Provider CLI local stack in Docker (ADR-017), migrations applied from `supabase/migrations` | The local stack's test mail catcher (which tool it bundles is not verified) | Synthetic seed only | Developer | No (FLOW 11) |
| E-CI | Every pull request and every push to `main` | Production build (`pnpm build`) for bundle checks and the browser smoke suite | Fresh local stack per job; migrations from empty, then SQL tests | Test mail catcher | Synthetic fixtures created per test (`test-matrix.md` §Fixtures) | GitHub Actions, no secrets | No (FLOW 11) |
| E-STAGING | Pre-production rehearsal: migrations, four-state checks on a real provider project [B:47], restore rehearsal | Same build as production, staging settings (ADR-015) | Provider project `staging` **[owner]** (OD-1) | Production-grade sender on a staging sub-address **[owner]** (OD-2) | Synthetic accounts only, always | CI after merge to `main`, automatic (ADR-019) | No |
| E-PROD | Pilot | Build of the verified `main` sha | Provider project `production` **[owner]** (OD-1, plan per OD-4) | Production sender **[owner]** (OD-2) | Synthetic until LEG-01..LEG-08 are decided; then pilot participants | CI after the owner's approval in a protected GitHub environment (ADR-019) | No |

Notes:

- Two provider projects are recommended (ADR-005, ADR-019); whether the chosen plan allows them at no extra cost is not
  verified (ADR-019 consequences). Alternative if only one project is available: no staging backend; staging checks run
  on the CI local stack only, and the four-state checks [B:47] run on production with synthetic accounts before any
  participant data (weaker: no rehearsal of production migrations or restore on a real project). Recorded as RISK-005.
- Preview deployments per pull request are not designed: GitHub Pages has no preview environments (ADR-018 lists
  previews only for Option B hosts).

## 2. Configuration and secrets per environment

| Setting | Kind (ADR-015) | E-LOCAL | E-CI | E-STAGING | E-PROD | Stored in |
| --- | --- | --- | --- | --- | --- | --- |
| Backend URL | Public build setting | Local stack URL | Local stack URL | Staging project URL **[owner]** | Production project URL **[owner]** | `.env.local` (git-ignored); GitHub environment variables |
| Publishable (anon) key | Public build setting | Local stack key | Local stack key | **[owner]** | **[owner]** | Same |
| Enabled feature ids (`features.ts`) | Build-time constant | All eligible | All eligible | Owner-approved scope (FLOW 10) | Owner-approved scope | Repository |
| Service key | Secret | Local only | Not present | Backend secret store **[owner]** | Backend secret store **[owner]** | Never in GitHub unless a job needs it; none is designed to |
| Database connection for migrations | Secret | Local | Local | GitHub environment `staging` secret **[owner]** | GitHub environment `production` secret **[owner]** | GitHub environments |
| SMTP credentials | Secret | — | — | Backend auth settings **[owner]** | Backend auth settings **[owner]** | Provider |
| Auth settings: code lifetime, attempt limits, session length (OPEN-313) | Provider configuration | `supabase/config.toml` | Same | Applied by migration job or dashboard **[owner]** | Same | Versioned file; dashboard drift checked manually (§7) |
| Custom domain, CSP origin list | Build setting | — | — | **[owner]** (OD-3) | **[owner]** (OD-3) | Repository |

## 3. Deployment pipeline and permissions

```mermaid
flowchart LR
  PR["Pull request"] --> CI["CI: static, unit, ui, sql, build, e2e → verify (single required check)"]
  CI -->|"squash merge"| MAIN["main"]
  MAIN --> CIM["CI on main (full)"]
  CIM -->|"success, sha = main tip"| STG["Deploy staging: migrations, then client"]
  STG --> STGT["Staging checks: four states, smoke"]
  STGT -->|"owner approval in GitHub environment 'production'"| BK["Pre-migration dump (if the release has migrations)"]
  BK --> PRODM["Production migrations"]
  PRODM --> PRODC["Production client deploy (same sha)"]
  PRODC --> SMOKE["Production smoke T-209..T-213"]
  SMOKE -->|"fail"| RB["Rollback (section 8)"]
```

| Action | Who may do it | Mechanism | Evidence recorded |
| --- | --- | --- | --- |
| Open a pull request | Any collaborator | GitHub | PR number |
| Merge to `main` | Collaborator after `verify` is green; documentation merges per APF review D-005; application code only after Gate E (APF review D-005) | Squash merge (Demonstrated in Furniture Builder, delivery trace) | Merge sha |
| Deploy to staging | CI only | `workflow_run` of CI on `main`, deploy only when the run's sha equals the `main` tip and only that sha (FB `deploy.yml` pattern, ER §D) | Run id, sha |
| Apply staging migrations | CI only | Same workflow, `staging` environment secret | Run id, migration list |
| Approve production | **The owner only** **[owner]**: required reviewers on the GitHub environment `production` (setting not verified to exist; GitHub plan and repository visibility affect availability, not verified) | GitHub environment protection | Approval record |
| Production migrations and client | CI after approval | `production` environment | Run id, sha, dump reference |
| Grant trainer capability | Pilot operator (owner) | A documented operator procedure on the frozen roster (ADR-007) | Operator log entry (ids only) |
| Restore a backup | Owner | Provider console or procedure (§9) | Incident or rehearsal record |

Workflow hardening (from ER §C, transferred): every workflow sets `permissions: contents: read` and raises only what a
job needs (`pages: write`, `id-token: write` for the Pages deploy); actions pinned by commit SHA; `pull_request_target`
not used; no secret is referenced by a job that runs on `pull_request` (QG-14).

Branch protection on `main` requiring `verify` is recommended; Furniture Builder has none (delivery trace: HTTP 404
"Branch not protected"), and whether it is available for this repository depends on its visibility and plan (not
verified) **[owner]**.

## 4. Infrastructure and external services

| Service | Role | Recommended (ADR) | Alternatives (ADR) | Owner decision | Data it holds | Configuration owner |
| --- | --- | --- | --- | --- | --- | --- |
| Managed backend | Database, RLS, auth, SQL functions, scheduled jobs if any | Supabase, EU region, owner's account (ADR-005 A) | Custom Node server + managed Postgres (B); Firebase (C); self-hosted Postgres + PostgREST (D) | OD-1 | All C3, C4 and auth data | Owner |
| Email sender | Sign-in codes | Transactional provider over SMTP on the owner's domain, tracking off (ADR-008 A) | Owner's mailbox over SMTP (B); built-in sender (C, unusable: team-only, "2 messages per hour"); no email (D) | OD-2 | Email addresses, codes | Owner |
| Static host | Serves the client | GitHub Pages, custom domain if provided (ADR-018 A) | Header-capable static host (B); provider-hosted static files (C, not verified) | OD-3 | Visitor IPs in host logs (not verified) | Owner |
| Domain and DNS | Sender authentication, stable origin for PWA scope and CSP | Owner's domain (ADR-008, ADR-018) | GitHub Pages project URL (no custom domain) | OD-2, OD-3 | — | Owner |
| Backups | Recovery | Provider daily backups on a paid plan + pre-migration dumps (ADR-020 A) | Free plan + scheduled encrypted dumps (B); none (C) | OD-4 | Copies of all data | Owner |
| Source and CI | Code, pipeline, environments | GitHub repository `chiriacsergiucs-v2/RitM` (APF review APF-R04) | — | — | No production data (QG-14) | Owner |
| Uptime check | Availability signal | Scheduled GitHub Actions job (ADR-016) | External uptime service (a new processor; not chosen) | — | URLs only | Owner |

## 5. Failure modes

| ID | Failure | Detection | User-visible effect (FLOW 03 behaviour) | Response |
| --- | --- | --- | --- | --- |
| FM-01 | Backend unreachable or paused (Free plan pauses "after 1 week of inactivity", ADR-005) | Uptime check (T-214); participant report | Saves show "Not yet confirmed" (D-317); offline label on day view and calendar (F-017 E2, F-045 E1); drafts kept on device | Resume project; Pro plan removes the pause (OD-1/OD-4) |
| FM-02 | Email codes not delivered or in spam | Sign-in failures reported; T-215 on staging | Cannot sign in (ADR-007 sole method); signed-in sessions continue | Check sender authentication; operator support; provider status |
| FM-03 | Bad client release (crash, broken flow) | Production smoke (T-209..T-213); participant report | Feature unusable | Client rollback (§8) |
| FM-04 | Bad migration (wrong constraint, policy gap) | Staging checks; production smoke four-state (T-012) | Saves rejected or, worst case, data exposure | Stop; forward-fix migration or restore (§8, §9); if exposure, incident procedure (`threat-model.md` §14) |
| FM-05 | Client and schema incompatible during rollout | Smoke; error kinds in function logs | Commands fail with contract errors | Migrations stay backward compatible with the previous client for one release (ADR-019); deploy order migrations → client |
| FM-06 | Browser storage eviction on a device | Participant report; device checks (T-076) | Draft lost (ADR-010 risk) | None server-side; documented limitation |
| FM-07 | Provider incident or data loss | Provider status; uptime check | Outage | Restore from backup (§9); data since the last backup is lost (ADR-020) |
| FM-08 | Secret exposure | Secret scan (T-177), provider notice, report | None until misused | Rotate; incident procedure |
| FM-09 | Event write failure | SQL test T-043 | None (BR-044: user action completes) — conflicts with ADR-016's same-transaction design; see RISK-015 | FLOW 04b/09 decide |
| FM-10 | GitHub Pages or CI outage | Deploy job fails | No new release; current release keeps serving | Wait; manual redeploy of the same sha |
| FM-11 | Quota or plan limit reached (database size, MAU, emails) | Provider usage page (not verified which alerts exist) | Writes or sign-ins refused | Upgrade plan **[owner]**; at 20 participants the Free limits quoted in ADR-005 ("500 MB database size", "50,000 monthly active users") are far above expected use, but no measurement exists yet |

## 6. Cost assumptions

| Item | Verified figure | Source | Status |
| --- | --- | --- | --- |
| Backend Free plan | $0; "500 MB database size", "50,000 monthly active users", paused after 1 week inactive, backups "Not included" | ADR-005, supabase.com/pricing read 2026-12-08 | Verified in FLOW 04a, not re-verified here |
| Backend Pro plan | "from $25/month", "Daily backups stored for 7 days" | ADR-005, ADR-020, same page | Verified in FLOW 04a; per-project compute and usage charges **not verified**; whether staging needs a second paid project **not verified** |
| Email provider | — | — | **Not verified** (ADR-008) |
| Domain | — | — | **Not verified** |
| GitHub Pages and Actions minutes for this repository | — | — | **Not verified** (depends on visibility and plan) |
| Static host alternative (ADR-018 B) | — | — | **Not verified** |

No expenditure is authorized by this document (APF decision policy). The minimum spend scenario is Free backend +
GitHub Pages without a custom domain + an email provider's free tier if one exists (not verified); it carries FM-01's
pause and no backups (RISK-001).

## 7. Monitoring

| Signal | Mechanism | Cadence | Alert to | Data |
| --- | --- | --- | --- | --- |
| App URL answers with the expected version stamp | Scheduled CI job (ADR-016), T-214 | Hourly (ADR-016) | Owner via the GitHub failed-workflow notification | URL, status code, version |
| Backend health | Same job calls a health function that reads no personal data | Hourly | Same | Status only |
| Function errors | Provider function logs (ids and error kinds only, `threat-model.md` §12) | Reviewed daily during the pilot (proposal) | Owner | Error kind counts |
| Sign-in failures | Provider auth logs (content not verified) | During the pilot, on report | Owner | — |
| Event-stream completeness | Count of pilot events per day vs confirmed sessions (indeterminate rule [B:724]) | Weekly during the pilot | Pilot team | Ids only |
| Configuration drift | Compare dashboard auth settings with `supabase/config.toml` | Before each production release (checklist) | Owner | Settings |

No third-party monitoring, analytics or error reporter (ADR-016, ADR-021). No numeric alert thresholds are set beyond
"the check failed"; thresholds would be invented without pilot data.

## 8. Rollback design

| Layer | Rollback | Notes |
| --- | --- | --- |
| Client | Redeploy the previous verified sha through the same workflow (manual dispatch with the sha) | PWA clients update at their next load; the previous build must still match the schema (ADR-019 one-release compatibility) |
| Database schema | **Forward-only** (ADR-019): rollback means a new forward migration that reverses or fixes the change, or a restore (§9) | Migrations already applied to staging or production are never edited (QG-10) |
| Data damaged by a release | Forward-fix data migration from known-good state, or point restore | Restore loses writes since the backup (ADR-020) |
| Configuration (auth settings) | Re-apply the versioned config | Recorded in the release checklist |

Decision rule for a failed production smoke (T-209..T-213): client-only failure → client rollback; schema failure without
data loss → forward-fix migration with owner approval; data loss or exposure → restore and incident procedure. A
rollback is verified by rerunning the production smoke and the four-state check T-012.

## 9. Backup restore rehearsal (before the pilot, on staging)

1. Seed staging with the synthetic journal fixture set (FX-01..FX-06 in `test-matrix.md`).
2. Take a backup by the chosen method (OD-4: provider backup or logical dump).
3. Apply a deliberately damaging change on staging (delete one synthetic client's sessions).
4. Restore by the documented procedure; time the steps (recorded, not a target).
5. Verify: synthetic journals equal the seed (row counts and checksums of ids and values), the four-state tests pass
   (T-011), migrations list matches `main`, sign-in works.
6. Record run id, duration, issues; delete any dump used per LEG-07.

Test T-206 is this rehearsal; T-207 rehearses a client rollback; T-208 a forward-fix migration.

## 10. Release checklist hooks (consumed by FLOW 13/14)

- `verify` green on the release sha; staging checks green (T-011, T-205); dump taken if migrations (ADR-020);
  owner approval recorded; production smoke green (T-209..T-213); evidence: run ids and sha. Pushed ≠ merged ≠ deployed ≠
  live-verified (FB practice, ER §D).
