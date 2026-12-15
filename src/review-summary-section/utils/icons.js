// Block icon for the editor inserter + dashboard: a big star beside three rating bars.
export const blockIcon = (
	<svg viewBox="0 0 24 24" height="1em" width="1em" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
		<path d="M6.5 3.2l1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6L1.3 7l3.6-.5z" />
		<rect x="13" y="4" width="9" height="2.2" rx="1.1" />
		<rect x="13" y="9" width="6.5" height="2.2" rx="1.1" />
		<rect x="13" y="14" width="4" height="2.2" rx="1.1" />
		<rect x="2" y="18.6" width="20" height="2.2" rx="1.1" opacity="0.45" />
	</svg>
);

/** One 24×24 star; rows of five are drawn by ReviewSummary.js (PHP twin: bpsc_rs_star_row()). */
export const STAR_PATH = 'M12 2.6l2.85 5.95 6.55.85-4.8 4.55 1.2 6.5L12 17.3l-5.8 3.15 1.2-6.5-4.8-4.55 6.55-.85z';

export const CHECK_PATH = 'M9.5 16.2 5.3 12l-1.4 1.4 5.6 5.6 11-11-1.4-1.4z';
