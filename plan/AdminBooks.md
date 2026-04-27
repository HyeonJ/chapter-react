# plan/AdminBooks.md

## Component Tree
- AdminBooks (section#admin-books)
  - Page header (h2 "도서" + p "총 1,247권")
  - Action bar (div role="search" + div.filter + Button)
    - Input variant="search" leadingIcon="search"
    - Pill filter group (전체/판매중/예약발행/품절/숨김)
    - Button variant="primary" size="sm" (+ 새 도서)
  - Table<BookRow> (BookCover / 제목 / 저자 / 상태 / 가격 / DRM)
  - Pagination row

## Assets
- None (token+component-only)

## Tokens
- --ink, --ink-soft, --muted, --font-body, --font-mono
- --terra, --terra-bg, --butter, --bg-sunken, --bg-soft, --line
- --text-h2, --text-body, --text-caption, --text-data

## Brand Guardrails
- Admin Joyful Lite (Stamp 금지) ✓
- terra 활용 범위 축소 ✓ (CTA + active filter만)
- 필수 컴포넌트 import 사용 ✓
- AdminLayout 안 — 페이지는 main content만 ✓
- BookCover publisher color mapping 활용 ✓
- purple/magenta/cold tech-blue/neon lime 토큰 외 색 금지 ✓
- drop shadow 진하게 금지 ✓
- table 수직 grid line 금지, zebra 금지 ✓
- section + h2 ✓
