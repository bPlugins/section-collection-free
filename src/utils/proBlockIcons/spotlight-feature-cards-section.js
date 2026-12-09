// Shared with the free dashboard (src/admin/Dashboard/utils/blockIcons.js), which
// must build without src/pro (Freemius strips it from the free build).
// Block icon — layered cards with spotlight glow.
export const blockIcon = (
	<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
		<rect x="2" y="5" width="8" height="10" rx="2" opacity="0.4" />
		<rect x="8" y="3" width="14" height="14" rx="2" />
		<circle cx="22" cy="2" r="4" fill="currentColor" stroke="none" opacity="0.45" />
		<path d="M15 9h0" strokeWidth="2.5" />
	</svg>
);
