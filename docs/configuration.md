# Configuration & Reference (`dsh-install-ledger`)

> **DEPRECATED (`2026-12-06`)**: Retained for compatibility only; new setups should migrate to [`dsh-policy-ledger`](https://github.com/PerryLink/dsh-policy-ledger).

## Storage Path

By default, hash-chained JSONL snapshots are stored at:

```text
$DSH_HOME/install-ledger/<profile>.jsonl
```

## CLI Subcommands

| Subcommand | Example | Description |
| --- | --- | --- |
| `snapshot` | `dsh-install-ledger snapshot --profile web [--json]` | Record current profile bundles, versions, manifest hashes, and entry hashes |
| `list` | `dsh-install-ledger list --profile web` | List recorded snapshots for a profile |
| `verify` | `dsh-install-ledger verify --profile web` | Recompute and verify SHA-256 hash chain integrity |
| `check` | `dsh-install-ledger check --profile web` | Compare live profile against the last snapshot; exits `1` on drift |
| `diff` | `dsh-install-ledger diff --from before.jsonl --to after.jsonl` | Compare two ledger files |
| `export` | `dsh-install-ledger export --profile web --format csv` | Export ledger history as CSV or JSON |

## Runtime Tool (`install_ledger`)

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `action` | `string` | Yes | One of `snapshot`, `list`, `verify`, `check` |
| `profile` | `string` | Yes | Target DSH profile name (e.g., `web`) |

## Record Schema

Each JSONL line stores `v`, `type` (`"snapshot"`), `ts`, `profile`, `host`, `bundles[]` (`name`, `version`, `missing`, `manifestHash`, `entryHash`), `prev`, and `hash` (`sha256(prev + canonical(base))`). Bundles listed in `dsh.profile.bundles` but absent from `node_modules` are recorded with `missing: true`.
