// Shared with the free dashboard (src/admin/Dashboard/utils/blockIcons.js), which
// must build without src/pro (Freemius strips it from the free build).
// Block icon — a row of split-flap tiles with a seam line, mirroring the
// mechanical departure-board tile grid this section is built around.
export const blockIcon = (
	<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
		<rect x="2" y="5" width="5" height="14" rx="1" />
		<line x1="2" y1="12" x2="7" y2="12" />
		<rect x="9.5" y="5" width="5" height="14" rx="1" />
		<line x1="9.5" y1="12" x2="14.5" y2="12" />
		<rect x="17" y="5" width="5" height="14" rx="1" />
		<line x1="17" y1="12" x2="22" y2="12" />
	</svg>
);
