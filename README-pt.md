<div align="center">

# dsh-install-ledger

**Razão de procedência de instalação e atualização com cadeia de hash para perfis DeepSeek Harness: snapshots de bundles, detecção de desvio, verificação SHA-256 e exportação CSV/JSON.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | **Português** | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.14` · DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Detalhes de mercado](docs/MARKET-en.md)

</div>

> **DESCONTINUADO (`DEPRECATED 2026-12-06`)**: Este pacote é mantido apenas para compatibilidade e fica oculto das listas padrão (`listedByDefault: false`). Novos usuários devem adotar **`dsh-policy-ledger`**.

`dsh-install-ledger` (ID de linha Cordis `perrylink-install-ledger`) registra nome, versão, `manifestHash`, `entryHash` e `missing: true` em JSONL encadeado via SHA-256 para verificar integridade, detectar desvios e exportar CSV/JSON.

## Início rápido

1. Registre, verifique e cheque desvios pela CLI:

```bash
dsh-install-ledger snapshot --profile web
dsh-install-ledger verify --profile web
dsh-install-ledger check --profile web
```

2. Para instalar como bundle DSH com a ferramenta `install_ledger` (apenas manutenção de compatibilidade; use `dsh-policy-ledger` em novos ambientes):

```bash
dsh plugin --profile <name> add dsh-install-ledger
```

3. Experimente este primeiro comando:

> Execute `install_ledger` para gerar um snapshot e verificar a cadeia hash do perfil `web`.

## Recursos principais

- **Cadeia hash à prova de adulteração**: Encadeia cada linha JSONL via `hash = sha256(prev + canonical(base))`; `verify` detecta alterações.
- **Procedência por artefato**: Registra nome, versão, `manifestHash`, `entryHash` e `missing: true`.
- **Detecção de desvio (`check`)**: Compara o perfil atual ao último snapshot e sai com código `1` se houver divergência.
- **Comparação e exportação**: Compara dois JSONL (`diff`), exporta CSV/JSON (`export`) e registra `install_ledger` no DSH.

## Comandos, ferramentas e interface

| Superfície | Nome | Finalidade |
| --- | --- | --- |
| CLI | `dsh-install-ledger snapshot / list / verify / check` | Snapshots, histórico, verificação da cadeia e detecção de desvio |
| CLI | `dsh-install-ledger diff / export` | Compara dois JSONL ou exporta registros em CSV/JSON |
| Ferramenta | `install_ledger` | Executa `snapshot`, `list`, `verify` ou `check` dentro do DSH |

Veja [docs/configuration.md](docs/configuration.md) para todas as flags e o esquema JSONL.

## Configuração

Os registros ficam em `$DSH_HOME/install-ledger/<profile>.jsonl`; o perfil padrão pode ser definido em `cordis.patch.yml`:

| Chave | Padrão | Descrição |
| --- | --- | --- |
| `profile` | `web` | Perfil DSH padrão usado pela ferramenta `install_ledger` |

```yaml
- insert:
    - id: perrylink-install-ledger
      name: dsh-install-ledger
      config:
        profile: web
```

## Limites de segurança e compatibilidade

- **Somente leitura em `node_modules`**: Nunca baixa, instala ou modifica bundles.
- **Apenas procedência de artefatos**: Não registra aprovações humanas; bundles ausentes aparecem como `missing: true`.
- **Compatibilidade e migração**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1`, zero dependências de execução. Descontinuado em `2026-12-06`; migre para `dsh-policy-ledger` ([docs/family.md](docs/family.md)).

## Desenvolvimento e licença

```bash
pnpm install
pnpm run check
```

Licenciado sob [Apache-2.0](LICENSE). Veja [docs/MARKET-en.md](docs/MARKET-en.md) e [docs/MARKET-zh.md](docs/MARKET-zh.md).
