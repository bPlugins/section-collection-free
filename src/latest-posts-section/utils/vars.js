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

const clamp = ( v, min, max, fb ) => {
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
		vars[ `--bpsc-lp-${ p }-fs` ] = d;
		vars[ `--bpsc-lp-${ p }-fs-t` ] = tab;
		vars[ `--bpsc-lp-${ p }-fs-m` ] = m;
	}
	const fw = parseInt( t?.fontWeight, 10 );
	if ( fw >= 100 && fw <= 900 ) vars[ `--bpsc-lp-${ p }-fw` ] = String( fw );
	if ( /^\d+(\.\d+)?(px|em|rem|%)?$/.test( String( t?.lineHeight ?? '' ).trim() ) ) vars[ `--bpsc-lp-${ p }-lh` ] = String( t.lineHeight ).trim();
	if ( /^-?\d+(\.\d+)?(px|em|rem)?$/.test( String( t?.letterSpace ?? '' ).trim() ) ) vars[ `--bpsc-lp-${ p }-ls` ] = String( t.letterSpace ).trim();
	// Same whitelist as bpsc_lp_typo_vars() in render.php.
	const enums = {
		fontStyle: [ 'st', [ 'normal', 'italic', 'oblique' ] ],
		textTransform: [ 'tt', [ 'none', 'capitalize', 'uppercase', 'lowercase' ] ],
		textDecoration: [ 'td', [ 'underline', 'overline', 'line-through', 'none' ] ],
	};
	Object.keys( enums ).forEach( ( k ) => {
		if ( enums[ k ][ 1 ].includes( t?.[ k ] ) ) vars[ `--bpsc-lp-${ p }-${ enums[ k ][ 0 ] }` ] = t[ k ];
	} );
	return vars;
};

export const RATIOS = [ '16/9', '16/10', '4/3', '3/2', '1/1' ];
export const BORDER_STYLES = [ 'solid', 'dashed', 'dotted' ];

/**
 * Twin of the custom-property block in render.php: the editor sets the same
 * variables inline on `.bpsc-lp-wrap`, and style.scss does all the styling.
 *
 * @param {Object} a Block attributes.
 * @return {Object} CSS variable map for the style prop.
 */
export const getVars = ( a ) => {
	const { layout, background: bg, card, categoryStyle: ca, titleStyle: ti, excerptStyle: ex, metaStyle: me, readMoreStyle: mo, buttonStyle: bt } = a;
	const vars = {};

	const dims = ( key, v, fb ) => {
		const d = len( v?.desktop, fb );
		const t = len( v?.tablet, d );
		const m = len( v?.mobile, t );
		vars[ `--bpsc-lp-${ key }-d` ] = d;
		vars[ `--bpsc-lp-${ key }-t` ] = t;
		vars[ `--bpsc-lp-${ key }-m` ] = m;
	};
	const cols = layout?.columns || {};
	const cd = clamp( cols.desktop, 1, 4, 3 );
	const ct = clamp( cols.tablet, 1, 4, cd );
	const cm = clamp( cols.mobile, 1, 4, ct );
	vars[ '--bpsc-lp-cols-d' ] = String( cd );
	vars[ '--bpsc-lp-cols-t' ] = String( ct );
	vars[ '--bpsc-lp-cols-m' ] = String( cm );
	dims( 'gap', layout?.gap, '28px' );
	dims( 'maxw', layout?.contentMaxWidth, '1200px' );
	[ [ 'pad', a.sectionPadding ], [ 'margin', a.sectionMargin ] ].forEach( ( [ key, v ] ) => {
		vars[ `--bpsc-lp-${ key }` ] = box( v?.desktop );
		vars[ `--bpsc-lp-${ key }-t` ] = box( v?.tablet || v?.desktop );
		vars[ `--bpsc-lp-${ key }-m` ] = box( v?.mobile || v?.tablet || v?.desktop );
	} );

	vars[ '--bpsc-lp-ratio' ] = RATIOS.includes( layout?.imageRatio ) ? layout.imageRatio : '16/10';
	vars[ '--bpsc-lp-accent' ] = a.accent;

	if ( 'gradient' === bg?.type ) {
		vars[ '--bpsc-lp-bg' ] = `linear-gradient(${ clamp( bg.angle, 0, 360, 180 ) }deg, ${ bg.from || '#FFFFFF' } 0%, ${ bg.to || '#EEF4F3' } 100%)`;
	} else {
		vars[ '--bpsc-lp-bg' ] = bg?.color;
	}

	vars[ '--bpsc-lp-eb-color' ] = a.eyebrowStyle?.color;
	vars[ '--bpsc-lp-he-color' ] = a.headingStyle?.color;
	vars[ '--bpsc-lp-de-color' ] = a.descStyle?.color;

	vars[ '--bpsc-lp-card-bg' ] = card?.bg;
	vars[ '--bpsc-lp-card-bw' ] = `${ clamp( card?.border?.width, 0, 12, 0 ) }px`;
	vars[ '--bpsc-lp-card-bs' ] = BORDER_STYLES.includes( card?.border?.style ) ? card.border.style : 'solid';
	vars[ '--bpsc-lp-card-bc' ] = card?.border?.color;
	vars[ '--bpsc-lp-card-radius' ] = `${ clamp( card?.radius, 0, 60, 14 ) }px`;
	vars[ '--bpsc-lp-card-imgr' ] = `${ clamp( card?.imageRadius, 0, 60, 0 ) }px`;
	vars[ '--bpsc-lp-card-pad' ] = box( card?.padding?.desktop );
	vars[ '--bpsc-lp-card-pad-t' ] = box( card?.padding?.tablet || card?.padding?.desktop );
	vars[ '--bpsc-lp-card-pad-m' ] = box( card?.padding?.mobile || card?.padding?.tablet || card?.padding?.desktop );
	vars[ '--bpsc-lp-card-shadow' ] = SHADOWS[ card?.shadow ] || SHADOWS.none;
	vars[ '--bpsc-lp-card-hshadow' ] = SHADOWS[ card?.hoverShadow ] || SHADOWS.none;

	vars[ '--bpsc-lp-ca-color' ] = ca?.color;
	vars[ '--bpsc-lp-ca-bg' ] = ca?.bg;
	vars[ '--bpsc-lp-ca-radius' ] = `${ clamp( ca?.radius, 0, 999, 999 ) }px`;
	vars[ '--bpsc-lp-ti-color' ] = ti?.color;
	vars[ '--bpsc-lp-ti-hover' ] = ti?.hoverColor;
	vars[ '--bpsc-lp-ex-color' ] = ex?.color;
	vars[ '--bpsc-lp-me-color' ] = me?.color;
	vars[ '--bpsc-lp-mo-color' ] = mo?.color;
	vars[ '--bpsc-lp-mo-hover' ] = mo?.hoverColor;

	vars[ '--bpsc-lp-bt-bg' ] = bt?.bg;
	vars[ '--bpsc-lp-bt-color' ] = bt?.color;
	vars[ '--bpsc-lp-bt-hbg' ] = bt?.hoverBg;
	vars[ '--bpsc-lp-bt-hcolor' ] = bt?.hoverColor;
	vars[ '--bpsc-lp-bt-radius' ] = `${ clamp( bt?.radius, 0, 60, 10 ) }px`;
	vars[ '--bpsc-lp-bt-pad' ] = box( bt?.padding?.desktop );
	vars[ '--bpsc-lp-bt-pad-t' ] = box( bt?.padding?.tablet || bt?.padding?.desktop );
	vars[ '--bpsc-lp-bt-pad-m' ] = box( bt?.padding?.mobile || bt?.padding?.tablet || bt?.padding?.desktop );

	Object.assign(
		vars,
		typoVars( 'eb', a.eyebrowStyle?.typo ),
		typoVars( 'he', a.headingStyle?.typo ),
		typoVars( 'de', a.descStyle?.typo ),
		typoVars( 'ca', ca?.typo ),
		typoVars( 'ti', ti?.typo ),
		typoVars( 'ex', ex?.typo ),
		typoVars( 'me', me?.typo ),
		typoVars( 'mo', mo?.typo ),
		typoVars( 'bt', bt?.typo )
	);

	// Drop unsafe values (render.php checks them too) and empty ones, so CSS fallbacks apply.
	Object.keys( vars ).forEach( ( k ) => {
		vars[ k ] = cssColor( vars[ k ] );
		if ( vars[ k ] === undefined || vars[ k ] === '' || vars[ k ] === null ) delete vars[ k ];
	} );
	return vars;
};
