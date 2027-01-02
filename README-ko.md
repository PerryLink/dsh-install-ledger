<div align="center">

# dsh-install-ledger

**DeepSeek Harness 프로필용 해시 체인 설치·업그레이드 출처 원장: 번들 스냅샷 기록, 드리프트 탐지, SHA-256 무결성 검증 및 CSV/JSON 내보내기.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | **한국어** | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.13` · DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [마켓 상세](docs/MARKET-en.md)

</div>

> **지원 중단(`DEPRECATED 2026-12-06`)**: 하위 호환성 유지 전용으로만 보존되며 기본 목록에서 숨겨집니다(`listedByDefault: false`). 신규 사용자는 통합 후속 패키지 **`dsh-policy-ledger`** 를 사용하세요.

`dsh-install-ledger`(Cordis 행 ID `perrylink-install-ledger`)는 프로필의 설치 번들명, 버전, `manifestHash`, `entryHash`, 누락 여부를 SHA-256 해시 체인 JSONL로 기록해 위변조 검증, 드리프트 탐지 및 CSV/JSON 내보내기를 제공합니다.

## 빠른 시작

1. CLI로 스냅샷 기록·검증·드리프트 점검을 실행합니다:

```bash
dsh-install-ledger snapshot --profile web
dsh-install-ledger verify --profile web
dsh-install-ledger check --profile web
```

2. `install_ledger` 도구를 DSH에 등록하는 경우(호환 유지 전용, 신규 환경은 `dsh-policy-ledger` 권장):

```bash
dsh plugin --profile <name> add dsh-install-ledger
```

3. 첫 실행 예시:

> `web` 프로필에 대해 `install_ledger`를 실행해 번들 스냅샷을 저장하고 해시 체인을 검증해 주세요.

## 핵심 기능

- **위변조 탐지 해시 체인**: 각 JSONL 레코드를 `hash = sha256(prev + canonical(base))`로 연결하며 `verify`가 변조·순서 변경을 탐지합니다.
- **아티팩트 단위 출처 기록**: 번들명, 버전, `manifestHash`, `entryHash`, `missing: true`를 보존합니다.
- **드리프트 탐지(`check`)**: 실시간 프로필과 최신 스냅샷을 비교해 불일치 시 종료 코드 `1`을 반환합니다.
- **비교 및 내보내기**: 두 JSONL 비교(`diff`), CSV/JSON 내보내기(`export`), DSH 내부 `install_ledger` 도구를 지원합니다.

## 명령, 도구 및 UI

| 진입점 | 이름 | 용도 |
| --- | --- | --- |
| CLI | `dsh-install-ledger snapshot / list / verify / check` | 스냅샷 기록, 이력 조회, 체인 검증, 드리프트 탐지 |
| CLI | `dsh-install-ledger diff / export` | JSONL 비교 및 CSV/JSON 내보내기 |
| 에이전트 도구 | `install_ledger` | DSH 내부에서 `snapshot`, `list`, `verify`, `check` 실행 |

전체 옵션과 스키마는 [docs/configuration.md](docs/configuration.md)를 참고하세요.

## 설정

원장은 기본 `$DSH_HOME/install-ledger/<profile>.jsonl`에 저장되며 `cordis.patch.yml`에서 기본 프로필을 지정합니다:

| 키 | 기본값 | 설명 |
| --- | --- | --- |
| `profile` | `web` | `install_ledger` 런타임 도구가 기본 대상으로 사용하는 DSH 프로필 이름 |

```yaml
- insert:
    - id: perrylink-install-ledger
      name: dsh-install-ledger
      config:
        profile: web
```

## 보안 경계 및 호환성

- **`node_modules` 읽기 전용**: 번들을 다운로드·설치·수정하지 않으며 현재 설치 상태만 스냅샷합니다.
- **아티팩트 출처 전용**: 승인 결정은 기록하지 않으며 누락 번들은 `missing: true`로 명시합니다.
- **호환성 및 마이그레이션**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1`, 런타임 의존성 0개. `2026-12-06` 지원 중단 — `dsh-policy-ledger` 사용 권장([docs/family.md](docs/family.md)).

## 개발 및 라이선스

```bash
pnpm install
pnpm run check
```

[Apache-2.0](LICENSE) 라이선스로 배포됩니다. 자세한 내용은 [docs/MARKET-en.md](docs/MARKET-en.md) 및 [docs/MARKET-zh.md](docs/MARKET-zh.md)를 참고하세요.
