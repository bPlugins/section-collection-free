import { produce } from 'immer';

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
 *
 * @param {string} prefix - Prefix for the generated id.
 * @return {string}
 */
export const genId = ( prefix = 'item' ) =>
	`${ prefix }-${ Date.now() }-${ Math.floor( Math.random() * 10000 ) }`;

/**
 * Extract unique department names from a positions array.
 *
 * @param {Array} positions - Array of position objects.
 * @return {string[]} Sorted unique department names.
 */
export const getDepartments = ( positions = [] ) => {
	const depts = new Set();
	positions.forEach( ( p ) => {
		if ( p.department ) {
			depts.add( p.department );
		}
	} );
	return Array.from( depts ).sort();
};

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
