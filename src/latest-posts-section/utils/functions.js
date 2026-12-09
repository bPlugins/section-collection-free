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
