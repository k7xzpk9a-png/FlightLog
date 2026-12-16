// Bottom tab bar. SF Symbols-like inline SVG icons (stroke = currentColor).

export const TABS = [
	{ path: '#/', label: 'Accueil', icon: `<svg class="tab__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 10.5 12 3.5l8.5 7"/><path d="M5.5 9v11h4.5v-6h4v6h4.5V9"/></svg>` },
	{ path: '#/logbook', label: 'Carnet', icon: `<svg class="tab__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v14.5H6.5A1.5 1.5 0 0 0 5 19z"/><path d="M5 19a1.5 1.5 0 0 0 1.5 1.5H19V17.5"/><path d="M9 7.5h6"/></svg>` },
	{ path: '#/echeances', label: 'Échéances', icon: `<svg class="tab__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 2"/><path d="M4.5 5 6.5 3.2M19.5 5l-2-1.8"/></svg>` },
	{ path: '#/recaps', label: 'Bilans', icon: `<svg class="tab__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20.5h16"/><rect x="5" y="11" width="3.2" height="6.5" rx="1"/><rect x="10.4" y="5" width="3.2" height="12.5" rx="1"/><rect x="15.8" y="8.5" width="3.2" height="9" rx="1"/></svg>` },
	{ path: '#/settings', label: 'Réglages', icon: `<svg class="tab__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="17" r="2"/></svg>` }
];

export function renderTabbar(el) {
	el.innerHTML = TABS.map(
		(t) => `
		<a class="tab" href="${t.path}" data-path="${t.path}">
			${t.icon}
			<span>${t.label}</span>
		</a>`
	).join('');
}

export function setActiveTab(el, path) {
	for (const a of el.querySelectorAll('.tab')) {
		if (a.getAttribute('data-path') === path) a.setAttribute('aria-current', 'page');
		else a.removeAttribute('aria-current');
	}
}
