// Shared with the free dashboard (src/admin/Dashboard/utils/blockIcons.js), which
// must build without src/pro (Freemius strips it from the free build).
// Block icon — a pinned layers / sticky steps motif.
export const blockIcon = (
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
		<rect x="2" y="3" width="8" height="18" rx="2" fill="currentColor" fillOpacity="0.15" />
		<line x1="14" y1="7" x2="22" y2="7" />
		<line x1="14" y1="12" x2="22" y2="12" />
		<line x1="14" y1="17" x2="20" y2="17" />
	</svg>
);
