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
 */
export const genId = ( prefix = 'item' ) =>
	`${ prefix }-${ Date.now() }-${ Math.floor( Math.random() * 10000 ) }`;

/**
 * Sanitise a href value — block javascript: protocol URLs.
 */
// Shared link check (src/utils/security.js): only http, https, mailto, tel or relative links;
// javascript:, data: and the like (also with hidden tabs or newlines) become '#'.
export { safeHref } from '../../utils/security';

/**
 * Split a comma-separated tags string into a trimmed array.
 */
export const parseTags = ( tagsStr ) => {
	if ( ! tagsStr ) return [];
	return tagsStr
		.split( ',' )
		.map( ( t ) => t.trim() )
		.filter( Boolean );
};

/**
 * Derive unique category values from the projects array.
 */
export const deriveCategories = ( projects ) => {
	const seen = new Set();
	const cats = [];
	projects.forEach( ( p ) => {
		const cat = ( p.category || '' ).trim();
		if ( cat && ! seen.has( cat ) ) {
			seen.add( cat );
			cats.push( cat );
		}
	} );
	return cats;
};
