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
 * Guards against RichText leftovers (`<p><br></p>`, `&nbsp;`, empty tags) so an
 * empty heading never renders a heading element that still takes up space.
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

/**
 * Replace the `{year}` token in the copyright text with the current year.
 * Kept client-side (both Edit.js and view.js render through React), matching
 * every other dynamic value in this block.
 *
 * @param {string}  text
 * @param {boolean} isAutoYear
 * @return {string}
 */
export const formatCopyright = ( text, isAutoYear ) => {
	const year = new Date().getFullYear();
	if ( ! text ) return '';
	return isAutoYear ? text.replace( /\{\s*year\s*\}/gi, year ) : text;
};
