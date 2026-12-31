import { __ } from '@wordpress/i18n';
import { produce } from 'immer';

/**
 * Immutably update a nested attribute object.
 */
export const updateData = ( attr, value, ...props ) => {
	if ( props.length === 0 ) {
		return value;
	}
	const [ currentProp, ...remainingProps ] = props;
	if ( remainingProps.length === 0 ) {
		return produce( attr, draft => {
			draft[ currentProp ] = value;
		} );
	}
	return produce( attr, draft => {
		if ( ! Object.prototype.hasOwnProperty.call( draft, currentProp ) ) {
			draft[ currentProp ] = {};
		}
		draft[ currentProp ] = updateData( draft[ currentProp ], value, ...remainingProps );
	} );
};

/**
 * Generate a stable-enough id string for new repeater items.
 */
export const genId = ( prefix = 'item' ) =>
	`${ prefix }-${ Date.now() }-${ Math.floor( Math.random() * 10000 ) }`;

/**
 * Sanitise a href value - block javascript: protocol URLs.
 */
// Shared link check (src/utils/security.js): only http, https, mailto, tel or relative links;
// javascript:, data: and the like (also with hidden tabs or newlines) become '#'.
export { safeHref } from '../../utils/security';

/**
 * Derive a sorted unique list of categories from the menuItems array.
 * If the user has supplied an explicit categories array (non-empty), use that order instead.
 */
export const deriveCategories = ( menuItems = [], categoriesOverride = [] ) => {
	if ( categoriesOverride && categoriesOverride.length > 0 ) {
		return categoriesOverride;
	}
	const seen = new Set();
	const result = [];
	for ( const item of menuItems ) {
		if ( item.category && ! seen.has( item.category ) ) {
			seen.add( item.category );
			result.push( item.category );
		}
	}
	return result;
};

/**
 * Format a price with a currency symbol in the specified position.
 */
export const formatPrice = ( price, symbol, position ) => {
	if ( ! price ) return '';
	if ( position === 'suffix' ) {
		return price + ' ' + symbol;
	}
	return symbol + price;
};

/**
 * Full label for each dietary badge abbreviation (for accessibility).
 */
export const dietaryFullLabel = {
	V: 'Vegetarian',
	VG: 'Vegan',
	GF: 'Gluten-Free',
	DF: 'Dairy-Free',
	NF: 'Nut-Free',
	SF: 'Soy-Free',
	H: 'Halal',
	K: 'Kosher',
	SP: 'Spicy',
};

/**
 * All available dietary badge options.
 */
export const dietaryOptions = [
	{ value: 'V', label: __( 'V - Vegetarian', 'section-collection' ) },
	{ value: 'VG', label: __( 'VG - Vegan', 'section-collection' ) },
	{ value: 'GF', label: __( 'GF - Gluten-Free', 'section-collection' ) },
	{ value: 'DF', label: __( 'DF - Dairy-Free', 'section-collection' ) },
	{ value: 'NF', label: __( 'NF - Nut-Free', 'section-collection' ) },
	{ value: 'SF', label: __( 'SF - Soy-Free', 'section-collection' ) },
	{ value: 'H', label: __( 'H - Halal', 'section-collection' ) },
	{ value: 'K', label: __( 'K - Kosher', 'section-collection' ) },
	{ value: 'SP', label: __( 'SP - Spicy', 'section-collection' ) },
];

/**
 * White or near-black text, whichever reads better on the given hex background.
 * Badge chips used fixed white text, unreadable on light colours like amber.
 */
export const readableTextOn = ( hex ) => {
	const m = /^#?([0-9a-f]{6})$/i.exec( String( hex || '' ).trim() );
	if ( ! m ) return '#ffffff';
	const n = parseInt( m[ 1 ], 16 );
	const lin = ( v ) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow( ( v + 0.055 ) / 1.055, 2.4 ); };
	const L = 0.2126 * lin( ( n >> 16 ) & 255 ) + 0.7152 * lin( ( n >> 8 ) & 255 ) + 0.0722 * lin( n & 255 );
	return ( 1.05 / ( L + 0.05 ) ) >= ( ( L + 0.05 ) / 0.05 ) * 0.9 ? '#ffffff' : '#1c1917';
};
