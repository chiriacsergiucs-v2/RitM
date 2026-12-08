# ADR-019: Deployment: CI gate, deploy after CI on the main tip, forward-only migrations with manual approval

- Status: Accepted (autonomous, confidence 81%) for the pipeline shape; production authorization stays with the owner
  (APF Gate F/G)
- Date: 2026-12-08 · Stage: RUN FLOW 04, first pass

## Problem

How code and database changes reach staging and production.

## Constraints

- Furniture Builder: a single `verify` aggregate check, SHA-pinned actions, `permissions: contents: read`, deploy only
  after CI succeeds on the `main` tip and only that sha (ER §C, §D; FB `ci.yml:248-267`, `deploy.yml:4-45`).
- Furniture Builder's shipped storage versions are never edited (FB ADR-012; ER §P): migrations are forward-only.
- No production deployment without authorization [APF:172].
- Secrets only in CI and backend secret stores (ADR-015).

## Alternatives

| Option | Benefits | Costs |
| --- | --- | --- |
| A. CI on every pull request; on merge to `main`: deploy client and apply migrations to staging automatically; production client deploy and production migrations through a GitHub environment that requires the owner's approval | Matches FB; human gate on production data | One approval per release |
| B. Fully automatic production deploys | Fast | Unreviewed schema changes on live pilot data |
| C. Manual deploys from a laptop | No CI setup | Unreproducible; secrets on personal machines |

## Decision

Option A. Migrations are SQL files applied in order, never edited after they reach staging; a destructive migration
needs an ADR and a backup taken first (ADR-020). The client and migrations of one release are deployed from the same
verified sha. Rollback: redeploy the previous client build; database fixes go forward with a new migration.

## Rationale

Keeps the FB pattern and adds the one gate pilot data needs.

## Consequences

- Two backend projects (staging, production); plan limits not verified (ADR-005).

## Risks

- A migration incompatible with the deployed client during rollout; migrations must be backward compatible with the
  previous client for one release.

## Reversibility

High.

## Verification

FLOW 11: a pull request runs `verify`; FLOW 13: a rehearsal applies migrations to staging and rolls the client back;
FLOW 14: production deploy run id and sha recorded.

## Dependencies

ADR-004, ADR-005, ADR-015, ADR-017, ADR-018, ADR-020.
