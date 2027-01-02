// Keeps the look of sections that were saved before 2.1.6.
//
// Up to 2.1.5 the plugin was built with bpl-tools 2.3.1. The newer library prints some saved values that
// 2.3.1 left out: a line height, letter spacing or corner radius of 0, a border thinner than 1px, and text
// sizes such as clamp(…) or "12pt". Many sections have such a value in their defaults (line height 0 puts
// the lines of a text on top of each other), so a page would look different after the update.
// Each helper gives the value back the way 2.3.1 read it. The saved post is never changed.

const none = ( value ) => ( 0 === value ? '' : value );

// 2.3.1 knew these units only, and a plain number.
const OLD_UNITS = [ 'px', 'em', 'rem', '%', 'vh', 'vw' ];
const oldSize = ( size ) => ( 'string' === typeof size && ! OLD_UNITS.some( ( unit ) => size.endsWith( unit ) ) ? '' : size );

export const oldTypo = ( typo ) => {
	if ( ! typo || 'object' !== typeof typo ) {
		return typo;
	}
	const { fontSize, fontWeight, lineHeight, letterSpace } = typo;
	const out = { ...typo, fontWeight: none( fontWeight ), lineHeight: none( lineHeight ), letterSpace: none( letterSpace ) };

	if ( fontSize && 'object' === typeof fontSize && ! Array.isArray( fontSize ) ) {
		out.fontSize = Object.fromEntries( Object.entries( fontSize ).map( ( [ device, size ] ) => [ device, oldSize( size ) ] ) );
	} else if ( undefined !== fontSize ) {
		out.fontSize = oldSize( fontSize );
	}
	return out;
};

export const oldBorder = ( border ) => {
	if ( ! border || 'object' !== typeof border ) {
		return border;
	}
	const { width, radius } = border;
	return { ...border, width: 0 === parseInt( width ) ? '' : width, radius: none( radius ) };
};

export const oldSeparator = ( separator ) => {
	if ( ! separator || 'object' !== typeof separator ) {
		return separator;
	}
	const { width, height } = separator;
	return { ...separator, width: none( width ), height: 0 === parseInt( height ) ? 0 : height };
};
