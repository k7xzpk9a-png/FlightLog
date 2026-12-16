// Self-check for model.js logic added by 001-vtn-bilan-ui. Run: node specs/001-vtn-bilan-ui/check.mjs
import assert from 'node:assert/strict';
import { num, canonicalMachine, sumBy, computeMilestones, computeTotals, flightTotalHours, localIso, computeTrend } from '../../src/model.js';

// h:min parsing
assert.equal(num('1:30'), 1.5);
assert.equal(num('1h30'), 1.5);
assert.equal(num('2h'), 2);
assert.equal(num('1,5'), 1.5);
assert.equal(num('1:75'), 0);
assert.equal(num('abc'), 0);

// EC225 aliases
for (const a of ['EC225', 'EC 225', 'ec225', 'H225', 'EC225 / H225', 'EC225/H225']) assert.equal(canonicalMachine(a), 'EC225/H225');
assert.equal(canonicalMachine('NH90'), 'NH90');
for (const a of ['AS555', 'as 555', 'AS555 Fennec']) assert.equal(canonicalMachine(a), 'AS555 Fennec');
for (const a of ['AS532', 'AS532 Puma']) assert.equal(canonicalMachine(a), 'AS532 Puma');

// VTN overlaps, not in total
const f1 = { date: '2026-01-10', machineType: 'NH90', role: 'PIL', hoursDay: 1, hoursNight: 0.5, hoursVTN: 0.5 };
const f2 = { date: '2026-02-10', machineType: 'NH90', role: 'EP', hoursDay: 99.5 };
const f3 = { date: '2025-03-01', machineType: 'EC225/H225', role: 'PIL', hoursNight: 2 };
assert.equal(flightTotalHours(f1), 1.5);
const t = computeTotals([f1, f2, f3]);
assert.equal(t.hoursVTN, 0.5);
assert.equal(t.total, 103);
assert.equal(t.max, 99.5);

// sumBy: groups sum to total
const byM = sumBy([f1, f2, f3], (f) => f.machineType);
assert.deepEqual(byM.map((r) => r.key), ['NH90', 'EC225/H225']);
assert.equal(byM.reduce((s, r) => s + r.total, 0), t.total);
assert.equal(byM[0].hoursVTN, 0.5);

// milestones: 100 h crossed on f2 (2 + 1.5 + 99.5 = 103 in date order)
const ms = computeMilestones([f1, f2, f3], [100, 250]);
assert.deepEqual(ms.reached, [{ hours: 100, date: '2026-02-10' }]);
assert.equal(ms.next.hours, 250);
assert.equal(ms.next.remaining, 147);

// local dates: 12DM last bar is the current local month
assert.equal(localIso(new Date(2026, 11, 1)), '2026-12-01');
const trend = computeTrend([{ date: '2026-12-05', hoursDay: 1 }], '12dm', new Date(2026, 11, 16));
assert.equal(trend.at(-1).hours, 1);

console.log('ok');
