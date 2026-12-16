# Data Model

## Flight (additive change)
| Field | Type | Default | Note |
|---|---|---|---|
| `hoursVTN` | number (h) | 0 (missing = 0) | overlapping, excluded from `flightTotalHours` |
| `machineType` | string | '' | stored canonical: `EC225`, `EC 225`, `H225`, `EC225 / H225` → `EC225/H225` |

## Échéances
`test-pu::EC225` (and aliases) → `test-pu::EC225/H225`; on collision keep the later ISO date.

## Derived (not stored)
- `sumBy(flights, keyFn)` → `[{ key, count, total, hoursDay, hoursNight, hoursSil, hoursIFR, hoursVTN, hoursMEDay, hoursMENight }]` sorted by total desc.
- `computeMilestones(flights, steps)` → `{ reached: [{ hours, date }], next: { hours, remaining } | null }`.

No schema version bump: old documents remain valid.
