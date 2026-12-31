// 2.0.15: several sections (Pricing Table, Info List …) imported RichText from @wordpress/block-editor and useSelect from @wordpress/data,
// so every visitor's page loaded the whole block editor (heavier pages and a page error). This stand-in keeps the
// same API: in the editor it uses WordPress's own RichText (always loaded there); on the page RichText.Content
// prints the saved text after removing anything unsafe — no editor code is loaded for visitors.

const ALLOWED_TAGS = new Set( [ 'b', 'strong', 'i', 'em', 'u', 's', 'del', 'mark', 'span', 'a', 'br', 'sub', 'sup', 'code', 'small', 'kbd' ] );
const ALLOWED_ATTRS = new Set( [ 'class', 'style', 'href', 'target', 'rel', 'title' ] );

// Browsers ignore spaces, tabs and other control characters inside "javascript:", so drop them before the check.
// eslint-disable-next-line no-control-regex
const isScriptUrl = ( url ) => /^(javascript|data|vbscript):/i.test( String( url ).replace( /[\u0000-\u0020\u007f-\u009f]/g, '' ) );

export const clean = ( html ) => {
	if ( ! html ) return '';
	if ( 'undefined' === typeof window || ! window.DOMParser ) return '';
	const doc = new window.DOMParser().parseFromString( `<div>${ html }</div>`, 'text/html' );
	const root = doc.body.firstChild;
	[ ...root.querySelectorAll( '*' ) ].forEach( ( node ) => {
		if ( ! ALLOWED_TAGS.has( node.tagName.toLowerCase() ) ) {
			node.replaceWith( ...node.childNodes ); // keep the text, drop the tag
			return;
		}
		[ ...node.attributes ].forEach( ( a ) => {
			const name = a.name.toLowerCase();
			if ( ! ALLOWED_ATTRS.has( name ) || ( name === 'href' && isScriptUrl( a.value ) ) || ( name === 'style' && /url\(|expression/i.test( a.value ) ) ) {
				node.removeAttribute( a.name );
			}
		} );
	} );
	return root.innerHTML;
};

// true inside the block editor (the editor store exists), false on the public page
export const inEditor = () => {
	try {
		return !! ( 'undefined' !== typeof window && window.wp?.data?.select?.( 'core/editor' ) );
	} catch ( e ) {
		return false;
	}
};

const RichText = ( props ) => {
	const Editable = 'undefined' !== typeof window ? window.wp?.blockEditor?.RichText : null;
	return Editable ? <Editable { ...props } /> : <RichText.Content tagName={ props.tagName } className={ props.className } value={ props.value } />;
};

RichText.Content = ( { tagName: Tag = 'div', className, value, style } ) =>
	value ? <Tag className={ className } style={ style } dangerouslySetInnerHTML={ { __html: clean( String( value ) ) } } /> : null;

export default RichText;
