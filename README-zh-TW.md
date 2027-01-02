<div align="center">

# dsh-install-ledger

**面向 DeepSeek Harness profile 的雜湊鏈安裝與升級溯源台帳：記錄外掛快照、偵測漂移、校驗 SHA-256 雜湊鏈並匯出 CSV/JSON。**

[简体中文](README.md) | [English](README-en.md) | **繁體中文** | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.13` · DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [市場詳情](docs/MARKET-zh.md)

</div>

> **已棄用（`DEPRECATED 2026-12-06`）**：本套件僅供存量相容保留，預設不顯示於外掛清單（`listedByDefault: false`）。新部署請直接採用統一繼任者 **`dsh-policy-ledger`**。

`dsh-install-ledger`（Cordis 行 ID `perrylink-install-ledger`）記錄 DSH profile 升級過程中的套件名稱、版本、`manifestHash`、`entryHash` 與缺失標記，透過 SHA-256 雜湊鏈寫入 JSONL 以支援防竄改校驗、漂移偵測與 CSV/JSON 匯出。

## 快速上手

1. 使用 CLI 採集、校驗與檢查快照：

```bash
dsh-install-ledger snapshot --profile web
dsh-install-ledger verify --profile web
dsh-install-ledger check --profile web
```

2. 若需掛載 `install_ledger` 執行期工具（僅限相容維護，新用戶建議改用 `dsh-policy-ledger`）：

```bash
dsh plugin --profile <name> add dsh-install-ledger
```

3. 安裝後第一句試試：

> 執行 `install_ledger`，為 `web` profile 採集外掛快照並校驗雜湊鏈完整性。

## 核心能力

- **防竄改雜湊鏈**：每筆 JSONL 以 `hash = sha256(prev + canonical(base))` 串接，`verify` 可檢出竄改或亂序。
- **產物級溯源**：記錄名稱、版本、`manifestHash`、`entryHash` 與 `missing: true` 標記。
- **漂移偵測（`check`）**：比對即時 profile 與最新快照，漂移時回傳退出碼 `1`。
- **差異比對與匯出**：支援 `diff` 比對、`export` 匯出 CSV/JSON 及 DSH 內 `install_ledger` 工具。

## 命令、工具與介面

| 入口 | 名稱 | 用途 |
| --- | --- | --- |
| CLI | `dsh-install-ledger snapshot / list / verify / check` | 採集快照、檢視歷史、校驗雜湊鏈與偵測漂移 |
| CLI | `dsh-install-ledger diff / export` | 比對兩份 JSONL 台帳或匯出 CSV/JSON |
| 執行期工具 | `install_ledger` | 在 DSH 內執行 `snapshot`、`list`、`verify` 或 `check` |

完整參數與結構定義見 [docs/configuration.md](docs/configuration.md)。

## 配置

台帳預設位於 `$DSH_HOME/install-ledger/<profile>.jsonl`，於 `cordis.patch.yml` 指定預設 profile：

| 鍵 | 預設值 | 說明 |
| --- | --- | --- |
| `profile` | `web` | `install_ledger` 執行期工具預設讀取與記錄的 DSH profile 名稱 |

```yaml
- insert:
    - id: perrylink-install-ledger
      name: dsh-install-ledger
      config:
        profile: web
```

## 安全邊界與相容性

- **對 `node_modules` 唯讀**：不下載、不安裝、不修改任何外掛，僅採集已安裝產物快照。
- **僅追蹤產物狀態**：不記錄人工審批結論；缺失外掛明示為 `missing: true`。
- **相容版本與遷移**：支援 DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`、Node.js `^24.22.3 || >=26.13.1`、零執行期依賴。已於 `2026-12-06` 棄用，請遷移至 `dsh-policy-ledger`（見 [docs/family.md](docs/family.md)）。

## 開發與授權條款

```bash
pnpm install
pnpm run check
```

依 [Apache-2.0](LICENSE) 授權條款發布。市場詳情見 [docs/MARKET-zh.md](docs/MARKET-zh.md) 與 [docs/MARKET-en.md](docs/MARKET-en.md)。
