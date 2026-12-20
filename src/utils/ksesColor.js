/**
 * 2.1.3: rgb()/rgba() colours as hex (#rrggbb, or #rrggbbaa when transparent).
 *
 * WordPress removes CSS declarations that use rgb()/rgba() from saved HTML when the user lacks
 * the unfiltered_html capability (Author, Contributor, Editor on multisite). Static blocks that
 * saved such colours then showed "unexpected or invalid content" after that user saved. Hex
 * colours are kept and look the same. Any other value is returned unchanged.
 *
 * @param {*} value A CSS colour.
 * @return {*} The hex colour, or the value as it was.
 */
export const toHex = ( value ) => {
	const m = String( value ?? '' ).trim().match( /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+)(%?))?\s*\)$/i );
	if ( ! m ) {
		return value;
	}
	const hex = ( n ) => Math.max( 0, Math.min( 255, Math.round( n ) ) ).toString( 16 ).padStart( 2, '0' );
	let out = '#' + hex( +m[ 1 ] ) + hex( +m[ 2 ] ) + hex( +m[ 3 ] );
	if ( undefined !== m[ 4 ] ) {
		const a = m[ 5 ] ? +m[ 4 ] / 100 : +m[ 4 ];
		if ( a < 1 ) {
			out += hex( a * 255 );
		}
	}
	return out;
};
