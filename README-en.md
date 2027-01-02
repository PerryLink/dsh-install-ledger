<div align="center">

# dsh-install-ledger

**Hash-chained install and upgrade provenance ledger for DeepSeek Harness profiles: records bundle snapshots, detects drift, verifies SHA-256 chain integrity, and exports CSV/JSON.**

[简体中文](README.md) | **English** | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.13` · DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Market Details](docs/MARKET-en.md)

</div>

> **DEPRECATED (`2026-12-06`)**: This package is retained for compatibility only and is hidden from default plugin lists (`listedByDefault: false`). New users should adopt **`dsh-policy-ledger`** as the unified successor.

`dsh-install-ledger` (Cordis row ID `perrylink-install-ledger`) captures bundle names, versions, `manifestHash`, `entryHash`, and `missing: true` markers across DeepSeek Harness profile upgrades, chaining each JSONL record via SHA-256 for tamper-evident verification, drift detection, and CSV/JSON export.

## Quick Start

1. Record, verify, and check snapshots from the CLI:

```bash
dsh-install-ledger snapshot --profile web
dsh-install-ledger verify --profile web
dsh-install-ledger check --profile web
```

2. To install as a DSH bundle exposing `install_ledger` (compatibility maintenance only; new setups should use `dsh-policy-ledger`):

```bash
dsh plugin --profile <name> add dsh-install-ledger
```

3. Try this first prompt:

> Run `install_ledger` to snapshot and verify bundle provenance for the `web` profile.

## Core Capabilities

- **Tamper-evident hash chain**: Links each JSONL record via `hash = sha256(prev + canonical(base))`; `verify` fails on tampered or reordered lines.
- **Artifact-level provenance**: Records bundle name, version, `manifestHash`, `entryHash`, and explicit `missing: true` flags for declared bundles absent from `node_modules`.
- **Drift detection (`check`)**: Compares the live profile against the latest recorded snapshot and exits with status `1` on drift.
- **Release diff & export**: Diffs two JSONL ledgers (`diff`), exports to CSV/JSON (`export`), and registers the in-DSH `install_ledger` tool.

## Commands, Tools & UI

| Surface | Name | Purpose |
| --- | --- | --- |
| CLI | `dsh-install-ledger snapshot / list / verify / check` | Record snapshots, list history, verify hash chain, and detect profile drift |
| CLI | `dsh-install-ledger diff / export` | Diff two JSONL files or export ledger records to CSV/JSON |
| Agent tool | `install_ledger` | Invoke `snapshot`, `list`, `verify`, or `check` for a profile inside DSH |

See [docs/configuration.md](docs/configuration.md) for full CLI flags and JSONL record schema.

## Configuration

Ledgers default to `$DSH_HOME/install-ledger/<profile>.jsonl` with `listedByDefault: false` in `package.json`; configure the default profile in `cordis.patch.yml`:

| Key | Default | Description |
| --- | --- | --- |
| `profile` | `web` | Default DSH profile name used by the `install_ledger` runtime tool |

```yaml
- insert:
    - id: perrylink-install-ledger
      name: dsh-install-ledger
      config:
        profile: web
```

## Security Boundaries & Compatibility

- **Read-only toward `node_modules`**: Never downloads, installs, or modifies bundles; only snapshots installed artifacts.
- **Artifact provenance only**: Does not record human approval decisions; missing bundles are recorded explicitly with `missing: true`.
- **Compatibility & migration**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1`, zero runtime dependencies. Deprecated on `2026-12-06`; migrate to `dsh-policy-ledger` (see [docs/family.md](docs/family.md)).

## Development & License

```bash
pnpm install
pnpm run check
```

Licensed under [Apache-2.0](LICENSE). See [docs/MARKET-en.md](docs/MARKET-en.md) and [docs/MARKET-zh.md](docs/MARKET-zh.md) for market details.
