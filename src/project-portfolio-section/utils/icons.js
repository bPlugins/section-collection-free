// Project Portfolio Section — block icon and shared SVG icons

export const blockIcon = (
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
		<rect x="2" y="3" width="9" height="10" rx="1.5" />
		<rect x="13" y="3" width="9" height="6" rx="1.5" />
		<rect x="13" y="11" width="9" height="10" rx="1.5" />
		<rect x="2" y="15" width="9" height="6" rx="1.5" />
	</svg>
);

export const externalLinkIcon = (
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={ { width: '13px', height: '13px', display: 'inline-block', verticalAlign: 'middle', flexShrink: 0 } }>
		<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
		<polyline points="15 3 21 3 21 9" />
		<line x1="10" y1="14" x2="21" y2="3" />
	</svg>
);

export const arrowRightIcon = (
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={ { width: '14px', height: '14px', display: 'inline-block', verticalAlign: 'middle', flexShrink: 0 } }>
		<line x1="5" y1="12" x2="19" y2="12" />
		<polyline points="12 5 19 12 12 19" />
	</svg>
);

export const imagePlaceholderIcon = (
	<svg viewBox="0 0 320 240" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
		<rect width="320" height="240" rx="8" fill="#f3f4f6" />
		<rect x="120" y="80" width="80" height="80" rx="4" fill="#d1d5db" />
		<circle cx="145" cy="105" r="12" fill="#9ca3af" />
		<path d="M120 145 l40-40 l30 30 l20-20 l30 30" stroke="#9ca3af" strokeWidth="2" fill="none" />
	</svg>
);

export const featuredStarIcon = (
	<svg viewBox="0 0 16 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg" style={ { width: '12px', height: '12px', display: 'inline-block', verticalAlign: 'middle' } }>
		<path d="M8 1l1.85 3.75L14 5.5l-3 2.92.71 4.13L8 10.5l-3.71 1.95.71-4.13L2 5.5l4.15-.75L8 1z" />
	</svg>
);
