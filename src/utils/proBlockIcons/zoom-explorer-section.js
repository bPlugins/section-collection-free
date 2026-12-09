// Shared with the free dashboard (src/admin/Dashboard/utils/blockIcons.js), which
// must build without src/pro (Freemius strips it from the free build).
// Block icon — a magnifying glass over a grid of tiles.
export const blockIcon = (
	<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
		<rect x="3" y="3" width="7" height="7" rx="1" />
		<rect x="3" y="13.5" width="7" height="7" rx="1" opacity="0.55" />
		<rect x="13.5" y="3" width="7" height="7" rx="1" opacity="0.55" />
		<circle cx="17" cy="17" r="3.4" />
		<line x1="19.4" y1="19.4" x2="21.5" y2="21.5" />
	</svg>
);
