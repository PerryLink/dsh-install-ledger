# dsh-install-ledger — Install Provenance Ledger

> **DEPRECATED (`2026-12-06`)**: This package is retained for compatibility only and is hidden from default plugin lists (`listedByDefault: false`). New users should adopt **`dsh-policy-ledger`**.

`dsh-install-ledger` (Cordis row ID `perrylink-install-ledger`) records installed bundle snapshots across DeepSeek Harness profile upgrades. Each JSONL entry captures bundle name, version, `manifestHash`, `entryHash`, and `missing: true` markers linked in a SHA-256 hash chain, with drift checks, ledger diffs, and CSV/JSON export.

## Entry Points

| Surface | Name | Purpose |
| --- | --- | --- |
| CLI | `dsh-install-ledger snapshot / list / verify / check` | Record snapshots, list history, verify hash chain, and detect profile drift |
| CLI | `dsh-install-ledger diff / export` | Diff two JSONL ledgers or export records to CSV/JSON |
| Runtime tool | `install_ledger` | Invoke `snapshot`, `list`, `verify`, or `check` inside DSH |

## Security Boundaries & Limitations

- **Read-only toward `node_modules`**: Never downloads, installs, or modifies bundles; only snapshots installed artifacts.
- **Artifact provenance only**: Does not record human approval decisions.
- **Migration**: Deprecated on `2026-12-06`; adopt `dsh-policy-ledger` as the unified successor.
