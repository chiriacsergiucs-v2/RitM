# FLOW 01 — Gap register

| ID | Type | Description | Affects | Blocker | Unblocks with | Cost |
| --- | --- | --- | --- | --- | --- | --- |
| GAP-001 | Access | The Ritm baseline (SRC-01) cannot be read. | FLOW 01 knowledge audit, FLOW 02–09 | claude.ai project knowledge is not reachable from Claude Code | Owner commits `Ritm-baseline.md` to `RitM/docs/baseline/` or pastes it into the session | S (owner) |
| GAP-002 | Access | Other Ritm project knowledge (SRC-02) cannot be read. | FLOW 01 inventory, FLOW 02 | Same as GAP-001 | Same as GAP-001 | S (owner) |
| GAP-003 | Process | No writable versioned store is defined for the baseline (APF-R03). | FLOW 09 integration | APF does not specify one | Owner decides: the repository holds the baseline (recommended, D-002) or an export/import step is defined | S |
| GAP-004 | Scope | No owner feature selection yet. | FLOW 10–14 | Needs FLOW 09 output plus the owner's selection | Owner selection after FLOW 08/09 | M |
| GAP-005 | Access | Production hosting target and credentials are unknown. | FLOW 14 | Not defined anywhere reachable | Owner decision (FLOW 04/06) | M |

## Knowledge audit status

The knowledge audit (strengths, contradictions, duplicates, open decisions and evidence quality of the Ritm baseline)
**could not be performed**: GAP-001 blocks it. Nothing about the Ritm product is inferred here.
