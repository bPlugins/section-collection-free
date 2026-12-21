/**
 * Cleans the block settings that each block's Style.js prints into a <style>
 * element (same approach as Alert Box Block's src/utils/cssSafe.js).
 *
 * Block settings come from anyone who can edit a post (contributors too), and
 * WordPress only strips HTML tags from them, not CSS. A value like
 * `red}body{display:none` or `red;position:fixed` would otherwise end its rule
 * or add declarations to it. So every string is checked, and any value that
 * could do that is dropped (the default style applies instead), never
 * half-repaired.
 *
 * Every Style component receives `cssAttributes( attributes )` instead of the
 * raw attributes. The cleaned copy is used only to build CSS: icons, text and
 * other content are rendered from the original attributes elsewhere, so a
 * dropped content string (an SVG icon, an email address) changes nothing.
 */

// Ends or escapes a declaration/rule, opens an at-rule, a comment, or loads something.
const UNSAFE = /[{}<>;\\@]|\/\*|\*\/|url\s*\(|expression\s*\(|image-set\s*\(|javascript:/i;

// 2.1.0: a plain image link is allowed — e.g. a gradient value of
// `linear-gradient(...), url(https://.../photo.jpg) center / cover` (used on the
// Hero demo). Only http(s) or site-relative links, with no quotes, brackets,
// spaces or backslashes inside, so the link cannot end the value early.
const SAFE_URL = /url\(\s*(['"]?)(?:https?:\/\/|\/)[^\s'"()\\<>{};]+\1\s*\)/gi;

// eslint-disable-next-line no-control-regex
const CONTROL = /[\u0000-\u001F\u007F]+/g;

export const cssValue = ( value ) => {
	if ( 'number' === typeof value ) {
		return Number.isFinite( value ) ? value : '';
	}
	if ( 'string' !== typeof value ) {
		return value;
	}
	const v = value.replace( CONTROL, ' ' ).trim();
	return UNSAFE.test( v.replace( SAFE_URL, '' ) ) ? '' : v;
};

// Font names: letters, digits, spaces and hyphens only (they also go into the Google Fonts URL).
const FONT_NAME = /^[A-Za-z0-9 _-]+$/;

// Same check for every string inside an object or array (colors, border, shadow,
// typography, ...). An object with a font family also gets the font-name checks.
export const cssDeep = ( value ) => {
	if ( Array.isArray( value ) ) {
		return value.map( cssDeep );
	}
	if ( value && 'object' === typeof value ) {
		const out = Object.fromEntries( Object.entries( value ).map( ( [ k, v ] ) => [ k, cssDeep( v ) ] ) );
		if ( 'string' === typeof out.fontFamily && out.fontFamily && ! FONT_NAME.test( out.fontFamily ) ) {
			out.fontFamily = 'Default';
		}
		if ( 'string' === typeof out.fontCategory && out.fontCategory && ! FONT_NAME.test( out.fontCategory ) ) {
			out.fontCategory = 'sans-serif';
		}
		// Google Fonts picker values: 400, "700", "700italic", "700i", "regular", "italic".
		if ( undefined !== out.fontVariant && '' !== out.fontVariant && ! /^(\d{3}(italic|i)?|regular|italic)$/.test( String( out.fontVariant ) ) ) {
			out.fontVariant = 400;
		}
		return out;
	}
	return cssValue( value );
};

// The attributes object a Style component builds its CSS from.
export const cssAttributes = ( attributes ) => cssDeep( attributes || {} );

// A colour value only: hex, rgb()/rgba()/hsl()/hsla() with numbers, a
// var(--wp--preset--color--…) preset, or a colour name. Anything else gives `fallback`.
const COLOR = /^(#[0-9a-f]{3,8}|(rgba?|hsla?)\(\s*[\d.%\s,/+-]+\)|var\(\s*--[\w-]+\s*\)|[a-z]{3,30})$/i;
export const safeColor = ( value, fallback = '' ) => ( 'string' === typeof value && COLOR.test( value.trim() ) ? value.trim() : fallback );
