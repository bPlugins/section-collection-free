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
 * Resolve the best matching result for a set of quiz answers.
 *
 * Iterates results in order. The first result whose every condition
 * matches the answers map is returned. A result with no conditions
 * (conditions: []) acts as the default/fallback.
 *
 * @param {Array}  results - Array of result objects from content.results.
 * @param {Object} answers - Map of { questionId: choiceValue }.
 * @return {Object|null} The matched result, or null if none found.
 */
export const resolveResult = ( results = [], answers = {} ) => {
	let fallback = null;

	for ( const result of results ) {
		const conditions = result.conditions || [];

		// No conditions = default/fallback; keep it but don't return early.
		if ( conditions.length === 0 ) {
			if ( ! fallback ) {
				fallback = result;
			}
			continue;
		}

		// All conditions must match.
		const allMatch = conditions.every(
			( cond ) => answers[ cond.questionId ] === cond.value
		);

		if ( allMatch ) {
			return result;
		}
	}

	return fallback;
};
