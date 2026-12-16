# Research: VTN, EC225/H225 et bilans enrichis

## VTN
- **Decision**: `hoursVTN`, decimal hours, label « VTN », overlapping category (not in Jour+Nuit).
- **Rationale**: the source xlsx form sheets (`sheet1` col H, `sheet13` col I) log VTN as decimal hours next to Jour/Nuit/SIL/IFR. Same semantics as Sil.
- **Alternatives**: counter (rejected: values like 0.3, 1.0 are hours); separate échéance (not requested).

## EC225 naming
- **Decision**: `canonicalMachine()` alias map → « EC225/H225 »; applied in `state.js` on init, import, add, update. PU échéance keys renamed, newest date kept.
- **Rationale**: migrated data stores `EC225` (116 flights) while the form offers `EC225 / H225` → bilans split. Normalising on load fixes stored, imported and future data in one place.
- **Alternatives**: display-only mapping in each view (rejected: every caller must remember it — échéances, bilans, logbook search).

## Bilans
- **Decision**: one `sumBy(flights, keyFn)` returning count + every HOUR_FIELD + total; used for machine, role, year. Extended `computeTotals` iterates HOUR_FIELDS. Milestones computed from date-sorted cumulative total.
- **Rationale**: subagent data analysis — Day/Night/Sil/IFR rich on 4 types; 8 roles; 9 years; 5 milestones crossed. Approaches, ME, simu and events are all zero → hidden when zero.
- **Deferred**: top coéquipiers (names split across `pilotName`/`crewName`, ranks vary), n° de cellule (`'1573.0'` float strings), mission stats (137 free-text values), browsing previous months, stacked day/night bars.

## Form / UI
- **Decision**: prefill from `lastFlight()`, `num()` accepts `h:mm`/`hhmm`, live `fmtHours` echo, `saving` guard, `localIso()` for today and month keys, navigate to flight detail after add, 44 px tap targets.
- **Rationale**: UI audit — UTC `toISOString()` shifts 12DM bars by one month in UTC+1; `parseFloat('1:30')` = 1; async save has no guard.
