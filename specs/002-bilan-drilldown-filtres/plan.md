# Implementation Plan: Récap au clic et filtres des bilans

**Branch**: `002-bilan-drilldown-filtres` | **Date**: 2026-12-16 | **Spec**: [spec.md](./spec.md)

## Summary

Give every trend bar a date-prefix `key` (`YYYY-MM-DD`, `YYYY-MM`, `YYYY`) and a value for a chosen hour `field`. Bars and year rows become buttons; tapping one sets a view-local `sel` key and renders a recap (title, totals, `sumBy` by machine, flight rows reused from the logbook). Two `<select>` filters (machine, hour field) narrow the flight list before every section.

## Technical Context

**Language/Version**: JavaScript ES modules, HTML, CSS

**Primary Dependencies**: none

**Storage**: none new (view state in module variables, per session)

**Testing**: `node specs/002-bilan-drilldown-filtres/check.mjs`; browser at 375 px

**Target Platform**: mobile PWA

**Constraints**: offline, no dependency, `CACHE_VERSION` bump

## Constitution Check

| Principle | Status |
|---|---|
| I. Offline-first | Pass |
| II. No build, no deps | Pass: native `<select>`, `<button>`; cache v10 |
| III. Data never lost | Pass: read-only feature |
| IV. Simplicity | Pass: reuses `sumBy`, `tableHTML`, logbook `row`; `computeTrend` gains `key` + `field` param instead of a new function |
| V. Verifiable | Pass: check covers trend keys and field values |

## Project Structure

```text
src/model.js          # computeTrend(flights, period, today, field) → bars with key; field-aware value
src/views/logbook.js  # export row()
src/views/recaps.js   # filters, clickable bars / year rows, recap section
styles.css            # button reset for .bar, selected state, filter row
sw.js                 # CACHE_VERSION v10
```

**Structure Decision**: existing files only.

## Design notes (research + data model)

- **Interval key** = ISO date prefix, so "flights in interval" is `f.date.startsWith(key)`; works for day, month, year with one rule.
- **Field filter**: `field = 'total'` → Jour+Nuit (current behaviour, day/night split labels kept); otherwise bar = `Σ f[field]` and flights with `f[field] = 0` are dropped, so counts mean "vols avec Sil".
- **Filter options** derived from visible flights: machines from `sumBy(…machineType)`, fields from `HOUR_FIELDS` with a non-zero total.
- **Rejected**: separate drill-down route (`#/recap?key=`) — more code, loses filter context; can be added if sharing a link to a recap matters.

## Complexity Tracking

None.
