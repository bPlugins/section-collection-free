import { produce } from 'immer';
import { cssColor } from '../../utils/cssSafe';

/**
 * Immutably update a nested attribute object.
 *
 * @param {*}         attr  - The attribute object to update.
 * @param {*}         value - The new value to set.
 * @param {...string} props - Path of keys to reach the target.
 * @return {*} The updated attribute object.
 */
export const updateData = ( attr, value, ...props ) => {
	if ( props.length === 0 ) {
		return value;
	}
	const [ currentProp, ...remainingProps ] = props;
	if ( remainingProps.length === 0 ) {
		return produce( attr, ( draft ) => {
			draft[ currentProp ] = value;
		} );
	}
	return produce( attr, ( draft ) => {
		if ( ! Object.prototype.hasOwnProperty.call( draft, currentProp ) ) {
			draft[ currentProp ] = {};
		}
		draft[ currentProp ] = updateData( draft[ currentProp ], value, ...remainingProps );
	} );
};

const LEN = /^-?\d+(\.\d+)?(px|rem|em|%|vw|vh)$/;

/** Number or unit string -> CSS length (px for bare numbers). */
export const len = ( v, fallback = '' ) => {
	if ( 'number' === typeof v ) return `${ v }px`;
	const s = String( v ?? '' ).trim();
	if ( /^-?\d+(\.\d+)?$/.test( s ) ) return `${ s }px`;
	return LEN.test( s ) ? s : fallback;
};

const box = ( b ) => [ 'top', 'right', 'bottom', 'left' ].map( ( side ) => len( b?.[ side ], '0px' ) ).join( ' ' );

const gradient = ( g ) =>
	`linear-gradient(${ Math.max( 0, Math.min( 360, Number( g?.angle ?? 90 ) ) ) }deg, ${ g?.from || '#0F766E' } 0%, ${ g?.to || '#17324D' } 100%)`;

const typoVars = ( p, t ) => {
	const vars = {};
	const size = 'object' === typeof t?.fontSize && t.fontSize ? t.fontSize : { desktop: t?.fontSize };
	const d = len( size.desktop );
	const tab = len( size.tablet, d );
	const m = len( size.mobile, tab );
	if ( d ) {
		vars[ `--bpsc-ipb-${ p }-fs` ] = d;
		vars[ `--bpsc-ipb-${ p }-fs-t` ] = tab;
		vars[ `--bpsc-ipb-${ p }-fs-m` ] = m;
	}
	if ( t?.fontWeight ) vars[ `--bpsc-ipb-${ p }-fw` ] = String( t.fontWeight );
	if ( t?.lineHeight ) vars[ `--bpsc-ipb-${ p }-lh` ] = String( t.lineHeight );
	if ( t?.letterSpace !== undefined && t?.letterSpace !== '' ) vars[ `--bpsc-ipb-${ p }-ls` ] = String( t.letterSpace );
	// Same whitelist as bpsc_ipb_typo_vars() in render.php.
	const enums = { fontStyle: [ 'st', [ 'normal', 'italic', 'oblique' ] ], textTransform: [ 'tt', [ 'none', 'capitalize', 'uppercase', 'lowercase' ] ], textDecoration: [ 'td', [ 'underline', 'overline', 'line-through', 'none' ] ] };
	Object.keys( enums ).forEach( ( k ) => {
		if ( enums[ k ][ 1 ].includes( t?.[ k ] ) ) vars[ `--bpsc-ipb-${ p }-${ enums[ k ][ 0 ] }` ] = t[ k ];
	} );
	return vars;
};

const btnVars = ( p, s = {} ) => ( {
	[ `--bpsc-ipb-${ p }-bg` ]: s.bg,
	[ `--bpsc-ipb-${ p }-color` ]: s.color,
	[ `--bpsc-ipb-${ p }-hbg` ]: s.hoverBg,
	[ `--bpsc-ipb-${ p }-hcolor` ]: s.hoverColor,
	[ `--bpsc-ipb-${ p }-border` ]: s.borderColor,
	[ `--bpsc-ipb-${ p }-radius` ]: `${ s.radius ?? 8 }px`,
	[ `--bpsc-ipb-${ p }-pad` ]: box( s.padding?.desktop ),
	[ `--bpsc-ipb-${ p }-pad-t` ]: box( s.padding?.tablet || s.padding?.desktop ),
	[ `--bpsc-ipb-${ p }-pad-m` ]: box( s.padding?.mobile || s.padding?.tablet || s.padding?.desktop ),
	...typoVars( p, s.typo ),
} );

/**
 * Twin of the custom-property block in render.php: the editor sets the same
 * variables inline on `.bpsc-ipb-wrap`, and style.scss does all the styling.
 *
 * @param {Object} a        Block attributes.
 * @param {string} imageUrl Resolved background image URL ('' for none).
 * @return {Object} CSS variable map for the style prop.
 */
export const getBannerVars = ( a, imageUrl = '' ) => {
	const { layout, background: bg, overlay: ov, borderBottom: bb, eyebrowStyle: eb, titleStyle: ti, descStyle: de, crumbStyle: cr, shapesStyle: sh } = a;
	const vars = {};
	const dims = ( key, v, fb ) => {
		const d = len( v?.desktop, fb );
		const t = len( v?.tablet, d );
		const m = len( v?.mobile, t );
		vars[ `--bpsc-ipb-${ key }` ] = d;
		vars[ `--bpsc-ipb-${ key }-t` ] = t;
		vars[ `--bpsc-ipb-${ key }-m` ] = m;
	};
	dims( 'minh', layout?.minHeight, '0px' );
	dims( 'maxw', a.contentMaxWidth, '100%' );
	[ [ 'pad', a.sectionPadding ], [ 'margin', a.sectionMargin ] ].forEach( ( [ key, v ] ) => {
		vars[ `--bpsc-ipb-${ key }` ] = box( v?.desktop );
		vars[ `--bpsc-ipb-${ key }-t` ] = box( v?.tablet || v?.desktop );
		vars[ `--bpsc-ipb-${ key }-m` ] = box( v?.mobile || v?.tablet || v?.desktop );
	} );

	vars[ '--bpsc-ipb-radius' ] = `${ Number( a.sectionRadius ) || 0 }px`;
	vars[ '--bpsc-ipb-gap' ] = `${ Number( layout?.contentGap ?? 14 ) }px`;
	vars[ '--bpsc-ipb-accent' ] = a.accent;

	vars[ '--bpsc-ipb-bg-color' ] = bg?.color;
	if ( 'gradient' === bg?.type ) vars[ '--bpsc-ipb-bg-image' ] = gradient( bg );
	else if ( imageUrl ) vars[ '--bpsc-ipb-bg-image' ] = `url("${ String( imageUrl ).replace( /["\\)]/g, '' ) }")`;
	vars[ '--bpsc-ipb-bg-pos' ] = bg?.position || 'center center';
	vars[ '--bpsc-ipb-bg-size' ] = bg?.size || 'cover';
	vars[ '--bpsc-ipb-bg-repeat' ] = bg?.repeat || 'no-repeat';

	if ( ov?.on ) {
		vars[ '--bpsc-ipb-ov' ] = 'gradient' === ov.type ? gradient( ov ) : ov.color;
		vars[ '--bpsc-ipb-ov-op' ] = String( Math.max( 0, Math.min( 100, Number( ov.opacity ?? 60 ) ) ) / 100 );
		// Same as render.php: an even overlay on phones.
		if ( 'gradient' === ov.type && false !== ov.evenOnMobile ) vars[ '--bpsc-ipb-ov-m' ] = ov.from;
	}

	vars[ '--bpsc-ipb-border-w' ] = len( bb?.width, '0px' );
	vars[ '--bpsc-ipb-border-c' ] = bb?.color;

	vars[ '--bpsc-ipb-eb-color' ] = eb?.color;
	vars[ '--bpsc-ipb-ti-color' ] = ti?.color;
	vars[ '--bpsc-ipb-de-color' ] = de?.color;
	vars[ '--bpsc-ipb-de-maxw' ] = len( de?.maxWidth, '640px' );
	vars[ '--bpsc-ipb-cr-color' ] = cr?.color;
	vars[ '--bpsc-ipb-cr-link' ] = cr?.linkColor;
	vars[ '--bpsc-ipb-cr-hover' ] = cr?.hoverColor;
	vars[ '--bpsc-ipb-cr-current' ] = cr?.currentColor;
	vars[ '--bpsc-ipb-cr-sep' ] = cr?.sepColor;
	vars[ '--bpsc-ipb-cr-chip' ] = cr?.chipBg;
	vars[ '--bpsc-ipb-cr-gap' ] = `${ Number( cr?.gap ?? 8 ) }px`;

	Object.assign(
		vars,
		typoVars( 'eb', eb?.typo ),
		typoVars( 'ti', ti?.typo ),
		typoVars( 'de', de?.typo ),
		typoVars( 'cr', cr?.typo ),
		btnVars( 'b1', a.btnOneStyle ),
		btnVars( 'b2', a.btnTwoStyle )
	);

	vars[ '--bpsc-ipb-sh-color' ] = sh?.color;
	vars[ '--bpsc-ipb-sh-accent' ] = sh?.accent;

	// Drop unsafe values (render.php checks them too) and empty ones, so CSS fallbacks apply.
	Object.keys( vars ).forEach( ( k ) => {
		if ( '--bpsc-ipb-bg-image' !== k || 'gradient' === bg?.type ) vars[ k ] = cssColor( vars[ k ] );
		if ( vars[ k ] === undefined || vars[ k ] === '' || vars[ k ] === null ) delete vars[ k ];
	} );
	return vars;
};

/** Bundled demo image URL (the `assets/` base is exposed by PHP as window.bpscAssetsUrl). */
export const sampleUrl = ( key ) => {
	const base = ( typeof window !== 'undefined' && window.bpscAssetsUrl ) || '';
	return base && [ 'scene-1', 'scene-2' ].includes( key ) ? `${ base }images/inner-page-banner/${ key }.svg` : '';
};
