<div align="center">

# dsh-install-ledger

**Journal de provenance d'installation et de mise à jour par chaîne de hachage pour profils DeepSeek Harness : instantanés, détection de dérive, vérification SHA-256 et export CSV/JSON.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | **Français** | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.13` · DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Détails marché](docs/MARKET-en.md)

</div>

> **OBSOLÈTE (`DEPRECATED 2026-12-06`)** : Ce paquet est conservé uniquement pour compatibilité et reste masqué par défaut (`listedByDefault: false`). Les nouveaux utilisateurs doivent adopter **`dsh-policy-ledger`**.

`dsh-install-ledger` (ID de ligne Cordis `perrylink-install-ledger`) enregistre nom, version, `manifestHash`, `entryHash` et `missing: true` dans un journal JSONL chaîné par SHA-256 pour vérifier l'intégrité, détecter les dérives et exporter en CSV/JSON.

## Démarrage rapide

1. Enregistrez, vérifiez et contrôlez la dérive depuis la CLI :

```bash
dsh-install-ledger snapshot --profile web
dsh-install-ledger verify --profile web
dsh-install-ledger check --profile web
```

2. Pour l'installer comme plugin DSH exposant `install_ledger` (maintenance de compatibilité uniquement ; privilégiez `dsh-policy-ledger`) :

```bash
dsh plugin --profile <name> add dsh-install-ledger
```

3. Premier essai recommandé :

> Exécute `install_ledger` pour créer un instantané et vérifier la chaîne de hachage du profil `web`.

## Capacités principales

- **Chaîne de hachage inviolable** : Relie chaque ligne JSONL par `hash = sha256(prev + canonical(base))` ; `verify` détecte toute altération.
- **Provenance par artefact** : Capture nom, version, `manifestHash`, `entryHash` et `missing: true`.
- **Détection de dérive (`check`)** : Compare le profil courant au dernier instantané et renvoie le code `1` en cas d'écart.
- **Diff et export** : Compare deux JSONL (`diff`), exporte en CSV/JSON (`export`) et enregistre `install_ledger` dans DSH.

## Commandes, outils et interface

| Surface | Nom | Usage |
| --- | --- | --- |
| CLI | `dsh-install-ledger snapshot / list / verify / check` | Instantanés, historique, vérification de chaîne et détection de dérive |
| CLI | `dsh-install-ledger diff / export` | Compare deux JSONL ou exporte en CSV/JSON |
| Outil agent | `install_ledger` | Lance `snapshot`, `list`, `verify` ou `check` dans DSH |

Voir [docs/configuration.md](docs/configuration.md) pour toutes les options et le schéma JSONL.

## Configuration

Les journaux sont stockés par défaut dans `$DSH_HOME/install-ledger/<profile>.jsonl` ; le profil par défaut se règle dans `cordis.patch.yml` :

| Clé | Défaut | Description |
| --- | --- | --- |
| `profile` | `web` | Profil DSH par défaut utilisé par l'outil `install_ledger` |

```yaml
- insert:
    - id: perrylink-install-ledger
      name: dsh-install-ledger
      config:
        profile: web
```

## Limites de sécurité et compatibilité

- **Lecture seule sur `node_modules`** : Ne télécharge, n'installe ni ne modifie jamais de bundles.
- **Provenance d'artefacts uniquement** : N'enregistre pas les décisions d'approbation ; les bundles absents restent notés `missing: true`.
- **Compatibilité et migration** : DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1`, zéro dépendance d'exécution. Obsolète depuis le `2026-12-06` ; migrez vers `dsh-policy-ledger` ([docs/family.md](docs/family.md)).

## Développement et licence

```bash
pnpm install
pnpm run check
```

Publié sous licence [Apache-2.0](LICENSE). Voir [docs/MARKET-en.md](docs/MARKET-en.md) et [docs/MARKET-zh.md](docs/MARKET-zh.md).
