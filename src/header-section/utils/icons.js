// Block icon for the editor inserter
export const blockIcon = (
	<svg
		stroke="currentColor"
		fill="currentColor"
		strokeWidth="0"
		viewBox="0 0 24 24"
		height="1em"
		width="1em"
		xmlns="http://www.w3.org/2000/svg"
	>
		<path fill="none" d="M0 0h24v24H0z" />
		<path d="M4 3h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm1.5 3.25a.75.75 0 0 0 0 1.5h3a.75.75 0 0 0 0-1.5h-3zm7 0a.75.75 0 0 0 0 1.5h1a.75.75 0 0 0 0-1.5h-1zm3.5 0a.75.75 0 0 0 0 1.5h2.5a.75.75 0 0 0 0-1.5H16zM4 13h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2zm0 4h10a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2z" />
	</svg>
);

// Social platform icons — same set the Footer uses (single source of markup).
export { socialIcons } from '../../footer-section/utils/icons';

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', focusable: 'false', xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 24 24' };

export const headerIcons = {
	search: (
		<svg { ...stroke }>
			<circle cx="11" cy="11" r="7" />
			<path d="M20 20l-3.5-3.5" />
		</svg>
	),
	close: (
		<svg { ...stroke }>
			<path d="M6 6l12 12M18 6L6 18" />
		</svg>
	),
	chevron: (
		<svg { ...stroke } strokeWidth="2.4">
			<path d="M6 9l6 6 6-6" />
		</svg>
	),
	chevronRight: (
		<svg { ...stroke } strokeWidth="2.4">
			<path d="M9 6l6 6-6 6" />
		</svg>
	),
	arrow: (
		<svg { ...stroke }>
			<path d="M5 12h14M13 6l6 6-6 6" />
		</svg>
	),
	phone: (
		<svg { ...stroke }>
			<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
		</svg>
	),
	email: (
		<svg { ...stroke }>
			<rect x="3" y="5" width="18" height="14" rx="2" />
			<path d="M3 7l9 6 9-6" />
		</svg>
	),
	address: (
		<svg { ...stroke }>
			<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
			<circle cx="12" cy="9.5" r="2.5" />
		</svg>
	),
	hours: (
		<svg { ...stroke }>
			<circle cx="12" cy="12" r="9" />
			<path d="M12 7v5l3 2" />
		</svg>
	),
	// Small logo glyph used by the text-logo mark (white on the accent tile).
	mark: (
		<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
			<path d="M12 3.5l8 4.6v7.8l-8 4.6-8-4.6V8.1l8-4.6z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
			<path d="M12 8.6l3.6 2.1v4.2L12 17l-3.6-2.1v-4.2L12 8.6z" fill="currentColor" />
		</svg>
	),
};
