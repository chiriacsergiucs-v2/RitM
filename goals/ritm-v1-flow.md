# Goal: Ritm V1 — run every ready APF stage to verified completion

## Context

The authoritative process is `docs/apf/Ritm-V1-APF.md`; the resolutions of its ambiguities are in `docs/apf/review.md`
(D-001: run every ready stage in order; D-004: stages that consume the Ritm baseline do not run while it is
unreachable; D-005: no application code before Gate E). The reference repository is `chiriacsergiucs-v2/furniture-builder`, read-only,
pinned at `007b68ac83b67b4821af0436349e2b2cf787c973`. Hard rules: never fabricate sources, features, results or
deployments; cite evidence; stop on owner-only decisions (scope approval, credentials, spending, production).

Ready now: FLOW 01, partially (the Furniture Builder audit is possible; the Ritm knowledge audit is blocked by GAP-001).
FLOW 02–14 are blocked by GAP-001 and GAP-004.

## Agents

| Step | Agent | Why |
| --- | --- | --- |
| FB practice inventory | general-purpose | read-only repo audit |
| FB delivery trace | general-purpose | GitHub REST evidence |
| Review | code-reviewer | independent of the writers |

## Checks

1. C1: Stage artifacts are present, well-formed, with unique IDs and an unchanged APF.
   - Command: `node scripts/check-docs.mjs`
   - Fix agent: technical-writer
2. C2: Every claim about Furniture Builder carries a file:line, PR or run citation.
   - Evidence: an independent reviewer's findings list is empty, or every finding is fixed and re-reviewed.
   - Fix agent: technical-writer
3. C3: No Ritm product fact is stated without a source.
   - Command: `! grep -rniE "Ritm (is|will|lets|helps)" docs/flow-01`
   - Fix agent: technical-writer

## Limits

Max loops: 3

## Report

goals/reports/ritm-v1-flow-2026-12-08.md
