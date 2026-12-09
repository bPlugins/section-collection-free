// Shared with the free dashboard (src/admin/Dashboard/utils/blockIcons.js), which
// must build without src/pro (Freemius strips it from the free build).
// Block icon: a sentence with one highlighted word chip.
export const blockIcon = (
	<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
		<path d="M3 6h9M3 12h4M3 18h8" />
		<rect x="9" y="9.5" width="8" height="5" rx="2.5" />
		<path d="M19 12h2M15 18h6M17 6h4" opacity="0.45" />
	</svg>
);
