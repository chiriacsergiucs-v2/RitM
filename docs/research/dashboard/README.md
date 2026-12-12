# Plan dashboard: design and data

Design for the interactive dashboard that navigates the feature-plan results (see
`docs/research/chain-of-thought-guide.md` for the data model and parsing contract).

- `design-tokens.css`: the "Observatory" look as CSS custom properties and base classes. Source of truth for the
  dashboard; the design canvas "Ritm plan dashboard design" (three artboards: overview page, entry page, tokens
  board) shows the same values.
- `build-data.py`: reads the result documents and writes one JSON file with every entity and edge of the plan
  (catalogue features, raw rows, entries, dependencies, early decisions, ADR candidates, milestones, tasks, risks,
  open questions, matrix and sheet rows). Run `python3 docs/research/dashboard/build-data.py <out.json>` from the
  repository root. The output is not committed: it is derived, and the dashboard page loads it as a file.

The look: dark instrument panel (ground `#070B14` with a 48 px grid of `#0D1522`), glass panels with hairline
borders, one cold accent (`#38E0FF`) for ids and links, one warm warning colour (`#FFB347`) for decisions, proposals
and `[VERIFY]`, a pass green for check results, Space Grotesk display, Inter body, JetBrains Mono for ids and numbers.
Accent and warning differ in lightness as well as hue; muted text keeps 4.6:1 on the ground.

## Page

- `page.html`: the dashboard page itself, written against the tokens above. It is the body of the published artifact
  (the artifact viewer adds the document skeleton), so it starts with `<title>` and has no `<html>` or `<body>`.
  It fetches `data.json` from its own folder.
- Published copy: https://claude.ai/artifact/Qcr7PP6o47T7HD8PhTGcn7 (private artifact; the design canvas it follows is
  https://claude.ai/artifact/MJdqnQcg9BFtwNrRooJRxS).
- To rebuild after the research documents change: run `build-data.py` into a folder next to a copy of `page.html`,
  then publish both files again. Views: overview, research (chapters, lines, raw rows, VERIFY index), catalogue,
  entries, plan (milestones, layers, early decisions, tasks), decisions (order, ADR candidates, open questions,
  risks, approval sheet with a browser-only decision field and JSON export) and checks (plan and final checks, VERIFY
  counts, goal steps). Every id in the page links to its own view; research line numbers open the cited line.

