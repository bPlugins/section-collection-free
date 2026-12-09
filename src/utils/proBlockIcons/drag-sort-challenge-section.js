// Shared with the free dashboard (src/admin/Dashboard/utils/blockIcons.js), which
// must build without src/pro (Freemius strips it from the free build).
// Block icon — a card being dragged into a labeled bin.
export const blockIcon = (
	<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
		<rect x="3" y="3" width="8" height="10" rx="1.5" opacity="0.6" />
		<path d="M13 8l4 4-4 4" />
		<path d="M21 4v16" opacity="0.35" />
	</svg>
);
