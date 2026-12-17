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
	`${ prefix }_${ Date.now() }_${ Math.floor( Math.random() * 10000 ) }`;

/**
 * Sanitise a href value - block javascript: protocol URLs.
 */
// Shared link check (src/utils/security.js): only http, https, mailto, tel or relative links;
// javascript:, data: and the like (also with hidden tabs or newlines) become '#'.
export { safeHref } from '../../utils/security';

/**
 * Build a variables map from current input values.
 * Clamps values to [min, max] and coerces non-finite to defaultValue.
 *
 * @param {Array}  inputs       - Block inputs attribute array.
 * @param {Object} inputValues  - Current { [inputId]: rawValue } state map.
 * @returns {Object} { [inputId]: number }
 */
export const buildVariableMap = ( inputs, inputValues ) => {
	const vars = {};
	( inputs || [] ).forEach( ( inp ) => {
		let raw = inputValues[ inp.id ];
		if ( raw === undefined || raw === '' ) {
			raw = inp.defaultValue;
		}
		let num = Number( raw );
		if ( ! Number.isFinite( num ) ) {
			num = Number( inp.defaultValue ) || 0;
		}
		const min = Number( inp.min );
		const max = Number( inp.max );
		if ( Number.isFinite( min ) ) num = Math.max( min, num );
		if ( Number.isFinite( max ) ) num = Math.min( max, num );
		vars[ inp.id ] = num;
	} );
	return vars;
};

/**
 * Build the initial input values state from the inputs array defaults.
 *
 * @param {Array} inputs
 * @returns {Object} { [inputId]: number }
 */
export const buildInitialValues = ( inputs ) => {
	const values = {};
	( inputs || [] ).forEach( ( inp ) => {
		values[ inp.id ] = Number( inp.defaultValue ) || 0;
	} );
	return values;
};
