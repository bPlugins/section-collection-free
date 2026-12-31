import { cssColor } from '../../utils/cssSafe';
import { SHADOWS, RATIOS } from './options';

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
		vars[ `--bpsc-gl-${ p }-fs` ] = d;
		vars[ `--bpsc-gl-${ p }-fs-t` ] = tab;
		vars[ `--bpsc-gl-${ p }-fs-m` ] = m;
	}
	const fw = parseInt( t?.fontWeight, 10 );
	if ( fw >= 100 && fw <= 900 ) vars[ `--bpsc-gl-${ p }-fw` ] = String( fw );
	if ( /^\d+(\.\d+)?(px|em|rem|%)?$/.test( String( t?.lineHeight ?? '' ).trim() ) ) vars[ `--bpsc-gl-${ p }-lh` ] = String( t.lineHeight ).trim();
	if ( /^-?\d+(\.\d+)?(px|em|rem)?$/.test( String( t?.letterSpace ?? '' ).trim() ) ) vars[ `--bpsc-gl-${ p }-ls` ] = String( t.letterSpace ).trim();
	// Same whitelist as bpsc_gl_typo_vars() in render.php.
	const enums = {
		fontStyle: [ 'st', [ 'normal', 'italic', 'oblique' ] ],
		textTransform: [ 'tt', [ 'none', 'capitalize', 'uppercase', 'lowercase' ] ],
		textDecoration: [ 'td', [ 'underline', 'overline', 'line-through', 'none' ] ],
	};
	Object.keys( enums ).forEach( ( k ) => {
		if ( enums[ k ][ 1 ].includes( t?.[ k ] ) ) vars[ `--bpsc-gl-${ p }-${ enums[ k ][ 0 ] }` ] = t[ k ];
	} );
	return vars;
};

export const BORDER_STYLES = [ 'solid', 'dashed', 'dotted' ];

/** Columns per device; the Featured layout needs at least 2 on desktop and tablet. */
export const getCols = ( layout ) => {
	const cols = layout?.columns || {};
	const min = 'featured' === layout?.type ? 2 : 1;
	const d = clamp( cols.desktop, min, 6, 4 );
	const t = clamp( cols.tablet, min, 6, Math.min( d, 3 ) );
	const m = clamp( cols.mobile, 1, 4, 2 );
	return { d, t, m };
};

/**
 * Twin of the custom-property block in render.php: the editor sets the same
 * variables inline on `.bpsc-gl-wrap`, and style.scss does all the styling.
 *
 * @param {Object} a Block attributes.
 * @return {Object} CSS variable map for the style prop.
 */
export const getVars = ( a ) => {
	const { layout, item, captionStyle: cs, filterStyle: fs, buttonStyle: bt, lightbox } = a;
	const vars = {};

	const dims = ( key, v, fb ) => {
		const d = len( v?.desktop, fb );
		const t = len( v?.tablet, d );
		const m = len( v?.mobile, t );
		vars[ `--bpsc-gl-${ key }-d` ] = d;
		vars[ `--bpsc-gl-${ key }-t` ] = t;
		vars[ `--bpsc-gl-${ key }-m` ] = m;
	};
	const cols = getCols( layout );
	vars[ '--bpsc-gl-cols-d' ] = String( cols.d );
	vars[ '--bpsc-gl-cols-t' ] = String( cols.t );
	vars[ '--bpsc-gl-cols-m' ] = String( cols.m );
	dims( 'gap', layout?.gap, '16px' );
	dims( 'maxw', layout?.contentMaxWidth, '1200px' );
	const rh = layout?.rowHeight || {};
	const rhd = clamp( rh.desktop, 80, 600, 260 );
	const rht = clamp( rh.tablet, 60, 600, rhd );
	const rhm = clamp( rh.mobile, 60, 600, rht );
	vars[ '--bpsc-gl-rh-d' ] = `${ rhd }px`;
	vars[ '--bpsc-gl-rh-t' ] = `${ rht }px`;
	vars[ '--bpsc-gl-rh-m' ] = `${ rhm }px`;
	[ [ 'pad', a.sectionPadding ], [ 'margin', a.sectionMargin ] ].forEach( ( [ key, v ] ) => {
		vars[ `--bpsc-gl-${ key }` ] = box( v?.desktop );
		vars[ `--bpsc-gl-${ key }-t` ] = box( v?.tablet || v?.desktop );
		vars[ `--bpsc-gl-${ key }-m` ] = box( v?.mobile || v?.tablet || v?.desktop );
	} );

	vars[ '--bpsc-gl-ratio' ] = RATIOS.includes( layout?.ratio ) ? layout.ratio : '4/3';
	vars[ '--bpsc-gl-accent' ] = a.accent;

	// The section background is not a variable: Gallery.js prints getBackgroundCSS() (utils/background.js).

	vars[ '--bpsc-gl-eb-color' ] = a.eyebrowStyle?.color;
	vars[ '--bpsc-gl-he-color' ] = a.headingStyle?.color;
	vars[ '--bpsc-gl-de-color' ] = a.descStyle?.color;

	vars[ '--bpsc-gl-radius' ] = `${ clamp( item?.radius, 0, 60, 12 ) }px`;
	vars[ '--bpsc-gl-overlay' ] = item?.overlay;
	vars[ '--bpsc-gl-shadow' ] = SHADOWS[ item?.shadow ] || SHADOWS.none;
	vars[ '--bpsc-gl-bw' ] = `${ clamp( item?.border?.width, 0, 12, 0 ) }px`;
	vars[ '--bpsc-gl-bs' ] = BORDER_STYLES.includes( item?.border?.style ) ? item.border.style : 'solid';
	vars[ '--bpsc-gl-bc' ] = item?.border?.color;
	vars[ '--bpsc-gl-frame' ] = `${ clamp( item?.frame, 0, 40, 0 ) }px`;
	vars[ '--bpsc-gl-frame-bg' ] = item?.frameBg;

	vars[ '--bpsc-gl-cap-color' ] = cs?.color;
	vars[ '--bpsc-gl-cap-below' ] = cs?.belowColor;

	vars[ '--bpsc-gl-fi-color' ] = fs?.color;
	vars[ '--bpsc-gl-fi-bg' ] = fs?.bg;
	vars[ '--bpsc-gl-fi-acolor' ] = fs?.activeColor;
	vars[ '--bpsc-gl-fi-abg' ] = fs?.activeBg;
	vars[ '--bpsc-gl-fi-radius' ] = `${ clamp( fs?.radius, 0, 999, 999 ) }px`;

	vars[ '--bpsc-gl-bt-bg' ] = bt?.bg;
	vars[ '--bpsc-gl-bt-color' ] = bt?.color;
	vars[ '--bpsc-gl-bt-hbg' ] = bt?.hoverBg;
	vars[ '--bpsc-gl-bt-hcolor' ] = bt?.hoverColor;
	vars[ '--bpsc-gl-bt-radius' ] = `${ clamp( bt?.radius, 0, 60, 10 ) }px`;
	vars[ '--bpsc-gl-bt-pad' ] = box( bt?.padding?.desktop );
	vars[ '--bpsc-gl-bt-pad-t' ] = box( bt?.padding?.tablet || bt?.padding?.desktop );
	vars[ '--bpsc-gl-bt-pad-m' ] = box( bt?.padding?.mobile || bt?.padding?.tablet || bt?.padding?.desktop );

	vars[ '--bpsc-gl-lb-bg' ] = lightbox?.bg;

	Object.assign(
		vars,
		typoVars( 'eb', a.eyebrowStyle?.typo ),
		typoVars( 'he', a.headingStyle?.typo ),
		typoVars( 'de', a.descStyle?.typo ),
		typoVars( 'cap', cs?.typo ),
		typoVars( 'fi', fs?.typo ),
		typoVars( 'bt', bt?.typo )
	);

	// Drop unsafe values (render.php checks them too) and empty ones, so CSS fallbacks apply.
	Object.keys( vars ).forEach( ( k ) => {
		vars[ k ] = cssColor( vars[ k ] );
		if ( vars[ k ] === undefined || vars[ k ] === '' || vars[ k ] === null ) delete vars[ k ];
	} );
	return vars;
};
