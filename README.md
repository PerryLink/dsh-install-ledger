> **DEPRECATED / 已弃用（2026-12-06）**：本包保留仅为兼容；新用户请改用 [`dsh-policy-ledger`](https://github.com/PerryLink/dsh-policy-ledger)。本包已从插件列表默认隐藏。

# dsh-install-ledger

Last verified on DeepSeek Harness `dsh-v0.2.3-alpha.4` (2026-12-05).

[![DSH compatibility](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/PerryLink/dsh-plugin-ci/main/compatibility/badge.json)](https://github.com/PerryLink/dsh-plugin-ci/blob/main/compatibility/README.md)

> **Status:** npm publication is pending. Install from GitHub:
> `dsh plugin add github:PerryLink/dsh-install-ledger`.

![dsh-install-ledger snapshot, verify and diff preview](docs/preview.svg)

Install and upgrade provenance for DeepSeek Harness profiles.

`dsh-approval-ledger` records **approval decisions**. This package records the
**installed artifact**: which bundle, which version, which manifest and entry
hash, in which profile, chained to the previous snapshot. That is the data an
auditor needs when asking "what changed between these two releases?"

## CLI

```sh
dsh-install-ledger snapshot --profile web
dsh-install-ledger snapshot --profile web --json
dsh-install-ledger list --profile web
dsh-install-ledger verify --profile web
dsh-install-ledger check --profile web
dsh-install-ledger diff --from before.jsonl --to after.jsonl
dsh-install-ledger export --profile web --format csv
```

Default path: `$DSH_HOME/install-ledger/<profile>.jsonl`.

## Runtime tool

The bundle registers `install_ledger`:

```json
{ "action": "snapshot", "profile": "web" }
```

Actions: `snapshot`, `list`, `verify`, `check`. `check` compares the current
profile with the last record and exits 1 on drift; use it at startup or in CI.

## Record shape

```json
{
  "v": 1,
  "type": "snapshot",
  "ts": "2026-11-30T...",
  "profile": "web",
  "host": "...",
  "bundles": [
    { "name": "@deepseek-ai/dsh-base", "version": "0.2.3-alpha.2", "missing": false, "manifestHash": "...", "entryHash": "..." }
  ],
  "prev": "previous-record-hash-or-null",
  "hash": "sha256(prev + canonical(base))"
}
```

`verify` recomputes the chain; a tampered or reordered record fails.

## Boundary

- It does not read approval decisions; pair it with `dsh-approval-ledger`.
- It does not download or install anything; it snapshots what is already in a
  profile's `node_modules`.
- A bundle listed in `dsh.profile.bundles` but missing from `node_modules` is
  recorded as `missing: true`, not skipped.

## License

MIT