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

/**
 * Generate a stable-enough id string for new repeater items.
 *
 * @param {string} prefix
 * @return {string}
 */
export const genId = ( prefix = 'item' ) => `${ prefix }-${ Date.now() }-${ Math.floor( Math.random() * 10000 ) }`;

/**
 * Is a CSS length safe to drop into generated CSS? (px / rem / em / % / vw / vh)
 *
 * @param {string} v
 * @param {string} fallback
 * @return {string}
 */
export const cssLen = ( v, fallback = '0px' ) => {
	const s = String( v ?? '' ).trim();
	return /^-?\d*\.?\d+(px|rem|em|%|vw|vh)?$/.test( s ) ? ( /^-?\d*\.?\d+$/.test( s ) ? `${ s }px` : s ) : fallback;
};

/**
 * Opaque version of an rgba()/hex colour (used for the no-backdrop-filter
 * fallback of the glass preset).
 *
 * @param {string} c
 * @return {string}
 */
export const solidColor = ( c ) => {
	const m = String( c || '' ).match( /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i );
	return m ? `rgb(${ m[ 1 ] }, ${ m[ 2 ] }, ${ m[ 3 ] })` : c;
};
