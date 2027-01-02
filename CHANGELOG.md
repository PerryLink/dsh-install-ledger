# Changelog

## [Unreleased]

## [0.1.14] - 2027-01-02

- Docs: standardize the 11-language READMEs, market docs, and documentation gate.
- Release: patch version bump.

## [0.1.13] - 2026-12-27

- Compatibility: support DeepSeek Harness `0.4.0-rc.1` and Node `>=24.9.0 <25 || >=26.13.1`.

## [0.1.12] - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## [0.1.11] - 2026-12-23

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.1.10] - 2026-12-21

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.1.9] - 2026-12-19

- **Trusted Publishing verification release**: 本版仅版本号/文档更新，无代码或依赖变更；用于验证 npm Trusted Publisher（OIDC）配置生效并生成 provenance。

## [0.1.8] - 2026-12-18

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.4 and refresh the README verification stamps; devDependencies/toolchain pins are aligned to 0.3.0-rc.4 (engines.dsh/peers only append >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.7] - 2026-12-13

### Changed

- Images: add a **real DSH Web UI screenshot** of the installed plugin — the Plugins → Installed detail page captured from an isolated `DSH_HOME` (`dsh plugin --profile web add`, then `dsh web`), showing the name, version and the `1 total · 1 running` component status. The README links `docs/assets/dsh-install-ledger-plugins-card-2026-12-13.png`; the generated `docs/preview.svg` stays as a schematic preview. `capture.json` and `screenshots.json` record the real capture (command, selectors, assertions, SHA-256). No code/API change.

## [0.1.6] - 2026-12-13

### Changed

- Docs structure: added the canonical PerryLink family table where missing, made relative image URLs absolute (raw.githubusercontent.com), and added a compatibility section where absent. No code/API change.

## [0.1.5] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-rc.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.4] - 2026-12-12

- Compatibility: keep the output schema inside the DeepSeek Harness 0.3.0-alpha.1 JSON-schema subset: `required` moved from the boolean `ok` property to the schema root (the Host rejects `required` on non-object schemas with JsonSchemaError at activation).


## [0.1.3] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-alpha.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-alpha.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.2] - 2026-12-05

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.4 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.1] - 2026-12-04

### Added

- `check` command and `install_ledger` action: compare the current profile
  against the last ledger record and exit 1 on drift.

## [0.1.0] - 2026-11-30

### Added

- Initial release: Install and upgrade provenance ledger for DSH profiles.
