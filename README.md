<div align="center">

# dsh-install-ledger

**面向 DeepSeek Harness profile 的哈希链安装与升级溯源台账：记录插件快照、检测漂移、校验 SHA-256 哈希链并导出 CSV/JSON。**

**简体中文** | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.13` · DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [市场详情](docs/MARKET-zh.md)

</div>

> **已弃用（`DEPRECATED 2026-12-06`）**：本包仅为存量兼容保留，默认不在插件列表展示（`listedByDefault: false`）。新部署用户请直接采用统一继任者 **`dsh-policy-ledger`**。

`dsh-install-ledger`（Cordis 行 ID `perrylink-install-ledger`）在 DeepSeek Harness profile 的每次升级与变更中采集已安装插件的包名、版本、`manifestHash`、`entryHash` 及缺失标记，并通过 SHA-256 哈希链追加到 JSONL 台账，便于校验篡改、检测漂移与导出审计记录。

## 快速上手

1. 使用 CLI 采集、校验与检查指定 profile 的快照：

```bash
dsh-install-ledger snapshot --profile web
dsh-install-ledger verify --profile web
dsh-install-ledger check --profile web
```

2. 如需作为 DSH 插件挂载 `install_ledger` 运行时工具（仅限兼容维护场景，新用户建议使用 `dsh-policy-ledger`）：

```bash
dsh plugin --profile <name> add dsh-install-ledger
```

3. 装完后第一句试试：

> 运行 `install_ledger`，为 `web` profile 采集一次插件快照并校验哈希链完整性。

## 核心能力

- **防篡改哈希链**：每条 JSONL 记录按 `hash = sha256(prev + canonical(base))` 链接前一条记录，`verify` 可检出篡改或乱序。
- **产物级溯源**：记录包名、版本、`manifestHash`、`entryHash`，对声明在 profile 中但 `node_modules` 缺失的包显式标为 `missing: true`。
- **漂移检测（`check`）**：将实时 profile 与最新快照比对，发生未预期变更时以退出码 `1` 失败，适合启动前或 CI 门禁。
- **差异比对与导出**：通过 `diff` 比较两份 JSONL 台账，通过 `export` 导出 CSV/JSON，并在 DSH 内注册 `install_ledger` 工具。

## 命令、工具与界面

| 入口 | 名称 | 用途 |
| --- | --- | --- |
| CLI | `dsh-install-ledger snapshot / list / verify / check` | 采集快照、列出历史、校验哈希链与检测漂移 |
| CLI | `dsh-install-ledger diff / export` | 对比两份 JSONL 台账或导出为 CSV/JSON |
| 运行时工具 | `install_ledger` | 在 DSH 内部执行 `snapshot`、`list`、`verify` 或 `check` |

完整 CLI 子命令与 JSONL 字段定义见 [docs/configuration.md](docs/configuration.md)。

## 配置

台账默认写入 `$DSH_HOME/install-ledger/<profile>.jsonl`，`package.json` 声明 `listedByDefault: false`，可在 `cordis.patch.yml` 指定默认 profile：

| 键 | 默认值 | 说明 |
| --- | --- | --- |
| `profile` | `web` | `install_ledger` 运行时工具默认读取与记录的 DSH profile 名称 |

```yaml
- insert:
    - id: perrylink-install-ledger
      name: dsh-install-ledger
      config:
        profile: web
```

## 安全边界与兼容性

- **对 `node_modules` 严格只读**：不下载、不安装、不修改任何插件，仅对当前已安装产物采集快照。
- **仅追踪产物状态**：不记录人工审批结论；缺失插件保留 `missing: true` 而不静默跳过。
- **兼容版本与迁移**：支持 DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`、Node.js `^24.22.3 || >=26.13.1`、零运行时依赖。本包已于 `2026-12-06` 弃用，新场景请迁移至 `dsh-policy-ledger`（插件家族目录见 [docs/family.md](docs/family.md)）。

## 开发与许可证

```bash
pnpm install
pnpm run check
```

基于 [Apache-2.0](LICENSE) 许可证发布。市场详情见 [docs/MARKET-zh.md](docs/MARKET-zh.md) 与 [docs/MARKET-en.md](docs/MARKET-en.md)。
