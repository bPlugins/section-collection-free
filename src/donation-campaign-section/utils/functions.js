import { produce } from 'immer';
import { safeHref } from '../../utils/security';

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

/** Stable-enough id string for new repeater items. */
export const genId = ( prefix = 'item' ) => `${ prefix }-${ Date.now() }-${ Math.floor( Math.random() * 10000 ) }`;

/** A RichText value is only "really" empty once its markup is stripped. */
export const isRichTextEmpty = ( value ) => {
	if ( ! value ) return true;
	return '' === String( value )
		.replace( /<[^>]*>/g, '' )
		.replace( /&nbsp;/gi, ' ' )
		.trim();
};

// 2.0.15: deeper tones so the white initial is readable (the old bright set measured 2.1-3.7 contrast)
const AVATAR_COLORS = [ '#4f46e5', '#0369a1', '#b45309', '#047857', '#a4471f', '#6d28d9' ];

/** Deterministic placeholder colour for a supporter avatar. */
export const avatarColor = ( name = '', index = 0 ) => {
	const seed = ( String( name ).charCodeAt( 0 ) || 0 ) + index;
	return AVATAR_COLORS[ seed % AVATAR_COLORS.length ];
};

/** Non-negative finite number from any input. */
export const num = ( value ) => {
	const n = Number( value );
	return Number.isFinite( n ) && n > 0 ? n : 0;
};

/** Format a plain number for display (no currency). */
export const formatNumber = ( value ) => num( value ).toLocaleString( undefined, { maximumFractionDigits: 2 } );

/** Format a money amount using the configured currency symbol and position. */
export const formatMoney = ( content, value ) => {
	const currency = content?.currency || '';
	const n = formatNumber( value );
	return 'after' === content?.currencyPosition ? `${ n }${ currency }` : `${ currency }${ n }`;
};

/**
 * Build the Donate button link. This block never handles payments - it only
 * links to the URL the author set. When a URL template is set, the chosen
 * amount and frequency are substituted into it (URL-encoded) and the result is
 * run through safeHref() so only http(s)/mailto/tel/relative links survive.
 *
 * @param {Object} content   Block `content` attribute.
 * @param {number} amount    Selected / typed amount (0 when none).
 * @param {string} frequency 'once' or 'monthly'.
 * @return {string} A safe href.
 */
export const buildDonateUrl = ( content, amount, frequency ) => {
	const base = safeHref( content?.donateUrl, '#' );
	let template = String( content?.urlTemplate || '' ).trim();
	if ( ! template ) return base;

	const usesBase = template.includes( '{url}' );
	if ( usesBase && '#' === base ) return '#';

	// Base already carries a query string: continue it instead of starting a second one.
	if ( usesBase && base.includes( '?' ) ) {
		template = template.replace( '{url}?', '{url}&' );
	}

	const url = template
		.split( '{url}' ).join( base )
		.split( '{amount}' ).join( amount > 0 ? encodeURIComponent( String( amount ) ) : '' )
		.split( '{frequency}' ).join( 'monthly' === frequency ? 'monthly' : 'once' );

	return safeHref( url, '#' );
};
