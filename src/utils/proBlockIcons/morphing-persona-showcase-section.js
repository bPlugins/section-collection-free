// Shared with the free dashboard (src/admin/Dashboard/utils/blockIcons.js), which
// must build without src/pro (Freemius strips it from the free build).
// Block icon — morphing persona tiles with selector pill.
export const blockIcon = (
	<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
		<rect x="2" y="10" width="20" height="11" rx="2" />
		<circle cx="7" cy="6" r="2" />
		<circle cx="12" cy="5" r="2.5" opacity="0.7" />
		<circle cx="17" cy="6" r="2" opacity="0.4" />
		<line x1="7" y1="10" x2="7" y2="21" strokeDasharray="2 3" strokeWidth="1" />
		<line x1="17" y1="10" x2="17" y2="21" strokeDasharray="2 3" strokeWidth="1" />
	</svg>
);
