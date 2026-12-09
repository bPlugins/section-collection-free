// Editor-localized config (see includes/EnqueueAssets.php → scTemplateLibrary).
const cfg = ( typeof window !== 'undefined' && window.scTemplateLibrary ) || {};

export const nonce = cfg.nonce || '';
export const pricingUrl = cfg.pricingUrl || '#';
export const logoUrl = cfg.logo || '';

// Initial bBlocks dependency snapshot { installed, active, file, canInstall, canActivate }.
export const initialBBlocks = cfg.bblocks || {
	installed: false,
	active: false,
	file: '',
	canInstall: false,
	canActivate: false,
};

export default cfg;
