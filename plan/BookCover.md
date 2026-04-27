# plan/BookCover.md

## 컴포넌트 트리
```
BookCover (div[role="img"])
  ├── spine decoration (absolute, left edge dark + light strip)
  ├── showLines: 2 horizontal white stripes (absolute, top 5%/15%)
  └── content (flex-col justify-between, padding)
        ├── xs: abbreviation (1-2글자, 숨김 or 작게)
        ├── sm: abbreviation 3자 이내
        └── md/lg: full title (Bricolage 800)
```

## 사이즈 매핑
| size | w × h | radius | title 표시 |
|------|--------|--------|------------|
| xs   | 32×42  | 4px    | abbreviation 1-2자 or 비표시 |
| sm   | 48×64  | 4px    | abbreviation 3자 이내 |
| md   | 80×106 | 6px    | full title (13-14px Bricolage) |
| lg   | 240×320| 8px    | full title (24-28px Bricolage) |

## 컬러 매핑 (모두 토큰 또는 OKLCH)
- terra    → var(--terra)             // 해커스
- deepRed  → oklch(0.42 0.16 25)      // YBM (burgundy, OKLCH literal 허용)
- sage     → oklch(0.58 0.06 130)     // 시나공/길벗 (warm muted sage)
- ink      → var(--ink)               // ETS
- olive    → oklch(0.55 0.08 95)      // 길벗이지톡
- slate    → oklch(0.45 0.02 250)     // 시원스쿨/파고다

## 사용 토큰
- --terra, --ink, --bg (text fg)
- --font-display (Bricolage Grotesque 800)
- OKLCH literals for deepRed/sage/olive/slate (G4 허용)

## brand_guardrails 자체 점검
- [ ] stock-photo 금지 → 솔리드 색만 사용
- [ ] 그라디언트 금지 → background는 solid color만
- [ ] drop shadow 금지 → no box-shadow
- [ ] publisher mapping 주석 → 코드에 명시
- [ ] title overlay는 md/lg에서만 Bricolage 800
- [ ] showLines: 흰색 가로 줄 2개 (top 5%/15%)
- [ ] border-radius: xs/sm 4px, md 6px, lg 8px
- [ ] 6종 color만 허용
- [ ] purple/magenta/cold-blue/neon-lime 금지
