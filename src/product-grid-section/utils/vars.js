import { cssColor } from '../../utils/cssSafe';
import { SHADOWS, RATIOS, THEMES } from './options';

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
		vars[ `--bpsc-pg-${ p }-fs` ] = d;
		vars[ `--bpsc-pg-${ p }-fs-t` ] = tab;
		vars[ `--bpsc-pg-${ p }-fs-m` ] = m;
	}
	const fw = parseInt( t?.fontWeight, 10 );
	if ( fw >= 100 && fw <= 900 ) vars[ `--bpsc-pg-${ p }-fw` ] = String( fw );
	if ( /^\d+(\.\d+)?(px|em|rem|%)?$/.test( String( t?.lineHeight ?? '' ).trim() ) ) vars[ `--bpsc-pg-${ p }-lh` ] = String( t.lineHeight ).trim();
	if ( /^-?\d+(\.\d+)?(px|em|rem)?$/.test( String( t?.letterSpace ?? '' ).trim() ) ) vars[ `--bpsc-pg-${ p }-ls` ] = String( t.letterSpace ).trim();
	// Same whitelist as bpsc_pg_typo_vars() in render.php.
	const enums = {
		fontStyle: [ 'st', [ 'normal', 'italic', 'oblique' ] ],
		textTransform: [ 'tt', [ 'none', 'capitalize', 'uppercase', 'lowercase' ] ],
		textDecoration: [ 'td', [ 'underline', 'overline', 'line-through', 'none' ] ],
	};
	Object.keys( enums ).forEach( ( k ) => {
		if ( enums[ k ][ 1 ].includes( t?.[ k ] ) ) vars[ `--bpsc-pg-${ p }-${ enums[ k ][ 0 ] }` ] = t[ k ];
	} );
	return vars;
};

export const BORDER_STYLES = [ 'solid', 'dashed', 'dotted' ];

/** Column counts, clamped 1-5 with the tablet / mobile fallbacks used by render.php. */
export const getCols = ( layout ) => {
	const cols = layout?.columns || {};
	const d = clamp( cols.desktop, 1, 5, 4 );
	const t = clamp( cols.tablet, 1, 5, d );
	const m = clamp( cols.mobile, 1, 5, t );
	return { d, t, m };
};

/**
 * Twin of the custom-property block in render.php: the editor sets the same
 * variables inline on `.bpsc-pg-wrap`, and style.scss does all the styling.
 *
 * @param {Object} a Block attributes.
 * @return {Object} CSS variable map for the style prop.
 */
export const getVars = ( a ) => {
	const { layout, card, mediaStyle: md, badgeStyle: bd, categoryStyle: ca, titleStyle: ti, ratingStyle: rt, priceStyle: pr, excerptStyle: ex, buttonStyle: bt, footButtonStyle: fb } = a;
	const vars = {};

	const dims = ( key, v, fb2 ) => {
		const d = len( v?.desktop, fb2 );
		const t = len( v?.tablet, d );
		const m = len( v?.mobile, t );
		vars[ `--bpsc-pg-${ key }-d` ] = d;
		vars[ `--bpsc-pg-${ key }-t` ] = t;
		vars[ `--bpsc-pg-${ key }-m` ] = m;
	};
	const boxes = ( key, v ) => {
		vars[ `--bpsc-pg-${ key }` ] = box( v?.desktop );
		vars[ `--bpsc-pg-${ key }-t` ] = box( v?.tablet || v?.desktop );
		vars[ `--bpsc-pg-${ key }-m` ] = box( v?.mobile || v?.tablet || v?.desktop );
	};

	const cols = getCols( layout );
	vars[ '--bpsc-pg-cols-d' ] = String( cols.d );
	vars[ '--bpsc-pg-cols-t' ] = String( cols.t );
	vars[ '--bpsc-pg-cols-m' ] = String( cols.m );
	dims( 'gap', layout?.gap, '24px' );
	dims( 'maxw', layout?.contentMaxWidth, '1200px' );
	boxes( 'pad', a.sectionPadding );
	boxes( 'margin', a.sectionMargin );

	vars[ '--bpsc-pg-ratio' ] = RATIOS.includes( layout?.imageRatio ) ? layout.imageRatio : '1/1';
	vars[ '--bpsc-pg-fit' ] = 'contain' === layout?.imageFit ? 'contain' : 'cover';
	vars[ '--bpsc-pg-accent' ] = a.accent;

	vars[ '--bpsc-pg-eb-color' ] = a.eyebrowStyle?.color;
	vars[ '--bpsc-pg-he-color' ] = a.headingStyle?.color;
	vars[ '--bpsc-pg-de-color' ] = a.descStyle?.color;

	vars[ '--bpsc-pg-card-bg' ] = card?.bg;
	vars[ '--bpsc-pg-card-bw' ] = `${ clamp( card?.border?.width, 0, 12, 0 ) }px`;
	vars[ '--bpsc-pg-card-bs' ] = BORDER_STYLES.includes( card?.border?.style ) ? card.border.style : 'solid';
	vars[ '--bpsc-pg-card-bc' ] = card?.border?.color;
	vars[ '--bpsc-pg-card-hbc' ] = card?.hoverBorderColor;
	vars[ '--bpsc-pg-card-radius' ] = `${ clamp( card?.radius, 0, 60, 12 ) }px`;
	boxes( 'card-pad', card?.padding );
	boxes( 'card-bpad', card?.bodyPadding );
	vars[ '--bpsc-pg-card-shadow' ] = SHADOWS[ card?.shadow ] || SHADOWS.none;
	vars[ '--bpsc-pg-card-hshadow' ] = SHADOWS[ card?.hoverShadow ] || SHADOWS.none;

	vars[ '--bpsc-pg-media-radius' ] = `${ clamp( md?.radius, 0, 60, 0 ) }px`;
	vars[ '--bpsc-pg-media-bg' ] = md?.bg;

	vars[ '--bpsc-pg-sale-color' ] = bd?.saleColor;
	vars[ '--bpsc-pg-sale-bg' ] = bd?.saleBg;
	vars[ '--bpsc-pg-oos-color' ] = bd?.oosColor;
	vars[ '--bpsc-pg-oos-bg' ] = bd?.oosBg;
	vars[ '--bpsc-pg-badge-radius' ] = `${ clamp( bd?.radius, 0, 999, 999 ) }px`;

	vars[ '--bpsc-pg-ca-color' ] = ca?.color;
	vars[ '--bpsc-pg-ti-color' ] = ti?.color;
	vars[ '--bpsc-pg-ti-hover' ] = ti?.hoverColor;
	vars[ '--bpsc-pg-rt-color' ] = rt?.color;
	vars[ '--bpsc-pg-rt-empty' ] = rt?.emptyColor;
	vars[ '--bpsc-pg-rt-count' ] = rt?.countColor;
	vars[ '--bpsc-pg-pr-color' ] = pr?.color;
	vars[ '--bpsc-pg-pr-sale' ] = pr?.saleColor;
	vars[ '--bpsc-pg-ex-color' ] = ex?.color;

	[ [ 'bt', bt ], [ 'fb', fb ] ].forEach( ( [ key, b ] ) => {
		vars[ `--bpsc-pg-${ key }-bg` ] = b?.bg;
		vars[ `--bpsc-pg-${ key }-color` ] = b?.color;
		vars[ `--bpsc-pg-${ key }-hbg` ] = b?.hoverBg;
		vars[ `--bpsc-pg-${ key }-hcolor` ] = b?.hoverColor;
		vars[ `--bpsc-pg-${ key }-bw` ] = `${ clamp( b?.borderWidth, 0, 8, 0 ) }px`;
		vars[ `--bpsc-pg-${ key }-bc` ] = b?.borderColor;
		vars[ `--bpsc-pg-${ key }-hbc` ] = b?.hoverBorderColor;
		vars[ `--bpsc-pg-${ key }-radius` ] = `${ clamp( b?.radius, 0, 60, 8 ) }px`;
		boxes( `${ key }-pad`, b?.padding );
	} );

	Object.assign(
		vars,
		typoVars( 'eb', a.eyebrowStyle?.typo ),
		typoVars( 'he', a.headingStyle?.typo ),
		typoVars( 'de', a.descStyle?.typo ),
		typoVars( 'bd', bd?.typo ),
		typoVars( 'ca', ca?.typo ),
		typoVars( 'ti', ti?.typo ),
		typoVars( 'pr', pr?.typo ),
		typoVars( 'ex', ex?.typo ),
		typoVars( 'bt', bt?.typo ),
		typoVars( 'fb', fb?.typo )
	);

	// Drop unsafe values (render.php checks them too) and empty ones, so CSS fallbacks apply.
	Object.keys( vars ).forEach( ( k ) => {
		vars[ k ] = cssColor( vars[ k ] );
		if ( vars[ k ] === undefined || vars[ k ] === '' || vars[ k ] === null ) delete vars[ k ];
	} );
	return vars;
};

export const themeOf = ( a ) => ( THEMES.includes( a.themeStyle?.theme ) ? a.themeStyle.theme : 'style-1' );
