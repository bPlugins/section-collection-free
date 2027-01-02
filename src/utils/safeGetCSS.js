// WP.org REM-1: never contact Google for a font nobody picked.
//
// Some section defaults set a generic CSS family as the "font" (the Ticker uses " sans-serif"). bpl-tools'
// getTypoCSS() would turn that into a fonts.googleapis.com @import, although Google has no such font and
// the browser simply uses its own sans-serif. This copy keeps every other bpl-tools CSS helper as it is and
// only drops the Google link for generic families, so the CSS (and what visitors see) is unchanged.
//
// webpack.config.js points every import of bpl-tools/utils/getCSS.js (from our code and from bpl-tools
// itself) at this file; bpl-tools is never edited. Only this file imports the original.
//
// It also fixes getBackgroundCSS for gradients that contain image url()s (2.1.2). bpl-tools 2.3.1 cleans
// every CSS value and drops any value that contains url(). A gradient background such as
//   linear-gradient(…), url(https://…/photo.jpg) center / cover no-repeat
// (a dark overlay on a photo) was saved by real users and worked up to 2.1.0; with 2.3.1 the whole
// background disappeared. Here each url() is checked on its own (http, https or relative only; quotes,
// brackets and backslashes removed), the rest of the value still goes through the bpl-tools cleaner, and
// the safe urls are put back. Anything else is left to bpl-tools as it is. Same fix as Pro 2.1.1.
//
// Saved values keep looking as before 2.1.6, when the plugin was built with bpl-tools 2.3.1: see oldValues.js.
import {
	getBackgroundCSS as bplGetBackgroundCSS,
	getBorderCSS as bplGetBorderCSS,
	getSeparatorCSS as bplGetSeparatorCSS,
	getTypoCSS as bplGetTypoCSS,
	isValidCSS as bplIsValidCSS,
} from '../../../bpl-tools/utils/getCSS';
import { sanitizeCSSValue, sanitizeURL } from '../../../bpl-tools/utils/common';
import { oldBorder, oldSeparator, oldTypo } from './oldValues';

export * from '../../../bpl-tools/utils/getCSS';

const GENERIC_FAMILIES = [
	'serif', 'sans-serif', 'monospace', 'cursive', 'fantasy', 'system-ui', 'ui-serif', 'ui-sans-serif',
	'ui-monospace', 'ui-rounded', 'emoji', 'math', 'fangsong', 'inherit', 'initial', 'unset', 'revert',
];

export const isGenericFamily = ( family ) => GENERIC_FAMILIES.includes( String( family || '' ).trim().toLowerCase() );

export const getTypoCSS = ( selector, typo, isFamily = true ) => {
	const css = bplGetTypoCSS( selector, oldTypo( typo ), isFamily );

	if ( css && css.googleFontLink && isGenericFamily( typo?.fontFamily ) ) {
		return { ...css, googleFontLink: '' };
	}

	return css;
};

export const isValidCSS = ( property, value ) => ( 0 === value ? '' : bplIsValidCSS( property, value ) );
export const getBorderCSS = ( border ) => bplGetBorderCSS( oldBorder( border ) );
export const getSeparatorCSS = ( separator ) => bplGetSeparatorCSS( oldSeparator( separator ) );

// A shadow field that was emptied is left out and a negative blur is printed as it is, as before 2.1.6.
// The library now reads both as 0, which would show a shadow on a saved page that had another one, or none.
const shadowPart = ( value ) => sanitizeCSSValue( value ) || ( [ undefined, null, '' ].includes( value ) ? '' : '0' );
const shadowCSS = ( shadow, type, defaultColor ) => {
	const { hOffset = '0px', vOffset = '0px', blur = '0px', spreed = '0px', color = defaultColor, isInset = false } = shadow || {};
	const offsetBlur = `${ shadowPart( hOffset ) } ${ shadowPart( vOffset ) } ${ shadowPart( blur ) }`;

	return 'text' === type
		? `${ offsetBlur } ${ sanitizeCSSValue( color ) }`
		: `${ offsetBlur } ${ shadowPart( spreed ) } ${ sanitizeCSSValue( color ) } ${ isInset ? 'inset' : '' }`;
};
export const getMultiShadowCSS = ( value, type = 'box' ) => ( Array.isArray( value ) ? value.map( ( item ) => shadowCSS( item, type, '#e7f0fe' ) ).join( ', ' ) : '' );
export const getShadowCSS = ( shadow, type = 'box' ) => shadowCSS( shadow, type, '#7090b0' );

const safeImageUrl = ( raw ) => {
	const url = sanitizeURL( String( raw || '' ), [ 'http:', 'https:' ] );
	if ( ! url || ( /^[a-z][a-z0-9+.-]*:/i.test( url ) && ! /^https?:/i.test( url ) ) ) {
		return '';
	}
	return url.replace( /['"()\\\s]/g, '' );
};

// A gradient value with image url()s, cleaned; '' when it can't be kept.
export const cleanGradientWithImages = ( value ) => {
	if ( 'string' !== typeof value || ! /url\s*\(/i.test( value ) ) {
		return '';
	}
	const urls = [];
	const masked = value.replace( /url\(\s*(['"]?)([^'"()]*)\1\s*\)/gi, ( match, quote, url ) => {
		const safe = safeImageUrl( url );
		if ( ! safe ) {
			return 'none';
		}
		urls.push( safe );
		return `bpscimg${ urls.length - 1 }x`;
	} );
	const clean = sanitizeCSSValue( masked );
	if ( ! clean ) {
		return '';
	}
	return clean.replace( /bpscimg(\d+)x/g, ( match, i ) => `url('${ urls[ i ] }')` );
};

export const getBackgroundCSS = ( bg, isSolid = true, isGradient = true, isImage = true ) => {
	const { type = 'solid', gradient } = bg || {};

	if ( 'gradient' === type && isGradient ) {
		const withImages = cleanGradientWithImages( gradient );
		if ( withImages ) {
			return `background: ${ withImages };`;
		}
	}

	return bplGetBackgroundCSS( bg, isSolid, isGradient, isImage );
};
