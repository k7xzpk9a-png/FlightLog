---
description: "Tasks for récap au clic et filtres des bilans"
---

# Tasks: Récap au clic et filtres des bilans

## Phase 1: Foundational

- [x] T001 Add `key` to every bar and a `field` parameter to `computeTrend` in `src/model.js`
- [x] T002 [P] Export `row` from `src/views/logbook.js`

## Phase 2: User Story 2 — Filtres (P1)

- [x] T003 [US2] Machine + Heures `<select>` filters, `filtered()` pipeline, focus tile in `src/views/recaps.js`

## Phase 3: User Story 1 — Récap au clic (P1) 🎯

- [x] T004 [US1] Bars as `<button data-key aria-pressed>`; year rows clickable in `src/views/recaps.js`
- [x] T005 [US1] `recapHTML(key)`: title, count, total, `sumBy` by machine, flight rows in `src/views/recaps.js`
- [x] T006 [P] [US1] `.bar` button reset, selected state, `.filters` row in `styles.css`

## Phase 4: Polish

- [x] T007 Bump `CACHE_VERSION` to v10 in `sw.js`
- [x] T008 Write and run `specs/002-bilan-drilldown-filtres/check.mjs`
- [x] T009 Browser check at 375 px: Carrière → 2025, Année → mars, NH90 + Sil

## Dependencies

T001 → T003, T004. T002 → T005. T003 and T004 touch the same file: sequential.
