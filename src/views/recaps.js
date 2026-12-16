// Bilans — totals, trend, breakdowns by machine / role / year, milestones.
// Filters (machine, hour category) narrow every section; tapping a bar or a
// year row opens the recap of that day / month / year.
import { getVisibleFlights, getPilotOnly, setPilotOnly } from '../state.js';
import { row } from './logbook.js';
import {
	HOUR_FIELDS,
	num,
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

// View-local selection, preserved across re-renders (per session).
let period = 'carriere';
let machine = ''; // '' = toutes
let field = 'total'; // 'total' (Jour+Nuit) or an HOUR_FIELDS key
let sel = null; // selected interval key: YYYY | YYYY-MM | YYYY-MM-DD

const fieldLabel = () => (field === 'total' ? 'Total' : HOUR_FIELDS.find((h) => h.key === field)?.label || field);

/** Visible flights narrowed by the machine and hour-category filters. */
function filtered() {
	return getVisibleFlights().filter(
		(f) => (!machine || f.machineType === machine) && (field === 'total' || num(f[field]) > 0)
	);
}

function filtersHTML() {
	const visible = getVisibleFlights();
	const machines = sumBy(visible, (f) => f.machineType).map((r) => r.key);
	const fields = HOUR_FIELDS.filter(({ key }) => visible.some((f) => num(f[key]) > 0));
	const opt = (v, label, cur) => `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${esc(label)}</option>`;
	return `<div class="field-row">
		<div class="field">
			<label for="recap-machine">Machine</label>
			<select id="recap-machine">${opt('', 'Toutes', machine)}${machines.map((m) => opt(m, m, machine)).join('')}</select>
		</div>
		<div class="field">
			<label for="recap-field">Heures</label>
			<select id="recap-field">${opt('total', 'Total', field)}${fields.map((h) => opt(h.key, h.label, field)).join('')}</select>
		</div>
	</div>`;
}

// Highlighted answer to "combien de <catégorie> en <machine>" when a filter is on.
function focusHTML(flights) {
	if (!machine && field === 'total') return '';
	const t = computeTotals(flights);
	const label = [fieldLabel(), machine].filter(Boolean).join(' · ');
	return `<div class="stat stat--focus"><div class="stat__value">${fmtHours(field === 'total' ? t.total : t[field])}</div>
		<div class="stat__label">${esc(label)} · ${t.count} vol${t.count > 1 ? 's' : ''}</div></div>`;
}

// Full title for an interval key.
function keyTitle(key) {
	if (key.length === 10) return fmtDate(key);
	if (key.length === 7) {
		const [y, m] = key.split('-').map(Number);
		return new Date(y, m - 1, 1).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
	}
	return key;
}

// Recap of the selected day / month / year: totals by machine + its flights.
function recapHTML(flights) {
	if (!sel) return '';
	const list = flights
		.filter((f) => (f.date || '').startsWith(sel))
		.sort((a, b) => (a.date === b.date ? (b.createdAt || 0) - (a.createdAt || 0) : a.date < b.date ? 1 : -1));
	const t = computeTotals(list);
	const head = `<div class="view__head">
			<strong>${esc(keyTitle(sel))}</strong>
			<button class="iconbtn" type="button" data-key="${esc(sel)}" aria-label="Fermer le récap">✕</button>
		</div>
		<p class="view__subtitle">${t.count} vol${t.count > 1 ? 's' : ''} · ${fieldLabel()} ${fmtHours(field === 'total' ? t.total : t[field])}</p>`;
	if (!list.length) return `<div class="card recap" id="recap-sel">${head}<div class="empty">Aucun vol.</div></div>`;
	return `<div class="card recap" id="recap-sel">${head}</div>
		${tableHTML(sumBy(list, (f) => f.machineType), 'Machine')}
		${list.map(row).join('')}`;
}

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
	const data = computeTrend(flights, period, undefined, field);
	if (!data.length) return `<div class="card"><div class="empty">Aucune donnée.</div></div>`;
	const max = Math.max(1, ...data.map((d) => d.hours));
	const bars = data
		.map((d) => {
			const h = Math.round((d.hours / max) * 100);
			const split = field === 'total';
			return `<button type="button" class="bar" data-key="${d.key}" aria-pressed="${d.key === sel}" aria-label="${esc(keyTitle(d.key))} : ${fmtHours(d.hours)}">
				<span class="bar__split">
					${split && d.hoursDay ? `<span class="bar__day">${fmtHours(d.hoursDay)}</span>` : ''}
					${split && d.hoursNight ? `<span class="bar__night">${fmtHours(d.hoursNight)}</span>` : ''}
					${!split && d.hours ? `<span class="bar__day">${fmtHours(d.hours)}</span>` : ''}
				</span>
				<span class="bar__fill" style="height:${h}%"></span>
				<span class="bar__lbl">${esc(d.tick)}</span>
			</button>`;
		})
		.join('');
	return `<div class="bars">${bars}</div>`;
}

// Breakdown table: one row per group (from sumBy), columns Vols, Total, then
// every hour category that is non-zero somewhere. `cumul` adds a running total.
function tableHTML(rows, head, { cumul = false, keyed = false } = {}) {
	if (!rows.length) return `<div class="card"><div class="empty">Aucune donnée.</div></div>`;
	const cols = HOUR_FIELDS.filter(({ key }) => rows.some((r) => r[key]));
	let run = 0;
	const body = rows
		.map((r) => {
			run += r.total;
			const name = keyed
				? `<button type="button" class="linkbtn" data-key="${esc(r.key)}" aria-pressed="${r.key === sel}">${esc(r.key)}</button>`
				: esc(r.key);
			return `<tr><th scope="row">${name}</th><td>${r.count}</td><td><strong>${fmtHours(r.total)}</strong></td>${cols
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
	const visible = filtered();
	const flights = filterByPeriod(visible, period);
	return `
		${focusHTML(flights)}
		<div class="stat-grid">${statsHTML(flights)}</div>
		<p class="section-label">${TREND_LABEL[period] || 'Activité'}${field === 'total' ? '' : ' · ' + esc(fieldLabel())}</p>
		${trendHTML(visible)}
		${recapHTML(visible)}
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
			{ cumul: true, keyed: true }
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

		${filtersHTML()}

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
		sel = null;
		for (const b of seg.querySelectorAll('button')) b.setAttribute('aria-selected', String(b === btn));
		if (body) body.innerHTML = bodyHTML();
	});

	root.querySelector('#recap-machine')?.addEventListener('change', (e) => {
		machine = e.target.value;
		if (body) body.innerHTML = bodyHTML();
	});
	root.querySelector('#recap-field')?.addEventListener('change', (e) => {
		field = e.target.value;
		if (body) body.innerHTML = bodyHTML();
	});

	// Tap a bar / year row → open its recap; tap it again (or ✕) → close.
	body?.addEventListener('click', (e) => {
		const btn = e.target.closest('button[data-key]');
		if (!btn) return;
		const key = btn.getAttribute('data-key');
		sel = sel === key ? null : key;
		body.innerHTML = bodyHTML();
		body.querySelector('#recap-sel')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
	});
}
