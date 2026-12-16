// Self-check for 002: trend bar keys + field-aware values. Run: node specs/002-bilan-drilldown-filtres/check.mjs
import assert from 'node:assert/strict';
import { computeTrend, sumBy } from '../../src/model.js';

const today = new Date(2026, 2, 16); // 16 mars 2026
const fl = [
	{ date: '2026-03-05', machineType: 'NH90', hoursDay: 1, hoursNight: 1, hoursSil: 0.5 },
	{ date: '2026-03-20', machineType: 'EC120', hoursDay: 2 },
	{ date: '2025-07-01', machineType: 'NH90', hoursNight: 1, hoursSil: 1 }
];

const mois = computeTrend(fl, 'mois', today);
assert.equal(mois[4].key, '2026-03-05');
assert.equal(mois[4].hours, 2);

const annee = computeTrend(fl, 'annee', today, 'hoursSil');
assert.equal(annee[2].key, '2026-03');
assert.equal(annee[2].hours, 0.5);

const dm = computeTrend(fl, '12dm', today);
assert.equal(dm.at(-1).key, '2026-03');
assert.equal(dm.find((b) => b.key === '2025-07').hours, 1);

const car = computeTrend(fl, 'carriere', today, 'hoursSil');
assert.deepEqual(car.map((b) => [b.key, b.hours]), [['2025', 1], ['2026', 0.5]]);

// Recap rule: flights of an interval = date startsWith key; by-machine sums = bar.
const key = '2026-03';
const sel = fl.filter((f) => f.date.startsWith(key));
assert.equal(sumBy(sel, (f) => f.machineType).reduce((s, r) => s + r.total, 0), annee.find((b) => b.key === key) && computeTrend(fl, 'annee', today)[2].hours);

console.log('ok');
