# dsh-install-ledger 实拍分镜与采集计划（含旧图复核说明）

本包已于 `2026-12-06` 标记为 `DEPRECATED`（`listedByDefault: false`，建议新用户迁至 `dsh-policy-ledger`）。仓库内已保留 1 张历史实拍图 `docs/assets/dsh-install-ledger-plugins-card-2026-12-13.png`（未删除，待按需复核）。**在新的 3 张 `1440×900` 实拍 PNG 落盘前，11 语 README 不嵌入占位 `<img>` 块。**

## 采集目标目录

- 本机暂存目录：`C:\dshcap\dsh-install-ledger\`
- 仓库落盘目录：`docs/assets/`

## 3 图分镜规划（如需补充兼容期展示）

| 序号 | 文件名建议 | 画面内容 | 脱敏与验收要点 |
| :---: | :--- | :--- | :--- |
| 1 | `01-plugin-installed.png` | DSH Desktop 中 `dsh-install-ledger`（`perrylink-install-ledger`）已启用状态与旧图 `dsh-install-ledger-plugins-card-2026-12-13.png` 复核 | 确认版本号 `0.1.13`、弃用/兼容说明清晰，隐藏本机路径用户名 |
| 2 | `02-snapshot-verify.png` | 调用 `install_ledger` 执行 `snapshot` 与 `verify`，展示 SHA-256 哈希链校验通过结果 | 使用测试 profile，无真实私有路径或令牌 |
| 3 | `03-drift-check-export.png` | 执行 `check` 漂移检测与 CSV/JSON 导出结果预览 | 清晰呈现 `manifestHash` / `entryHash` 与退出码语义 |
