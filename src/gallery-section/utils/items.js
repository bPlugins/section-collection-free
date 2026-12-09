/**
 * Gallery items helpers shared by the editor preview and the settings.
 *
 * An item is { id, url, width, height, alt, caption, category, link }:
 * - id > 0   → a Media Library image (render.php rebuilds its URLs, srcset and size);
 * - url only → an image by URL (the default photos, or a pasted link).
 * width / height give the image's shape (masonry, justified); they are measured
 * in the editor whenever an image is chosen.
 */

/** Display URL for an item in the editor. */
export const itemSrc = ( item ) => ( item?.url ? item.url : '' );

/** Width / height ratio (fallback 4:3). Twin of bpsc_gl_ratio() in render.php. */
export const itemRatio = ( item ) => {
	const w = parseFloat( item?.width );
	const h = parseFloat( item?.height );
	if ( w > 0 && h > 0 ) {
		return Math.max( 0.25, Math.min( 4, w / h ) );
	}
	return 4 / 3;
};

/** Category slug. Twin of sanitize_title() for plain words (good enough for matching in the editor). */
export const slugify = ( s ) =>
	String( s || '' )
		.toLowerCase()
		.normalize( 'NFKD' )
		.replace( /[̀-ͯ]/g, '' )
		.replace( /[^a-z0-9]+/g, '-' )
		.replace( /^-+|-+$/g, '' );

/** "Nature, Travel" → [ { slug, label } ] (unique, in order). */
export const itemCats = ( item ) => {
	const seen = new Set();
	return String( item?.category || '' )
		.split( ',' )
		.map( ( s ) => s.trim() )
		.filter( Boolean )
		.map( ( label ) => ( { slug: slugify( label ), label } ) )
		.filter( ( c ) => c.slug && ! seen.has( c.slug ) && seen.add( c.slug ) );
};

/** All categories of the gallery, in the order they first appear. */
export const galleryCats = ( items ) => {
	const seen = new Map();
	( items || [] ).forEach( ( item ) => itemCats( item ).forEach( ( c ) => ! seen.has( c.slug ) && seen.set( c.slug, c.label ) ) );
	return [ ...seen ].map( ( [ slug, label ] ) => ( { slug, label } ) );
};

/** Natural size of an image URL → Promise<{ width, height }> ({ 0, 0 } when it cannot load). */
export const measureImage = ( url ) =>
	new Promise( ( resolve ) => {
		if ( ! url ) {
			resolve( { width: 0, height: 0 } );
			return;
		}
		const img = new window.Image();
		img.onload = () => resolve( { width: img.naturalWidth, height: img.naturalHeight } );
		img.onerror = () => resolve( { width: 0, height: 0 } );
		img.src = url;
	} );
