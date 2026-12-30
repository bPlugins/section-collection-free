import { cssColor } from '../../utils/cssSafe';
import { SHADOWS } from './options';

const LEN = /^-?\d+(\.\d+)?(px|rem|em|%|vw|vh)$/;

/** Number or unit string -> CSS length (px for bare numbers). */
export const len = ( v, fallback = '' ) => {
	if ( 'number' === typeof v ) return `${ v }px`;
	const s = String( v ?? '' ).trim();
	if ( /^-?\d+(\.\d+)?$/.test( s ) ) return `${ s }px`;
	return LEN.test( s ) ? s : fallback;
};

const box = ( b ) => [ 'top', 'right', 'bottom', 'left' ].map( ( side ) => len( b?.[ side ], '0px' ) ).join( ' ' );

export const clamp = ( v, min, max, fb ) => {
	const n = parseInt( v, 10 );
	return Number.isNaN( n ) ? fb : Math.max( min, Math.min( max, n ) );
};

const typoVars = ( p, t ) => {
	const vars = {};
	const size = 'object' === typeof t?.fontSize && t.fontSize ? t.fontSize : { desktop: t?.fontSize };
	const d = len( size.desktop );
	const tab = len( size.tablet, d );
	const m = len( size.mobile, tab );
	if ( d ) {
		vars[ `--bpsc-rs-${ p }-fs` ] = d;
		vars[ `--bpsc-rs-${ p }-fs-t` ] = tab;
		vars[ `--bpsc-rs-${ p }-fs-m` ] = m;
	}
	const fw = parseInt( t?.fontWeight, 10 );
	if ( fw >= 100 && fw <= 900 ) vars[ `--bpsc-rs-${ p }-fw` ] = String( fw );
	if ( /^\d+(\.\d+)?(px|em|rem|%)?$/.test( String( t?.lineHeight ?? '' ).trim() ) ) vars[ `--bpsc-rs-${ p }-lh` ] = String( t.lineHeight ).trim();
	if ( /^-?\d+(\.\d+)?(px|em|rem)?$/.test( String( t?.letterSpace ?? '' ).trim() ) ) vars[ `--bpsc-rs-${ p }-ls` ] = String( t.letterSpace ).trim();
	// Same whitelist as bpsc_rs_typo_vars() in render.php.
	const enums = {
		fontStyle: [ 'st', [ 'normal', 'italic', 'oblique' ] ],
		textTransform: [ 'tt', [ 'none', 'capitalize', 'uppercase', 'lowercase' ] ],
		textDecoration: [ 'td', [ 'underline', 'overline', 'line-through', 'none' ] ],
	};
	Object.keys( enums ).forEach( ( k ) => {
		if ( enums[ k ][ 1 ].includes( t?.[ k ] ) ) vars[ `--bpsc-rs-${ p }-${ enums[ k ][ 0 ] }` ] = t[ k ];
	} );
	return vars;
};

export const BORDER_STYLES = [ 'solid', 'dashed', 'dotted' ];

/** Review columns per device. */
export const getCols = ( layout ) => {
	const cols = layout?.columns || {};
	const d = clamp( cols.desktop, 1, 4, 'split' === layout?.type ? 2 : 3 );
	const t = clamp( cols.tablet, 1, 3, Math.min( d, 2 ) );
	const m = clamp( cols.mobile, 1, 2, 1 );
	return { d, t, m };
};

/**
 * Twin of the custom-property block in render.php: the editor sets the same
 * variables inline on `.bpsc-rs-wrap`, and style.scss does all the styling.
 *
 * @param {Object} a Block attributes.
 * @return {Object} CSS variable map for the style prop.
 */
export const getVars = ( a ) => {
	const { layout, panel, card, starStyle: st, barStyle: br, buttonStyle: bt } = a;
	const vars = {};

	const dims = ( key, v, fb ) => {
		const d = len( v?.desktop, fb );
		const t = len( v?.tablet, d );
		const m = len( v?.mobile, t );
		vars[ `--bpsc-rs-${ key }-d` ] = d;
		vars[ `--bpsc-rs-${ key }-t` ] = t;
		vars[ `--bpsc-rs-${ key }-m` ] = m;
	};
	const cols = getCols( layout );
	vars[ '--bpsc-rs-cols-d' ] = String( cols.d );
	vars[ '--bpsc-rs-cols-t' ] = String( cols.t );
	vars[ '--bpsc-rs-cols-m' ] = String( cols.m );
	dims( 'gap', layout?.gap, '20px' );
	dims( 'maxw', layout?.contentMaxWidth, '1200px' );
	[ [ 'pad', a.sectionPadding ], [ 'margin', a.sectionMargin ] ].forEach( ( [ key, v ] ) => {
		vars[ `--bpsc-rs-${ key }` ] = box( v?.desktop );
		vars[ `--bpsc-rs-${ key }-t` ] = box( v?.tablet || v?.desktop );
		vars[ `--bpsc-rs-${ key }-m` ] = box( v?.mobile || v?.tablet || v?.desktop );
	} );

	vars[ '--bpsc-rs-accent' ] = a.accent;
	// The section background is not a variable: ReviewSummary.js prints getBackgroundCSS() (utils/background.js).

	vars[ '--bpsc-rs-eb-color' ] = a.eyebrowStyle?.color;
	vars[ '--bpsc-rs-he-color' ] = a.headingStyle?.color;
	vars[ '--bpsc-rs-de-color' ] = a.descStyle?.color;
	vars[ '--bpsc-rs-sc-color' ] = a.scoreStyle?.color;
	vars[ '--bpsc-rs-nm-color' ] = a.nameStyle?.color;
	vars[ '--bpsc-rs-tx-color' ] = a.textStyle?.color;
	vars[ '--bpsc-rs-mt-color' ] = a.metaStyle?.color;

	vars[ '--bpsc-rs-star' ] = st?.color;
	vars[ '--bpsc-rs-star-empty' ] = st?.emptyColor;
	vars[ '--bpsc-rs-bar' ] = br?.color;
	vars[ '--bpsc-rs-bar-track' ] = br?.track;
	vars[ '--bpsc-rs-bar-h' ] = `${ clamp( br?.height, 2, 24, 8 ) }px`;
	vars[ '--bpsc-rs-bar-r' ] = `${ clamp( br?.radius, 0, 99, 99 ) }px`;

	[ [ 'pn', panel, 18 ], [ 'cd', card, 16 ] ].forEach( ( [ p, v, r ] ) => {
		vars[ `--bpsc-rs-${ p }-bg` ] = v?.bg;
		vars[ `--bpsc-rs-${ p }-radius` ] = `${ clamp( v?.radius, 0, 60, r ) }px`;
		vars[ `--bpsc-rs-${ p }-shadow` ] = SHADOWS[ v?.shadow ] || SHADOWS.none;
		vars[ `--bpsc-rs-${ p }-bw` ] = `${ clamp( v?.border?.width, 0, 12, 0 ) }px`;
		vars[ `--bpsc-rs-${ p }-bs` ] = BORDER_STYLES.includes( v?.border?.style ) ? v.border.style : 'solid';
		vars[ `--bpsc-rs-${ p }-bc` ] = v?.border?.color;
	} );

	vars[ '--bpsc-rs-bt-bg' ] = bt?.bg;
	vars[ '--bpsc-rs-bt-color' ] = bt?.color;
	vars[ '--bpsc-rs-bt-hbg' ] = bt?.hoverBg;
	vars[ '--bpsc-rs-bt-hcolor' ] = bt?.hoverColor;
	vars[ '--bpsc-rs-bt-radius' ] = `${ clamp( bt?.radius, 0, 60, 10 ) }px`;
	vars[ '--bpsc-rs-bt-pad' ] = box( bt?.padding?.desktop );
	vars[ '--bpsc-rs-bt-pad-t' ] = box( bt?.padding?.tablet || bt?.padding?.desktop );
	vars[ '--bpsc-rs-bt-pad-m' ] = box( bt?.padding?.mobile || bt?.padding?.tablet || bt?.padding?.desktop );

	Object.assign(
		vars,
		typoVars( 'eb', a.eyebrowStyle?.typo ),
		typoVars( 'he', a.headingStyle?.typo ),
		typoVars( 'de', a.descStyle?.typo ),
		typoVars( 'sc', a.scoreStyle?.typo ),
		typoVars( 'nm', a.nameStyle?.typo ),
		typoVars( 'tx', a.textStyle?.typo ),
		typoVars( 'bt', bt?.typo )
	);

	// Drop unsafe values (render.php checks them too) and empty ones, so CSS fallbacks apply.
	Object.keys( vars ).forEach( ( k ) => {
		vars[ k ] = cssColor( vars[ k ] );
		if ( vars[ k ] === undefined || vars[ k ] === '' || vars[ k ] === null ) delete vars[ k ];
	} );
	return vars;
};
