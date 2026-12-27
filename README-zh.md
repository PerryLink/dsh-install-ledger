# dsh-install-ledger

[![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[English](README-en.md) | 简体中文

**面向 DeepSeek Harness Profile 的哈希链安装与升级溯源账本——记录 bundle 快照、检测配置漂移、校验哈希链完整性并支持 CSV/JSON 导出。**

> **已弃用（`2026-12-06`）**：本包仅保留用于存量兼容，且已从默认插件列表隐藏（`listedByDefault: false`）。新用户请直接改用 [`dsh-policy-ledger`](https://github.com/PerryLink/dsh-policy-ledger)。

![dsh-install-ledger 在 DeepSeek Harness 插件界面中的注册卡片](docs/assets/dsh-install-ledger-plugins-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Apache-2.0 · 零运行时依赖
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**674**（2026-12-19 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-12-19:2026-12-21/dsh-install-ledger)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

## 简介

`dsh-install-ledger` 用于记录 DeepSeek Harness（DSH）各 Profile 在安装与升级过程中的真实产物状态。每次快照都会采集全部已声明 bundle 的名称、版本、清单哈希、入口哈希以及缺失标记，并通过 SHA-256 哈希链串联写入 JSONL 文件。

运维与审计人员可通过 `verify` 校验历史记录是否被篡改或重排，通过 `check` 在启动或 CI 中阻断未登记的漂移变更，并支持双账本 `diff` 与 CSV/JSON 导出。

## 快速上手

在命令行对指定 Profile 执行快照、校验与漂移检查：

```bash
dsh-install-ledger snapshot --profile web
dsh-install-ledger verify --profile web
dsh-install-ledger check --profile web
```

作为 DSH 插件安装（注册 `install_ledger` 运行时工具）：

```bash
dsh plugin --profile <name> add github:PerryLink/dsh-install-ledger
```

## 核心能力

- **防篡改哈希链**：每条 JSONL 记录按 `hash = sha256(prev + canonical(base))` 链接前序快照，`verify` 可检出篡改与乱序。
- **产物级溯源信息**：记录 bundle 名称、版本、`manifestHash`、`entryHash`，并将声明存在但 `node_modules` 缺失的条目显式标为 `missing: true`。
- **漂移检测（`check`）**：将当前 Profile 与最新快照比对，存在漂移时返回退出码 `1`。
- **跨版本比对与导出**：支持对两份账本执行 `diff`，或通过 `export` 导出为 CSV/JSON 供外部审计系统消费。
- **DSH 内置代理工具**：注册 `install_ledger`，支持 `snapshot`、`list`、`verify`、`check` 四类操作。

## 工作原理

1. **采集快照**：读取 `dsh.profile.bundles` 并检查对应 `node_modules`，计算清单与入口文件哈希。
2. **链式落盘**：将规范化 JSONL 记录追加至 `$DSH_HOME/install-ledger/<profile>.jsonl`，并关联上一条记录的哈希。
3. **校验与比对**：`verify` 重算整条哈希链；`check` 将磁盘当前状态与最新记录逐项对比。

## 命令、工具与界面

| 入口类型 | 名称 | 用途说明 |
| --- | --- | --- |
| CLI 命令 | `dsh-install-ledger snapshot / list / verify / check` | 采集快照、查看记录、校验哈希链与检测漂移 |
| CLI 命令 | `dsh-install-ledger diff / export` | 对比两份 JSONL 账本或导出 CSV/JSON |
| 代理工具 | `install_ledger` | 在 DSH 内部执行 `snapshot` / `list` / `verify` / `check` |

完整子命令参数与 JSONL 记录结构见 [docs/configuration.md](docs/configuration.md)。

## 配置

默认账本路径为 `$DSH_HOME/install-ledger/<profile>.jsonl`，并在 `package.json` 中声明 `listedByDefault: false`。完整字段说明见 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **只读扫描 `node_modules`**：不下载、不安装、不修改任何插件包，仅记录当前已安装产物。
- **不涵盖审批决策**：仅记录产物状态；如需记录人工审批结论，需配合审批账本使用。
- **保留缺失项**：`dsh.profile.bundles` 中声明但缺失的 bundle 不会跳过，而是显式记为 `missing: true`。

## 兼容性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`
- **Node.js**：`>=24.9.0 <25 || >=26.13.1`
- **运行时依赖**：零依赖

## 扩展与进阶

- **启动与 CI 漂移门禁**：在启动 DSH 前或 CI 流程中执行 `dsh-install-ledger check --profile web`，发现未授权变更立即报错退出。
- **迁移至 `dsh-policy-ledger`**：新环境请直接使用 [`dsh-policy-ledger`](https://github.com/PerryLink/dsh-policy-ledger) 作为统一继任方案。

## FAQ

**快照文件默认保存在哪里？**
默认路径为 `$DSH_HOME/install-ledger/<profile>.jsonl`。

**某个插件声明在配置里但实际没装进 `node_modules`，会被忽略吗？**
不会，快照中会以 `"missing": true` 明确记录，方便审计排查。

**新搭建的 DSH 环境还应该使用本包吗？**
不需要。本包已于 `2026-12-06` 弃用，请改用 [`dsh-policy-ledger`](https://github.com/PerryLink/dsh-policy-ledger)。

## 生态与互操作

`dsh-install-ledger` 属于 PerryLink DeepSeek Harness 插件家族，其能力已收拢至 `dsh-policy-ledger`。完整的 PerryLink 插件目录见 [docs/family.md](docs/family.md)。

## 开发与许可证

```bash
pnpm test
```

本项目基于 [Apache-2.0](LICENSE) 许可证开源。

<!-- automd:footer -->
