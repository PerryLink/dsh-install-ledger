# dsh-install-ledger

[![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

English | [简体中文](README-zh.md)

**Hash-chained install and upgrade provenance ledger for DeepSeek Harness profiles — records bundle snapshots, detects drift, verifies chain integrity, and exports CSV/JSON.**

> **DEPRECATED (`2026-12-06`)**: This package is retained for compatibility only and is hidden from default plugin lists (`listedByDefault: false`). New users should adopt [`dsh-policy-ledger`](https://github.com/PerryLink/dsh-policy-ledger).

![dsh-install-ledger registered in the DeepSeek Harness Web UI](docs/assets/dsh-install-ledger-plugins-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC default mode compatible) · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · Zero runtime dependencies
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**674**（2026-12-19 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-12-19:2026-12-21/dsh-install-ledger)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->


### Try This First

> Run `install_ledger` to snapshot and verify bundle provenance for the `web` profile.

## Overview

`dsh-install-ledger` records the installed artifact state of a DeepSeek Harness (DSH) profile across upgrades and releases. Each snapshot captures every declared bundle, its version, manifest hash, entry hash, and whether it is missing from `node_modules`, chaining each JSONL record via SHA-256 to the previous snapshot.

Auditors and operators can verify tamper-evidence with `verify`, fail startup or CI on unexpected profile drift with `check`, diff two ledger files with `diff`, and export records to CSV or JSON.

## Quick Start

Record and verify snapshots for a profile from the CLI:

```bash
dsh-install-ledger snapshot --profile web
dsh-install-ledger verify --profile web
dsh-install-ledger check --profile web
```

To install as a DSH bundle (exposing the `install_ledger` runtime tool):

```bash
dsh plugin --profile <name> add github:PerryLink/dsh-install-ledger
```

## Core Capabilities

- **Tamper-evident hash chain**: Every JSONL record links to the prior record via `hash = sha256(prev + canonical(base))`; `verify` fails on tampered or reordered lines.
- **Artifact-level provenance**: Captures bundle name, version, `manifestHash`, `entryHash`, and explicit `missing: true` flags for declared bundles absent from `node_modules`.
- **Drift detection (`check`)**: Compares the live profile against the latest recorded snapshot and exits with status `1` on drift.
- **Release diff & export**: Compares two JSONL ledgers (`diff`) and exports history to CSV or JSON (`export`).
- **In-DSH runtime tool**: Registers `install_ledger` supporting `snapshot`, `list`, `verify`, and `check`.

## How It Works

1. **Snapshot**: Reads `dsh.profile.bundles` and inspects each bundle in the profile's `node_modules`, hashing its manifest and entry point.
2. **Chain Append**: Appends a canonicalized JSONL record linked to the previous record's SHA-256 hash under `$DSH_HOME/install-ledger/<profile>.jsonl`.
3. **Verify & Check**: Recomputes the full hash chain (`verify`) or compares the current on-disk profile against the latest snapshot (`check`).

## Commands, Tools & UI

| Surface | Name | Purpose |
| --- | --- | --- |
| CLI | `dsh-install-ledger snapshot / list / verify / check` | Record snapshots, list history, verify chain, and detect profile drift |
| CLI | `dsh-install-ledger diff / export` | Diff two JSONL files or export ledger records to CSV/JSON |
| Agent tool | `install_ledger` | Invoke `snapshot`, `list`, `verify`, or `check` for a profile inside DSH |

Full CLI subcommands and JSONL record schema are documented in [docs/configuration.md](docs/configuration.md).

## Configuration

Ledgers default to `$DSH_HOME/install-ledger/<profile>.jsonl`, and the package declares `listedByDefault: false` in `package.json`. See [docs/configuration.md](docs/configuration.md) for all flags and record fields.

## Security Boundaries, Permissions & Known Limitations

- **Read-only toward `node_modules`**: Never downloads, installs, or modifies bundles; only snapshots what is already installed in a profile.
- **No approval decisions**: Tracks installed artifacts only; pair with an approval ledger if you also audit human approval decisions.
- **Missing bundles preserved**: Bundles listed in `dsh.profile.bundles` but absent from `node_modules` are recorded as `missing: true` rather than silently skipped.

## Compatibility

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (compatible with `0.4.1-alpha.1` PTC default mode)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **Runtime dependencies**: Zero

## Extensions & Advanced Usage

- **Startup & CI drift gate**: Run `dsh-install-ledger check --profile web` before launching DSH or in CI to halt immediately when profile bundles change unexpectedly.
- **Migrating to `dsh-policy-ledger`**: New environments should adopt [`dsh-policy-ledger`](https://github.com/PerryLink/dsh-policy-ledger) as the unified successor.

## FAQ

**Where are snapshots stored?**
By default in `$DSH_HOME/install-ledger/<profile>.jsonl`.

**What happens if a bundle is listed in `dsh.profile.bundles` but missing from `node_modules`?**
It is recorded explicitly with `"missing": true` so drift and broken installs remain visible.

**Should I adopt this package for new profiles?**
No. It was deprecated on `2026-12-06`; use [`dsh-policy-ledger`](https://github.com/PerryLink/dsh-policy-ledger) instead.

## Ecosystem & Interoperability

`dsh-install-ledger` is part of the PerryLink DeepSeek Harness plugin family and has been superseded by `dsh-policy-ledger`. See [docs/family.md](docs/family.md) for the complete PerryLink plugin catalog.

## Development & License

```bash
pnpm test
```

Licensed under the [Apache-2.0](LICENSE) License.

<!-- automd:footer -->

### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。
<!-- /automd:footer -->
