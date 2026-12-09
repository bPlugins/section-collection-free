// Shared with the free dashboard (src/admin/Dashboard/utils/blockIcons.js), which
// must build without src/pro (Freemius strips it from the free build).
// Block icon — panels traveling sideways behind a pinned viewport marker.
export const blockIcon = (
	<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
		<rect x="2" y="5" width="7" height="14" rx="1.5" opacity="0.45" />
		<rect x="9.5" y="4" width="7" height="16" rx="1.5" />
		<rect x="17" y="5" width="5" height="14" rx="1.5" opacity="0.45" />
		<line x1="9.5" y1="12" x2="2" y2="12" opacity="0" />
	</svg>
);
