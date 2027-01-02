<div align="center">

# dsh-install-ledger

**DeepSeek Harness プロファイル向けハッシュチェーン型インストール・更新証跡台帳：スナップショット記録、ドリフト検知、SHA-256 整合性検証、CSV/JSON 出力。**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | **日本語** | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.13` · DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [マーケット詳細](docs/MARKET-en.md)

</div>

> **非推奨（`DEPRECATED 2026-12-06`）**：本パッケージは互換性維持のみのため残されており、既定一覧では非表示です（`listedByDefault: false`）。新規利用者は統合後継の **`dsh-policy-ledger`** へ移行してください。

`dsh-install-ledger`（Cordis 行 ID `perrylink-install-ledger`）はプロファイル内の導入済みバンドル名・バージョン・`manifestHash`・`entryHash`・欠損フラグを SHA-256 ハッシュチェーン付き JSONL に記録し、改ざん検証・ドリフト検知・CSV/JSON 出力を提供します。

## クイックスタート

1. CLI でスナップショット記録・検証・ドリフト確認を実行します：

```bash
dsh-install-ledger snapshot --profile web
dsh-install-ledger verify --profile web
dsh-install-ledger check --profile web
```

2. `install_ledger` ツールとして DSH へ導入する場合（互換維持専用、新規は `dsh-policy-ledger` 推奨）：

```bash
dsh plugin --profile <name> add dsh-install-ledger
```

3. 最初のプロンプト例：

> `web` プロファイルに対して `install_ledger` を実行し、バンドル証跡のスナップショット取得とハッシュチェーン検証を行ってください。

## 主な機能

- **改ざん検知ハッシュチェーン**：`hash = sha256(prev + canonical(base))` で連鎖記録し、`verify` で改ざんや順序変更を検知。
- **成果物レベルの証跡**：バンドル名・バージョン・`manifestHash`・`entryHash`・`missing: true` を記録。
- **ドリフト検知（`check`）**：現在のプロファイルと最新スナップショットを比較し、差分があれば終了コード `1` を返却。
- **差分比較と出力**：2 つの JSONL の `diff`、CSV/JSON への `export`、DSH 内 `install_ledger` ツールを提供。

## コマンド・ツール・UI

| 入口 | 名称 | 用途 |
| --- | --- | --- |
| CLI | `dsh-install-ledger snapshot / list / verify / check` | スナップショット記録、履歴表示、チェーン検証、ドリフト検知 |
| CLI | `dsh-install-ledger diff / export` | 2 つの JSONL 比較および CSV/JSON 出力 |
| ツール | `install_ledger` | DSH 内で `snapshot` / `list` / `verify` / `check` を実行 |

詳細は [docs/configuration.md](docs/configuration.md) を参照してください。

## 設定

台帳は既定で `$DSH_HOME/install-ledger/<profile>.jsonl` に保存されます。`cordis.patch.yml` で既定プロファイルを指定できます：

| キー | 既定値 | 説明 |
| --- | --- | --- |
| `profile` | `web` | `install_ledger` ランタイムツールが既定で対象とする DSH プロファイル名 |

```yaml
- insert:
    - id: perrylink-install-ledger
      name: dsh-install-ledger
      config:
        profile: web
```

## セキュリティ境界と互換性

- **`node_modules` に対して読取専用**：バンドルの取得・導入・改変は一切行いません。
- **成果物証跡専用**：人的承認履歴は保持せず、欠損バンドルは `missing: true` として明示記録します。
- **互換性と移行**：DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`、Node.js `^24.22.3 || >=26.13.1`、ランタイム依存ゼロ。`2026-12-06` に非推奨化済みのため `dsh-policy-ledger` へ移行してください（[docs/family.md](docs/family.md)）。

## 開発とライセンス

```bash
pnpm install
pnpm run check
```

[Apache-2.0](LICENSE) ライセンスで公開されています。詳細は [docs/MARKET-en.md](docs/MARKET-en.md) および [docs/MARKET-zh.md](docs/MARKET-zh.md) を参照してください。
