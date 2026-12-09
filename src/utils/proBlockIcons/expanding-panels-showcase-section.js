// Shared with the free dashboard (src/admin/Dashboard/utils/blockIcons.js), which
// must build without src/pro (Freemius strips it from the free build).
// Block icon — three unequal-width panels, the middle one expanded, mirroring
// the expand-and-squeeze mechanic this section is built around.
export const blockIcon = (
	<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
		<rect x="2" y="4" width="4" height="16" rx="1" opacity="0.6" />
		<rect x="8" y="3" width="10" height="18" rx="1.2" />
		<rect x="20" y="4" width="2" height="16" rx="1" opacity="0.6" />
	</svg>
);
