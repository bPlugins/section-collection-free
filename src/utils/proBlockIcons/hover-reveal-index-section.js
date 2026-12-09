// Shared with the free dashboard (src/admin/Dashboard/utils/blockIcons.js), which
// must build without src/pro (Freemius strips it from the free build).
// Block icon — a list of rows with a floating preview card.
export const blockIcon = (
	<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
		<line x1="3" y1="6" x2="13" y2="6" />
		<line x1="3" y1="12" x2="11" y2="12" opacity="0.55" />
		<line x1="3" y1="18" x2="13" y2="18" opacity="0.55" />
		<rect x="14" y="8" width="7" height="9" rx="1.2" />
	</svg>
);
