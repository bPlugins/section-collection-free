// WP.org REM-1: never contact Google for a font nobody picked.
//
// Some section defaults set a generic CSS family as the "font" (the Ticker uses " sans-serif"). bpl-tools'
// getTypoCSS() would turn that into a fonts.googleapis.com @import, although Google has no such font and
// the browser simply uses its own sans-serif. This copy keeps every other bpl-tools CSS helper as it is and
// only drops the Google link for generic families, so the CSS (and what visitors see) is unchanged.
//
// webpack.config.js points every import of bpl-tools/utils/getCSS.js (from our code and from bpl-tools
// itself) at this file; bpl-tools is never edited. Only this file imports the original.
import { getTypoCSS as bplGetTypoCSS } from '../../../bpl-tools/utils/getCSS';

export * from '../../../bpl-tools/utils/getCSS';

const GENERIC_FAMILIES = [
	'serif', 'sans-serif', 'monospace', 'cursive', 'fantasy', 'system-ui', 'ui-serif', 'ui-sans-serif',
	'ui-monospace', 'ui-rounded', 'emoji', 'math', 'fangsong', 'inherit', 'initial', 'unset', 'revert',
];

export const isGenericFamily = ( family ) => GENERIC_FAMILIES.includes( String( family || '' ).trim().toLowerCase() );

export const getTypoCSS = ( selector, typo, isFamily = true ) => {
	const css = bplGetTypoCSS( selector, typo, isFamily );

	if ( css && css.googleFontLink && isGenericFamily( typo?.fontFamily ) ) {
		return { ...css, googleFontLink: '' };
	}

	return css;
};
