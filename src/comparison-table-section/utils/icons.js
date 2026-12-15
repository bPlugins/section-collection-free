// Block icon for the editor inserter + dashboard: a table with a highlighted column, row labels and values.
export const blockIcon = (
	<svg viewBox="0 0 24 24" height="1em" width="1em" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
		<path d="M3 3h18a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm1 2v14h16V5H4z" opacity="0.45" />
		<rect x="11" y="3" width="5.5" height="18" rx="1" />
		<rect x="5" y="7.2" width="4" height="1.6" rx="0.8" />
		<rect x="5" y="11.2" width="4" height="1.6" rx="0.8" />
		<rect x="5" y="15.2" width="4" height="1.6" rx="0.8" />
		<rect x="18" y="7.2" width="2.5" height="1.6" rx="0.8" />
		<rect x="18" y="11.2" width="2.5" height="1.6" rx="0.8" />
		<rect x="18" y="15.2" width="2.5" height="1.6" rx="0.8" />
	</svg>
);

/** 24×24 value icons (PHP twin: bpsc_ct_icon_path()). */
export const ICON_PATHS = {
	yes: 'M9.5 16.2 5.3 12l-1.4 1.4 5.6 5.6 11-11-1.4-1.4z',
	no: 'M18.3 7.1 16.9 5.7 12 10.6 7.1 5.7 5.7 7.1l4.9 4.9-4.9 4.9 1.4 1.4 4.9-4.9 4.9 4.9 1.4-1.4-4.9-4.9z',
	partial: 'M6 11h12v2H6z',
};
