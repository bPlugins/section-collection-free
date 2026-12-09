import { produce } from 'immer';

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
 * Pad a number to 2 digits.
 *
 * @param {number} num
 * @return {string}
 */
export const padUnit = ( num ) => {
	const str = String( Math.max( 0, Math.floor( num ) ) );
	return str.length >= 2 ? str : '0' + str;
};

/**
 * Break total seconds into hours / minutes / seconds.
 *
 * @param {number} totalSeconds
 * @return {{ hours: number, minutes: number, seconds: number }}
 */
export const breakSeconds = ( totalSeconds ) => {
	const s       = Math.max( 0, Math.floor( totalSeconds ) );
	const hours   = Math.floor( s / 3600 );
	const minutes = Math.floor( ( s % 3600 ) / 60 );
	const seconds = s % 60;
	return { hours, minutes, seconds };
};
