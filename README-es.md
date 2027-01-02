<div align="center">

# dsh-install-ledger

**Registro de procedencia de instalación y actualización con cadena hash para perfiles de DeepSeek Harness: instantáneas de bundles, detección de deriva, verificación SHA-256 y exportación CSV/JSON.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | **Español** | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.13` · DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Detalles del mercado](docs/MARKET-en.md)

</div>

> **OBSOLETO (`DEPRECATED 2026-12-06`)**: Este paquete se mantiene solo por compatibilidad y permanece oculto de las listas predeterminadas (`listedByDefault: false`). Los nuevos usuarios deben adoptar **`dsh-policy-ledger`**.

`dsh-install-ledger` (ID de fila Cordis `perrylink-install-ledger`) registra nombre, versión, `manifestHash`, `entryHash` y marcas `missing: true` de cada bundle en JSONL encadenado por SHA-256 para verificar integridad, detectar deriva y exportar CSV/JSON.

## Inicio rápido

1. Registra, verifica y comprueba deriva desde la CLI:

```bash
dsh-install-ledger snapshot --profile web
dsh-install-ledger verify --profile web
dsh-install-ledger check --profile web
```

2. Para instalarlo como complemento DSH con la herramienta `install_ledger` (solo mantenimiento de compatibilidad; usa `dsh-policy-ledger` en entornos nuevos):

```bash
dsh plugin --profile <name> add dsh-install-ledger
```

3. Prueba esta primera instrucción:

> Ejecuta `install_ledger` para guardar una instantánea y verificar la cadena hash del perfil `web`.

## Capacidades principales

- **Cadena hash a prueba de manipulaciones**: Encadena cada registro JSONL con `hash = sha256(prev + canonical(base))`; `verify` detecta alteraciones.
- **Procedencia por artefacto**: Captura nombre, versión, `manifestHash`, `entryHash` y `missing: true`.
- **Detección de deriva (`check`)**: Compara el perfil activo con la última instantánea y sale con código `1` si hay cambios inesperados.
- **Diferencias y exportación**: Compara dos JSONL (`diff`), exporta CSV/JSON (`export`) y registra `install_ledger` en DSH.

## Comandos, herramientas e interfaz

| Superficie | Nombre | Propósito |
| --- | --- | --- |
| CLI | `dsh-install-ledger snapshot / list / verify / check` | Instantáneas, historial, verificación de cadena y detección de deriva |
| CLI | `dsh-install-ledger diff / export` | Compara dos JSONL o exporta registros a CSV/JSON |
| Herramienta | `install_ledger` | Ejecuta `snapshot`, `list`, `verify` o `check` dentro de DSH |

Consulta [docs/configuration.md](docs/configuration.md) para ver todas las opciones y el esquema JSONL.

## Configuración

Los registros se guardan por defecto en `$DSH_HOME/install-ledger/<profile>.jsonl`; el perfil predeterminado se configura en `cordis.patch.yml`:

| Clave | Predeterminado | Descripción |
| --- | --- | --- |
| `profile` | `web` | Perfil DSH predeterminado usado por la herramienta `install_ledger` |

```yaml
- insert:
    - id: perrylink-install-ledger
      name: dsh-install-ledger
      config:
        profile: web
```

## Límites de seguridad y compatibilidad

- **Solo lectura sobre `node_modules`**: Nunca descarga, instala ni modifica bundles.
- **Solo procedencia de artefactos**: No registra decisiones de aprobación; los bundles ausentes figuran como `missing: true`.
- **Compatibilidad y migración**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1`, cero dependencias en ejecución. Obsoleto desde `2026-12-06`; migra a `dsh-policy-ledger` ([docs/family.md](docs/family.md)).

## Desarrollo y licencia

```bash
pnpm install
pnpm run check
```

Publicado bajo la licencia [Apache-2.0](LICENSE). Consulta [docs/MARKET-en.md](docs/MARKET-en.md) y [docs/MARKET-zh.md](docs/MARKET-zh.md).
