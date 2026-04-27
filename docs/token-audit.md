# docs/token-audit.md — 토큰 인벤토리 (spec 모드)

**소스**: `/c/Users/softpuzzle/workspace/chapter/handoff`
**모드**: spec (handoff 번들 임포트)
**생성일**: 2026-04-27

## 주입된 파일

- `src/styles/tokens.css` — CSS 커스텀 프로퍼티 (:root)
- `tailwind.config.js` — Tailwind 설정 (토큰 매핑 포함)
- `src/lib/tokens.js` — ESM 토큰 export (있으면)
- `docs/design-tokens.json` — DTCG 포맷 원본 (있으면)
- `docs/components-spec.md` — 컴포넌트 API 명세

## 사용

- **CSS**: `var(--<token-name>)` — `src/styles/tokens.css` 참조
- **Tailwind 클래스**: `tailwind.config.js` 의 theme 섹션 참조
- **JS**: `import { colors, typography } from '@/lib/tokens'`

## 섹션 워커 지침

섹션 워커는 `docs/components-spec.md` 를 읽고 해당 컴포넌트의 Purpose/Props/Variants/Tokens 를 참조해 구현한다. Figma REST 호출은 spec 모드에서 사용하지 않음.

## 재임포트 (handoff 업데이트 시)

```bash
bash scripts/bootstrap.sh --mode spec --from-handoff /c/Users/softpuzzle/workspace/chapter/handoff chapter-react
```

> ⚠ 덮어쓰기 주의: 기존 tokens.css / tailwind.config.js / components-spec.md 변경사항 손실 가능.
