// Food Menu Section — block icon and shared SVG icons

export const blockIcon = (
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
		<path d="M3 6h18M3 12h18M3 18h18" />
		<circle cx="6" cy="6" r="1.5" fill="currentColor" stroke="none" />
		<circle cx="6" cy="12" r="1.5" fill="currentColor" stroke="none" />
		<circle cx="6" cy="18" r="1.5" fill="currentColor" stroke="none" />
	</svg>
);

export const imagePlaceholderIcon = (
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
		<rect x="3" y="3" width="18" height="18" rx="2" />
		<circle cx="8.5" cy="8.5" r="1.5" />
		<polyline points="21 15 16 10 5 21" />
	</svg>
);

export const unavailableIcon = (
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={ { width: '14px', height: '14px' } }>
		<circle cx="12" cy="12" r="10" />
		<line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
	</svg>
);

export const arrowRightSmIcon = (
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={ { width: '14px', height: '14px' } }>
		<line x1="5" y1="12" x2="19" y2="12" />
		<polyline points="12 5 19 12 12 19" />
	</svg>
);
