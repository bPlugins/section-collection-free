// Shared with the free dashboard (src/admin/Dashboard/utils/blockIcons.js), which
// must build without src/pro (Freemius strips it from the free build).
// Block icon: three cards stacked and overlapping.
export const blockIcon = (
	<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
		<rect x="5" y="2.5" width="14" height="6" rx="1.8" opacity="0.35" />
		<rect x="3.5" y="7" width="17" height="7" rx="2" opacity="0.65" />
		<rect x="2" y="12" width="20" height="9.5" rx="2.2" />
		<path d="M7 16.7h6M7 19h3.5" />
	</svg>
);
