import { cssColor } from '../../utils/cssSafe';
import { SHADOWS, MAX_COLUMNS } from './options';

const LEN = /^-?\d+(\.\d+)?(px|rem|em|%|vw|vh)$/;
const COLOR = /^(#[0-9a-f]{3,8}|rgba?\(\s*[0-9.,%\s/]+\)|hsla?\(\s*[0-9.,%\s/a-z]+\)|var\(\s*--[a-z0-9_-]+\s*\)|[a-z]{3,20})$/i;

/** Number or unit string -> CSS length (px for bare numbers). */
export const len = ( v, fallback = '' ) => {
	if ( 'number' === typeof v ) return `${ v }px`;
	const s = String( v ?? '' ).trim();
	if ( /^-?\d+(\.\d+)?$/.test( s ) ) return `${ s }px`;
	return LEN.test( s ) ? s : fallback;
};

/** Same colour whitelist as bpsc_ct_color() in render.php. */
export const color = ( v, fallback = '' ) => {
	const s = String( v ?? '' ).trim();
	return COLOR.test( s ) ? s : fallback;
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
		vars[ `--bpsc-ct-${ p }-fs` ] = d;
		vars[ `--bpsc-ct-${ p }-fs-t` ] = tab;
		vars[ `--bpsc-ct-${ p }-fs-m` ] = m;
	}
	const fw = parseInt( t?.fontWeight, 10 );
	if ( fw >= 100 && fw <= 900 ) vars[ `--bpsc-ct-${ p }-fw` ] = String( fw );
	if ( /^\d+(\.\d+)?(px|em|rem|%)?$/.test( String( t?.lineHeight ?? '' ).trim() ) ) vars[ `--bpsc-ct-${ p }-lh` ] = String( t.lineHeight ).trim();
	if ( /^-?\d+(\.\d+)?(px|em|rem)?$/.test( String( t?.letterSpace ?? '' ).trim() ) ) vars[ `--bpsc-ct-${ p }-ls` ] = String( t.letterSpace ).trim();
	// Same whitelist as bpsc_ct_typo_vars() in render.php.
	const enums = {
		fontStyle: [ 'st', [ 'normal', 'italic', 'oblique' ] ],
		textTransform: [ 'tt', [ 'none', 'capitalize', 'uppercase', 'lowercase' ] ],
		textDecoration: [ 'td', [ 'underline', 'overline', 'line-through', 'none' ] ],
	};
	Object.keys( enums ).forEach( ( k ) => {
		if ( enums[ k ][ 1 ].includes( t?.[ k ] ) ) vars[ `--bpsc-ct-${ p }-${ enums[ k ][ 0 ] }` ] = t[ k ];
	} );
	return vars;
};

export const BORDER_STYLES = [ 'solid', 'dashed', 'dotted' ];

const plain = ( v ) => String( v ?? '' ).replace( /<[^>]*>/g, '' ).trim();

/** Columns that have a name or a logo, at most MAX_COLUMNS (twin of the PHP loop). */
export const getColumns = ( columns, withLogo ) =>
	( Array.isArray( columns ) ? columns : [] )
		.filter( ( c ) => c && ( plain( c.name ) || ( withLogo && c.logo?.url ) ) )
		.slice( 0, MAX_COLUMNS );

/**
 * Opaque background for the sticky header cells: the header colour, else the
 * table colour, else the section colour, else white (PHP twin in render.php).
 */
export const stickyBg = ( a ) => {
	const solid = ( v ) => {
		const c = color( v );
		return c && 'transparent' !== c.toLowerCase() ? c : '';
	};
	const section = 'solid' === ( a.background?.type || 'solid' ) ? solid( a.background?.color ) : '';
	return solid( a.tableStyle?.headBg ) || solid( a.tableStyle?.bg ) || section || '#ffffff';
};

/**
 * Twin of the custom-property block in render.php: the editor sets the same
 * variables inline on `.bpsc-ct-wrap`, and style.scss does all the styling.
 *
 * @param {Object} a Block attributes.
 * @return {Object} CSS variable map for the style prop.
 */
export const getVars = ( a ) => {
	const { layout, tableStyle: tb, highlightStyle: hl, iconStyle: ic, buttonStyle: bt } = a;
	const vars = {};

	const dims = ( key, v, fb ) => {
		const d = len( v?.desktop, fb );
		const t = len( v?.tablet, d );
		const m = len( v?.mobile, t );
		vars[ `--bpsc-ct-${ key }-d` ] = d;
		vars[ `--bpsc-ct-${ key }-t` ] = t;
		vars[ `--bpsc-ct-${ key }-m` ] = m;
	};
	vars[ '--bpsc-ct-n' ] = String( Math.max( 1, getColumns( a.columns, a.elements?.isLogo ).length ) );
	vars[ '--bpsc-ct-fcw' ] = `${ clamp( layout?.firstColWidth, 15, 60, 34 ) }%`;
	dims( 'gap', layout?.gap, '20px' );
	dims( 'maxw', layout?.contentMaxWidth, '1080px' );
	[ [ 'pad', a.sectionPadding ], [ 'margin', a.sectionMargin ] ].forEach( ( [ key, v ] ) => {
		vars[ `--bpsc-ct-${ key }` ] = box( v?.desktop );
		vars[ `--bpsc-ct-${ key }-t` ] = box( v?.tablet || v?.desktop );
		vars[ `--bpsc-ct-${ key }-m` ] = box( v?.mobile || v?.tablet || v?.desktop );
	} );

	vars[ '--bpsc-ct-accent' ] = color( a.accent );
	// The section background is not a variable: ComparisonTable.js prints getBackgroundCSS() (utils/background.js).

	vars[ '--bpsc-ct-eb-color' ] = color( a.eyebrowStyle?.color );
	vars[ '--bpsc-ct-he-color' ] = color( a.headingStyle?.color );
	vars[ '--bpsc-ct-de-color' ] = color( a.descStyle?.color );
	vars[ '--bpsc-ct-cn-color' ] = color( a.colNameStyle?.color );
	vars[ '--bpsc-ct-lb-color' ] = color( a.labelStyle?.color );
	vars[ '--bpsc-ct-ce-color' ] = color( a.cellStyle?.color );
	vars[ '--bpsc-ct-mt-color' ] = color( a.metaStyle?.color );

	vars[ '--bpsc-ct-tb-bg' ] = color( tb?.bg );
	vars[ '--bpsc-ct-tb-head' ] = color( tb?.headBg );
	vars[ '--bpsc-ct-tb-zebra' ] = color( tb?.zebraBg );
	vars[ '--bpsc-ct-tb-line' ] = color( tb?.lineColor );
	vars[ '--bpsc-ct-tb-radius' ] = `${ clamp( tb?.radius, 0, 60, 18 ) }px`;
	vars[ '--bpsc-ct-tb-shadow' ] = SHADOWS[ tb?.shadow ] || SHADOWS.none;
	vars[ '--bpsc-ct-tb-bw' ] = `${ clamp( tb?.border?.width, 0, 12, 0 ) }px`;
	vars[ '--bpsc-ct-tb-bs' ] = BORDER_STYLES.includes( tb?.border?.style ) ? tb.border.style : 'solid';
	vars[ '--bpsc-ct-tb-bc' ] = color( tb?.border?.color );
	vars[ '--bpsc-ct-sticky-bg' ] = stickyBg( a );

	vars[ '--bpsc-ct-hl-bg' ] = color( hl?.bg );
	vars[ '--bpsc-ct-hl-bc' ] = color( hl?.border );
	vars[ '--bpsc-ct-badge-bg' ] = color( hl?.badgeBg );
	vars[ '--bpsc-ct-badge-color' ] = color( hl?.badgeColor );

	vars[ '--bpsc-ct-yes' ] = color( ic?.yes );
	vars[ '--bpsc-ct-no' ] = color( ic?.no );
	vars[ '--bpsc-ct-partial' ] = color( ic?.partial );

	vars[ '--bpsc-ct-bt-bg' ] = color( bt?.bg );
	vars[ '--bpsc-ct-bt-color' ] = color( bt?.color );
	vars[ '--bpsc-ct-bt-hbg' ] = color( bt?.hoverBg );
	vars[ '--bpsc-ct-bt-hcolor' ] = color( bt?.hoverColor );
	vars[ '--bpsc-ct-bt-radius' ] = `${ clamp( bt?.radius, 0, 60, 10 ) }px`;
	vars[ '--bpsc-ct-bt-pad' ] = box( bt?.padding?.desktop );
	vars[ '--bpsc-ct-bt-pad-t' ] = box( bt?.padding?.tablet || bt?.padding?.desktop );
	vars[ '--bpsc-ct-bt-pad-m' ] = box( bt?.padding?.mobile || bt?.padding?.tablet || bt?.padding?.desktop );

	Object.assign(
		vars,
		typoVars( 'eb', a.eyebrowStyle?.typo ),
		typoVars( 'he', a.headingStyle?.typo ),
		typoVars( 'de', a.descStyle?.typo ),
		typoVars( 'cn', a.colNameStyle?.typo ),
		typoVars( 'lb', a.labelStyle?.typo ),
		typoVars( 'ce', a.cellStyle?.typo ),
		typoVars( 'bt', bt?.typo )
	);

	// Drop unsafe values (render.php checks them too) and empty ones, so CSS fallbacks apply.
	Object.keys( vars ).forEach( ( k ) => {
		vars[ k ] = cssColor( vars[ k ] );
		if ( vars[ k ] === undefined || vars[ k ] === '' || vars[ k ] === null ) delete vars[ k ];
	} );
	return vars;
};
