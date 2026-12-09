// Shared with the free dashboard (src/admin/Dashboard/utils/blockIcons.js), which
// must build without src/pro (Freemius strips it from the free build).
// Block icon — a stylised prize wheel with a pointer.
export const blockIcon = (
	<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
		<circle cx="12" cy="13" r="9" />
		<path d="M12 4v9l6 4" />
		<path d="M10 1l2 3 2-3" fill="currentColor" stroke="none" />
	</svg>
);
