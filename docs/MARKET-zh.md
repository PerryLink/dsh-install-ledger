# dsh-install-ledger — 插件安装溯源台账

> **已弃用（`DEPRECATED 2026-12-06`）**：本包仅为存量兼容保留，默认不在插件列表展示（`listedByDefault: false`）。新部署与持续维护用户请直接迁移至 **`dsh-policy-ledger`**。

`dsh-install-ledger`（Cordis 行 ID `perrylink-install-ledger`）用于记录 DeepSeek Harness profile 在升级与变更过程中的已安装插件快照：采集包名、版本、`manifestHash`、`entryHash` 以及缺失标记，通过 SHA-256 哈希链写入 JSONL，并支持漂移检测、差异比对与 CSV/JSON 导出。

## 核心入口

| 入口 | 名称 | 用途 |
| --- | --- | --- |
| CLI | `dsh-install-ledger snapshot / list / verify / check` | 采集快照、查看历史、校验哈希链与检测 profile 漂移 |
| CLI | `dsh-install-ledger diff / export` | 对比两份 JSONL 台账或导出为 CSV/JSON |
| 运行时工具 | `install_ledger` | 在 DSH 内对指定 profile 执行 `snapshot`、`list`、`verify` 或 `check` |

## 安全边界与已知限制

- **对 `node_modules` 严格只读**：不下载、不安装、不修改任何插件，仅对当前已安装产物采集快照。
- **不记录审批结论**：仅追踪已安装产物状态，如需记录人工审批结论请搭配审批台账使用。
- **迁移建议**：本包已于 `2026-12-06` 标记弃用，请使用统一继任者 `dsh-policy-ledger`。
