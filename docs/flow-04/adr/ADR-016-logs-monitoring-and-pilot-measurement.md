# ADR-016: Logs, monitoring and pilot measurement: first-party event log only, no third-party telemetry

- Status: Accepted (autonomous, confidence 82%); retention periods and participant information go to FLOW 06 (ADR-021)
- Date: 2026-12-08 · Stage: RUN FLOW 04, first pass

## Problem

The pilot must measure outcomes [B:611-617], [B:627-733] while the product collects no telemetry beyond those pilot
measurement events (F-013). Operators also need to know when the service is down.

## Constraints

- Publication evidence uses stable trainer, client, session and note ids, the sharing state at publication and the
  server timestamp; no note text or workout values [B:724].
- First successful publication time and the initiating actor are separate facts from the visible author [B:730].
- Missing events make a trainer indeterminate, so event loss must be visible [B:724].
- Furniture Builder forbids telemetry, analytics and error reporters (FB ADR-126 "Still forbidden").
- Link previews by automated agents must be separable from participant actions [B:583], [B:818].

## Alternatives

| Option | Benefits | Costs |
| --- | --- | --- |
| A. A `measurement` domain: an append-only server table of pilot events written inside the same transaction as the business command (for example note publication), with ids and metadata only; provider logs for operations; an uptime check from CI | Events cannot be lost or faked by a client; no third party; minimal data | Event types must be designed in the second pass |
| B. A third-party product analytics SDK | Dashboards | Telemetry, a new processor, data beyond need |
| C. Client-side event batches to the backend | Captures UI-only events | Client can drop or replay; weaker evidence |

## Decision

Option A. Business events that pilot metrics need (invitation issued/accepted, category granted/revoked, session
finished, note published, entry saved) are recorded server-side by the command's SQL function in the same transaction,
with actor id, subject ids, server time and the effective grant state, and never content values [B:724]. UI-only
timings needed by pilot tests (for example time to first saved portion [B:613]) are measured by the pilot team in
moderated sessions, not by in-app tracking, unless FLOW 03 specifies a client event with a stated purpose. No
third-party analytics, error reporter or tracking pixel. Errors are shown to the user and logged in the provider's
function logs; an hourly scheduled CI job checks that the app URL and the backend health endpoint answer.

## Rationale

Same-transaction events are the strongest evidence for the week-four rule [B:722-724] and collect the least data.

## Consequences

- `measurement` is a dependency of other domains' server functions (`domains.md`).
- An export of the event table (ids only) is the analysis input.

## Risks

- Event schema too narrow for a later metric; events are additive.

## Reversibility

High.

## Verification

SQL tests: publishing a note writes exactly one publication event in the same transaction; a rolled-back command writes
none; no event column holds note text or set values. A dependency audit finds no analytics SDK.

## Dependencies

ADR-005, ADR-006, ADR-013, ADR-021.
