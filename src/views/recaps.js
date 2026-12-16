// Bilans — totals, trend, breakdowns by machine / role / year, milestones.
import { getVisibleFlights, getPilotOnly, setPilotOnly } from '../state.js';
import {
	HOUR_FIELDS,
	computeTotals,
	sumBy,
	computeMilestones,
	computeTrend,
	filterByPeriod,
	fmtHours,
	fmtDate
} from '../model.js';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const PERIODS = [
	{ key: 'mois', label: 'Mois' },
	{ key: 'annee', label: 'Année' },
	{ key: '12dm', label: '12DM' },
	{ key: 'carriere', label: 'Carrière' }
];

// View-local selection, preserved across re-renders.
let period = 'carriere';

function statsHTML(flights) {
	const t = computeTotals(flights);
	const cells = [
		['Heures totales', fmtHours(t.total)],
		['Jour', fmtHours(t.hoursDay)],
		['Nuit', fmtHours(t.hoursNight)]
	];
	// Overlapping categories (Sil, IFR, VTN, ME…): only when logged.
	for (const { key, label } of HOUR_FIELDS.slice(2)) if (t[key]) cells.push([label, fmtHours(t[key])]);
	cells.push(['Vols', t.vols]);
	if (t.simus) cells.push(['Simu', t.simus]);
	if (t.count) cells.push(['Moyenne / vol', fmtHours(t.total / t.count)], ['Plus long', fmtHours(t.max)]);
	return cells
		.map(
			([label, val]) =>
				`<div class="stat"><div class="stat__value">${val}</div><div class="stat__label">${label}</div></div>`
		)
		.join('');
}

// Heading for the trend chart, per selected period.
const TREND_LABEL = {
	mois: 'Activité (ce mois, par jour)',
	annee: 'Activité (cette année, par mois)',
	'12dm': 'Activité (12 derniers mois)',
	carriere: 'Activité (par année)'
};

// Tiny dependency-free bar chart, windowed to the selected period.
function trendHTML(flights) {
	const data = computeTrend(flights, period);
	if (!data.length) return `<div class="card"><div class="empty">Aucune donnée.</div></div>`;
	const max = Math.max(1, ...data.map((d) => d.hours));
	const bars = data
		.map((d) => {
			const h = Math.round((d.hours / max) * 100);
			return `<div class="bar" title="${esc(d.label)} : ${fmtHours(d.hours)}">
				<div class="bar__split">
					${d.hoursDay ? `<span class="bar__day">${fmtHours(d.hoursDay)}</span>` : ''}
					${d.hoursNight ? `<span class="bar__night">${fmtHours(d.hoursNight)}</span>` : ''}
				</div>
				<div class="bar__fill" style="height:${h}%"></div>
				<div class="bar__lbl">${esc(d.tick)}</div>
			</div>`;
		})
		.join('');
	return `<div class="bars">${bars}</div>`;
}

// Breakdown table: one row per group (from sumBy), columns Vols, Total, then
// every hour category that is non-zero somewhere. `cumul` adds a running total.
function tableHTML(rows, head, { cumul = false } = {}) {
	if (!rows.length) return `<div class="card"><div class="empty">Aucune donnée.</div></div>`;
	const cols = HOUR_FIELDS.filter(({ key }) => rows.some((r) => r[key]));
	let run = 0;
	const body = rows
		.map((r) => {
			run += r.total;
			return `<tr><th scope="row">${esc(r.key)}</th><td>${r.count}</td><td><strong>${fmtHours(r.total)}</strong></td>${cols
				.map(({ key }) => `<td>${r[key] ? fmtHours(r[key]) : '–'}</td>`)
				.join('')}${cumul ? `<td>${fmtHours(run)}</td>` : ''}</tr>`;
		})
		.join('');
	return `<div class="card table-wrap"><table class="table">
		<thead><tr><th scope="col">${head}</th><th scope="col">Vols</th><th scope="col">Total</th>${cols
			.map(({ label }) => `<th scope="col">${label}</th>`)
			.join('')}${cumul ? '<th scope="col">Cumul</th>' : ''}</tr></thead>
		<tbody>${body}</tbody></table></div>`;
}

function milestonesHTML(flights) {
	const { reached, next } = computeMilestones(flights);
	if (!reached.length && !next) return '';
	const items = reached.map((m) => `<span class="chip">${m.hours} h · ${fmtDate(m.date)}</span>`).join('');
	const nxt = next ? `<p class="view__subtitle">Prochain palier ${next.hours} h : reste ${fmtHours(next.remaining)}</p>` : '';
	return `<p class="section-label">Paliers</p><div class="chips">${items}</div>${nxt}`;
}

function bodyHTML() {
	const visible = getVisibleFlights();
	const flights = filterByPeriod(visible, period);
	return `
		<div class="stat-grid">${statsHTML(flights)}</div>
		<p class="section-label">${TREND_LABEL[period] || 'Activité'}</p>
		${trendHTML(visible)}
		<p class="section-label">Par machine</p>
		${tableHTML(sumBy(flights, (f) => f.machineType), 'Machine')}
		<p class="section-label">Par fonction</p>
		${tableHTML(sumBy(flights, (f) => f.role), 'Fonction')}
		${
			period === 'mois'
				? ''
				: `<p class="section-label">Par année</p>
		${tableHTML(
			sumBy(flights, (f) => (f.date || '').slice(0, 4)).sort((a, b) => (a.key < b.key ? -1 : 1)),
			'Année',
			{ cumul: true }
		)}`
		}
		${period === 'carriere' ? milestonesHTML(visible) : ''}`;
}

export function render() {
	return `
	<section class="view">
		<header class="view__head">
			<div>
				<h1 class="view__title">Bilans</h1>
				<p class="view__subtitle">Heures et activité</p>
			</div>
		</header>

		<div class="segmented" role="tablist">
			${PERIODS.map(
				(p) =>
					`<button role="tab" data-period="${p.key}" aria-selected="${p.key === period}">${p.label}</button>`
			).join('')}
		</div>

		<div class="chips">
			<button class="chip" id="recap-pilot-toggle" type="button" aria-pressed="${getPilotOnly()}" style="cursor:pointer">
				<span class="dot ${getPilotOnly() ? 'dot--good' : ''}"></span>Pilote seulement
			</button>
		</div>

		<div id="recap-body">${bodyHTML()}</div>
	</section>`;
}

export function mount(root) {
	const seg = root.querySelector('.segmented');
	const body = root.querySelector('#recap-body');

	// Persisted global filter; emit re-renders the whole view (period preserved).
	root.querySelector('#recap-pilot-toggle')?.addEventListener('click', () => {
		setPilotOnly(!getPilotOnly());
	});
	seg?.addEventListener('click', (e) => {
		const btn = e.target.closest('button[data-period]');
		if (!btn) return;
		period = btn.getAttribute('data-period');
		for (const b of seg.querySelectorAll('button')) b.setAttribute('aria-selected', String(b === btn));
		if (body) body.innerHTML = bodyHTML();
	});
}
