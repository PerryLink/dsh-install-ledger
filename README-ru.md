<div align="center">

# dsh-install-ledger

**Журнал происхождения установок и обновлений профилей DeepSeek Harness с хэш-цепочкой: снимки бандлов, контроль дрейфа, проверка SHA-256 и экспорт CSV/JSON.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | **Русский**

`v0.1.13` · DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Описание маркета](docs/MARKET-en.md)

</div>

> **УСТАРЕЛ (`DEPRECATED 2026-12-06`)**: Пакет сохранён только для обратной совместимости и скрыт из списков по умолчанию (`listedByDefault: false`). Новым пользователям следует перейти на **`dsh-policy-ledger`**.

`dsh-install-ledger` (ID строки Cordis `perrylink-install-ledger`) фиксирует имя, версию, `manifestHash`, `entryHash` и метку `missing: true` в JSONL со связанной цепочкой SHA-256 для проверки целостности, обнаружения дрейфа и экспорта CSV/JSON.

## Быстрый старт

1. Создайте снимок, проверьте цепочку и дрейф через CLI:

```bash
dsh-install-ledger snapshot --profile web
dsh-install-ledger verify --profile web
dsh-install-ledger check --profile web
```

2. Установка в DSH для инструмента `install_ledger` (только для совместимости; в новых средах используйте `dsh-policy-ledger`):

```bash
dsh plugin --profile <name> add dsh-install-ledger
```

3. Первый запрос для проверки:

> Выполни `install_ledger`, чтобы сохранить снимок и проверить хэш-цепочку профиля `web`.

## Основные возможности

- **Хэш-цепочка с защитой от подмены**: Связывает записи JSONL через `hash = sha256(prev + canonical(base))`; `verify` выявляет искажения.
- **Происхождение артефактов**: Сохраняет имя, версию, `manifestHash`, `entryHash` и `missing: true`.
- **Обнаружение дрейфа (`check`)**: Сравнивает текущий профиль с последним снимком и завершается с кодом `1` при расхождении.
- **Сравнение и экспорт**: Сравнивает два JSONL (`diff`), экспортирует CSV/JSON (`export`) и регистрирует `install_ledger` в DSH.

## Команды, инструменты и интерфейс

| Интерфейс | Имя | Назначение |
| --- | --- | --- |
| CLI | `dsh-install-ledger snapshot / list / verify / check` | Снимки, история, проверка цепочки и обнаружение дрейфа |
| CLI | `dsh-install-ledger diff / export` | Сравнение двух JSONL и экспорт в CSV/JSON |
| Инструмент | `install_ledger` | Выполнение `snapshot`, `list`, `verify` или `check` внутри DSH |

Полный список опций и схему JSONL см. в [docs/configuration.md](docs/configuration.md).

## Конфигурация

По умолчанию журнал хранится в `$DSH_HOME/install-ledger/<profile>.jsonl`; профиль по умолчанию задаётся в `cordis.patch.yml`:

| Ключ | По умолчанию | Описание |
| --- | --- | --- |
| `profile` | `web` | Профиль DSH по умолчанию для инструмента `install_ledger` |

```yaml
- insert:
    - id: perrylink-install-ledger
      name: dsh-install-ledger
      config:
        profile: web
```

## Границы безопасности и совместимость

- **Только чтение `node_modules`**: Никогда не скачивает, не устанавливает и не изменяет бандлы.
- **Только происхождение артефактов**: Не хранит решения об одобрении; отсутствующие бандлы помечаются `missing: true`.
- **Совместимость и миграция**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1`, без runtime-зависимостей. Устарел `2026-12-06`; переходите на `dsh-policy-ledger` ([docs/family.md](docs/family.md)).

## Разработка и лицензия

```bash
pnpm install
pnpm run check
```

Распространяется по лицензии [Apache-2.0](LICENSE). Подробности см. в [docs/MARKET-en.md](docs/MARKET-en.md) и [docs/MARKET-zh.md](docs/MARKET-zh.md).
