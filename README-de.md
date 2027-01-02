<div align="center">

# dsh-install-ledger

**Hash-verkettetes Installations- und Upgrade-Herkunftsregister für DeepSeek-Harness-Profile: Bundle-Snapshots, Drift-Erkennung, SHA-256-Kettenprüfung und CSV/JSON-Export.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | **Deutsch** | [Русский](README-ru.md)

`v0.1.13` · DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Marktdetails](docs/MARKET-en.md)

</div>

> **VERALTET (`DEPRECATED 2026-12-06`)**: Dieses Paket wird nur aus Kompatibilitätsgründen beibehalten und standardmäßig ausgeblendet (`listedByDefault: false`). Neue Installationen sollten **`dsh-policy-ledger`** nutzen.

`dsh-install-ledger` (Cordis-Zeilen-ID `perrylink-install-ledger`) protokolliert Bundle-Name, Version, `manifestHash`, `entryHash` und `missing: true` in SHA-256-verkettetem JSONL für Manipulationsprüfung, Drift-Erkennung und CSV/JSON-Export.

## Schnellstart

1. Snapshots per CLI erstellen, verifizieren und auf Drift prüfen:

```bash
dsh-install-ledger snapshot --profile web
dsh-install-ledger verify --profile web
dsh-install-ledger check --profile web
```

2. Als DSH-Bundle mit dem Tool `install_ledger` installieren (nur Kompatibilitätspflege; für neue Setups `dsh-policy-ledger` verwenden):

```bash
dsh plugin --profile <name> add dsh-install-ledger
```

3. Erster Beispiel-Prompt:

> Führe `install_ledger` aus, um einen Snapshot für das Profil `web` zu erstellen und die Hash-Kette zu prüfen.

## Kernfunktionen

- **Manipulationssichere Hash-Kette**: Verkettet JSONL-Einträge per `hash = sha256(prev + canonical(base))`; `verify` erkennt Änderungen.
- **Artefakt-Herkunft**: Erfasst Name, Version, `manifestHash`, `entryHash` und `missing: true`.
- **Drift-Erkennung (`check`)**: Vergleicht das Live-Profil mit dem letzten Snapshot und beendet bei Drift mit Exit-Code `1`.
- **Diff & Export**: Vergleicht zwei JSONL-Dateien (`diff`), exportiert CSV/JSON (`export`) und registriert `install_ledger` in DSH.

## Befehle, Tools & Oberfläche

| Oberfläche | Name | Zweck |
| --- | --- | --- |
| CLI | `dsh-install-ledger snapshot / list / verify / check` | Snapshots, Verlauf, Kettenprüfung und Drift-Erkennung |
| CLI | `dsh-install-ledger diff / export` | Vergleicht zwei JSONL-Dateien oder exportiert CSV/JSON |
| Agent-Tool | `install_ledger` | Führt `snapshot`, `list`, `verify` oder `check` in DSH aus |

Alle CLI-Optionen und das JSONL-Schema stehen in [docs/configuration.md](docs/configuration.md).

## Konfiguration

Register werden standardmäßig unter `$DSH_HOME/install-ledger/<profile>.jsonl` abgelegt; das Standardprofil lässt sich in `cordis.patch.yml` setzen:

| Schlüssel | Standard | Beschreibung |
| --- | --- | --- |
| `profile` | `web` | Standard-DSH-Profil für das Laufzeittool `install_ledger` |

```yaml
- insert:
    - id: perrylink-install-ledger
      name: dsh-install-ledger
      config:
        profile: web
```

## Sicherheitsgrenzen & Kompatibilität

- **Nur lesend für `node_modules`**: Lädt, installiert oder ändert keine Bundles.
- **Nur Artefakt-Herkunft**: Protokolliert keine Freigabeentscheidungen; fehlende Bundles werden als `missing: true` geführt.
- **Kompatibilität & Migration**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1`, keine Laufzeitabhängigkeiten. Seit `2026-12-06` veraltet; Wechsel auf `dsh-policy-ledger` empfohlen ([docs/family.md](docs/family.md)).

## Entwicklung & Lizenz

```bash
pnpm install
pnpm run check
```

Veröffentlicht unter [Apache-2.0](LICENSE). Marktdetails siehe [docs/MARKET-en.md](docs/MARKET-en.md) und [docs/MARKET-zh.md](docs/MARKET-zh.md).
