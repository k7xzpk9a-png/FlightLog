---
description: "Tasks for VTN, EC225/H225 et bilans enrichis"
---

# Tasks: VTN, EC225/H225 et bilans enrichis

**Input**: Design documents from `/specs/001-vtn-bilan-ui/`

**Tests**: one assert script `specs/001-vtn-bilan-ui/check.mjs` (constitution V).

## Phase 1: Foundational

- [x] T001 Add `localIso(date)` and use it for today/month keys in `src/model.js` (`newFlight`, `computeMonthly`, `computeTrend`, `filterByPeriod`, `addDays`, `computeEcheance`)
- [x] T002 Extend `num()` in `src/model.js` to parse `h:mm` / `hhmm`

## Phase 2: User Story 1 — VTN (P1) 🎯 MVP

- [x] T003 [US1] Add `{ key: 'hoursVTN', label: 'VTN' }` to `HOUR_FIELDS` in `src/model.js`
- [x] T004 [US1] Update « Autres heures » summary label in `src/views/add-flight.js`

## Phase 3: User Story 2 — EC225/H225 (P1)

- [x] T005 [US2] Add `canonicalMachine()` + rename option in `MACHINES` in `src/model.js`
- [x] T006 [US2] Normalise flights and PU keys in `initState`, `importJSON`, `addFlight`, `updateFlight` in `src/state.js`

## Phase 4: User Story 3 — Bilans (P2)

- [x] T007 [US3] Add `sumBy`, `computeMilestones`; make `computeTotals` iterate HOUR_FIELDS in `src/model.js`
- [x] T008 [US3] Extended stat grid, tables by machine / role / year, milestones in `src/views/recaps.js`
- [x] T009 [P] [US3] `.table` styles in `styles.css`

## Phase 5: User Story 4 — Saisie (P3)

- [x] T010 [US4] Prefill from last flight, h:min echo, save guard, local today, open detail after add in `src/views/add-flight.js`
- [x] T011 [P] [US4] 44 px tap targets for `.segmented button`, `.iconbtn`, clickable `.chip` in `styles.css`

## Phase 6: Polish

- [x] T012 Bump `CACHE_VERSION` in `sw.js`
- [x] T013 Write and run `specs/001-vtn-bilan-ui/check.mjs`
- [x] T014 Browser check per `quickstart.md`

## Dependencies

T001–T002 → all. T003 → T008. T005 → T006. T007 → T008. US1 and US2 independent.
