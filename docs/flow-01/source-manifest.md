# FLOW 01 — Source manifest

- Stage: RUN FLOW 01 (source discovery and engineering audit), run 2026-12-08.
- Cutoff: 2026-12-08T23:10Z.

| ID | Source | Version / revision | Access | Inspected | Notes |
| --- | --- | --- | --- | --- | --- |
| SRC-01 | Ritm baseline `/Ritm/Ritm-baseline.md`, Library ID `libfile_0f5448309ebc81919acfba669b0c6902` | Unknown (APF line 11 cites revision 52 as an earlier read, not a current one) | **Blocked** | No | claude.ai project knowledge is not reachable from this session. Uploads held only the APF. The claude-artifacts search for "ritm" returned 0 results. See GAP-001. |
| SRC-02 | Other Ritm project knowledge (decision register, prototype checks, coverage index, competitor research, functional requirements, feature inventories) | Unknown | **Blocked** | No | Named in APF line 52. None of it is reachable here. See GAP-002. |
| SRC-03 | Ritm V1 APF (`docs/apf/Ritm-V1-APF.md`) | sha256 `757b8dd9…0897`, uploaded 2026-12-08 | Full | Yes | The process contract only. It contains no product requirements. |
| SRC-04 | `chiriacsergiucs-v2/furniture-builder` | `main` @ `007b68ac83b67b4821af0436349e2b2cf787c973` (2026-12-08T22:56:15Z) | Full, read-only | Yes | See `engineering-reference.md` and `delivery-trace.md`. |
| SRC-05 | Furniture Builder GitHub metadata (PRs, check runs, workflow runs, branch protection) | Read 2026-12-08 | Via `gh api` (REST) | Yes | See `delivery-trace.md`. GraphQL is refused in this environment. |
| SRC-06 | `chiriacsergiucs-v2/RitM` | Empty (no commits) before this stage | Full | Yes | The target repository (APF-R04). |

## Access limitations

1. The Ritm baseline and the rest of the Ritm project knowledge are not reachable (SRC-01, SRC-02). Per APF line 56,
   Gate A is **not** marked complete.
2. Only GitHub REST works here. GraphQL-only data (review threads, for example) is not inspected.
