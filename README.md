# Ritm

Ritm V1 is delivered through the staged process in [`docs/apf/Ritm-V1-APF.md`](docs/apf/Ritm-V1-APF.md) (authoritative).

- `docs/apf/` — the APF and its review (ambiguities, decisions)
- `docs/flow-NN/` — the artifacts of each stage
- `goals/` — goal files driven to verified completion; `goals/reports/` — their reports
- `docs/backlog.md` — the work ledger; `docs/gaps.md` — everything not built
- `scripts/` — document, id, coverage, work-package, ledger, licence and CI checks, and the generators for the
  dashboard, the integrated baseline draft and the scope manifest

## Commands

Node 24 (`.nvmrc`), pnpm (`packageManager`). CI (`.github/workflows/ci.yml`) is the source of truth; its single
required check is `verify`.

| Check       | Command                                   |
| ----------- | ----------------------------------------- |
| Install     | `pnpm install --frozen-lockfile`          |
| Lint        | `pnpm lint`                               |
| Format      | `pnpm format:check` (`pnpm format` fixes) |
| Type-check  | `pnpm typecheck`                          |
| Test        | `pnpm test`                               |
| Build       | `pnpm build`                              |
| Docs        | `pnpm docs:check`                         |
| Licences    | `pnpm check:licences`                     |
| Ids         | `pnpm check:ids`                          |
| Environment | `pnpm env:check`                          |
