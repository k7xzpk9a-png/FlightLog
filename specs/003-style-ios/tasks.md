---
description: "Tasks for interface style iOS"
---

# Tasks: Interface style iOS

## Phase 1: Foundational

- [x] T001 Rewrite tokens (light + dark), base typography, tap/focus rules in `styles.css`
- [x] T002 [P] `color-scheme`, `theme-color` per scheme, status bar style in `index.html`

## Phase 2: User Story 1 — Apparence (P1) 🎯

- [x] T003 [US1] Large titles, section headers, inset grouped `.card` lists with hairlines and chevrons in `styles.css`
- [x] T004 [US1] Translucent tab bar + SF-style SVG icons in `styles.css`, `src/ui/nav.js`

## Phase 3: User Story 2 — Commandes (P1)

- [x] T005 [US2] Segmented control, buttons (filled/tinted/plain/destructive), chips, form fields in `styles.css`
- [x] T006 [US2] Nav bar (back left, centred title, action right) in `styles.css`; back labels in `src/views/add-flight.js`, `src/views/flight.js`

## Phase 4: User Story 3 — Chiffres (P2)

- [x] T007 [US3] Stat tiles, bar chart, tables, focus tile, recap in `styles.css`

## Phase 5: Polish

- [x] T008 Bump `CACHE_VERSION` to v11 in `sw.js`
- [x] T009 Browser check every screen at 375 px, light and dark; run both `check.mjs`
