/**
 * WP.org STD-4 (2.1.4): makes the texts of the dashboard's JSON files translatable.
 *
 * proBlocks.json (section names and descriptions) and product.json (plan and feature
 * names) stay plain data, so they can still be refreshed by a script. While building,
 * the file becomes a module in which every "title" and "description" is a literal
 * __( '…', 'section-collection' ), which wp i18n make-pot finds in build/.
 */
const TEXT_KEYS = [ 'title', 'description' ];

module.exports = function ( source ) {
	const toCode = ( value, key ) => {
		if ( Array.isArray( value ) ) {
			return `[${ value.map( ( v ) => toCode( v, '' ) ).join( ',' ) }]`;
		}
		if ( value && 'object' === typeof value ) {
			return `{${ Object.entries( value ).map( ( [ k, v ] ) => `${ JSON.stringify( k ) }:${ toCode( v, k ) }` ).join( ',' ) }}`;
		}
		if ( 'string' === typeof value && value.trim() && TEXT_KEYS.includes( key ) ) {
			return `__(${ JSON.stringify( value ) }, "section-collection")`;
		}
		return JSON.stringify( value );
	};
	return `import { __ } from '@wordpress/i18n';\nexport default ${ toCode( JSON.parse( source ), '' ) };\n`;
};
