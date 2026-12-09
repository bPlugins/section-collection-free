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
 * A RichText value is only "really" empty once its markup is stripped.
 *
 * @param {string} value
 * @return {boolean}
 */
export const isRichTextEmpty = ( value ) => {
	if ( ! value ) return true;
	return '' === String( value )
		.replace( /<[^>]*>/g, '' )
		.replace( /&nbsp;/gi, ' ' )
		.trim();
};

const AVATAR_COLORS = [ '#6366f1', '#0ea5e9', '#f59e0b', '#10b981', '#ec4899', '#8b5cf6' ];

/** Deterministic placeholder colour for an avatar without an image. */
export const avatarColor = ( name = '', index = 0 ) => {
	const seed = ( String( name ).charCodeAt( 0 ) || 0 ) + index;
	return AVATAR_COLORS[ seed % AVATAR_COLORS.length ];
};
