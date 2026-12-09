// WPORG-AUDIT item 20. These fonts ship with the plugin (assets/fonts/local-fonts.css,
// registered in PHP as the "bpsc-local-fonts" style and listed in the block.json
// "style" of About Us, Team, FAQ, Call to Action, Info List and Pricing Table).
// For them the bpl-tools Google Fonts @import is dropped, so visitors' browsers
// load the local copy and never contact Google for these fonts.
//
// Only use this getTypoCSS in blocks whose block.json lists "bpsc-local-fonts";
// in any other block these fonts would have no @font-face and fall back.
import { getTypoCSS as bplGetTypoCSS } from '../../../bpl-tools/utils/getCSS';

export const LOCAL_FONTS = ['Manrope', 'Archivo', 'Plus Jakarta Sans', 'Open Sans'];

export const getTypoCSS = (selector, typo, isFamily = true) => {
	const css = bplGetTypoCSS(selector, typo, isFamily);

	if (css && LOCAL_FONTS.includes(typo?.fontFamily)) {
		return { ...css, googleFontLink: '' };
	}

	return css;
};
