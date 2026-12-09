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
export const safeHref = ( url ) => {
	if ( ! url ) return '#';
	const trimmed = url.trim().toLowerCase();
	if ( trimmed.startsWith( 'javascript:' ) ) return '#';
	return url;
};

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
