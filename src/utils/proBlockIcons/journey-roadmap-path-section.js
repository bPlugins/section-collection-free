// Shared with the free dashboard (src/admin/Dashboard/utils/blockIcons.js), which
// must build without src/pro (Freemius strips it from the free build).
// Block icon — a winding path connecting numbered stops.
export const blockIcon = (
	<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
		<circle cx="3.5" cy="18.5" r="2" />
		<circle cx="12" cy="6" r="2" />
		<circle cx="20.5" cy="18.5" r="2" />
		<path d="M5.2 17.3C8 13 9 10 12 8" opacity="0.6" />
		<path d="M12 8c3 2 4 5 6.8 9.3" opacity="0.6" />
	</svg>
);
