# Implementation Plan: VTN, EC225/H225 et bilans enrichis

**Branch**: `001-vtn-bilan-ui` | **Date**: 2026-12-16 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-vtn-bilan-ui/spec.md`

## Summary

Add an overlapping hour field `hoursVTN`, canonicalise EC225 machine names on load/import/save, replace the per-machine bars in Bilans with a generic `sumBy` breakdown (machine, role, year) plus extended totals and career milestones, and apply the audit's low-cost form fixes (prefill, h:min parsing with echo, save guard, local dates).

## Technical Context

**Language/Version**: JavaScript ES2020 modules, HTML, CSS

**Primary Dependencies**: none (no build step)

**Storage**: IndexedDB document `{version, flights, echeances, updatedAt}`; JSON export / GitHub backup

**Testing**: `node specs/001-vtn-bilan-ui/check.mjs` (assert-based, imports `src/model.js`); manual browser check at 375 px

**Target Platform**: mobile browsers (iOS Safari, Android Chrome), installed PWA

**Project Type**: offline-first single-page PWA

**Performance Goals**: Bilans render < 100 ms for 1 000 flights (single pass per breakdown)

**Constraints**: offline, no new dependency, `sw.js` cache bump

**Scale/Scope**: ~700 flights, 1 user

## Constitution Check

| Principle | Status |
|---|---|
| I. Offline-first | Pass: all computed client-side |
| II. No build, no deps | Pass: plain JS/CSS; `CACHE_VERSION` bumped |
| III. Data never lost | Pass: `hoursVTN` additive (missing = 0); EC225 rename is an idempotent normalisation, PU dates migrated not deleted |
| IV. Simplicity | Pass: one `sumBy` helper replaces `computeByMachine` logic; no new files except the check script |
| V. Verifiable | Pass: `check.mjs` covers `num`, `canonicalMachine`, `sumBy`, `computeMilestones`, local month keys |

Re-check after design: pass, no violations.

## Project Structure

### Documentation (this feature)

```text
specs/001-vtn-bilan-ui/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── check.mjs
├── checklists/requirements.md
└── tasks.md
```

### Source Code (repository root)

```text
src/model.js            # HOUR_FIELDS + VTN, canonicalMachine, num() h:min, localIso, sumBy, computeMilestones
src/state.js            # normalise flights + PU keys on init/import/add/update
src/views/add-flight.js # prefill, echo, save guard, local today, open detail after save
src/views/recaps.js     # extended stats, tables by machine/role/year, milestones
src/views/dashboard.js  # unchanged (computeTotals keeps its keys)
styles.css              # .table, tap targets
sw.js                   # CACHE_VERSION v9
```

**Structure Decision**: existing single-project layout; no new source files.

## Complexity Tracking

None.
