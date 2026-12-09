import { useSelect } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';
import { dateI18n, getSettings } from '@wordpress/date';

const toText = ( html ) => {
	if ( ! html ) return '';
	const doc = new window.DOMParser().parseFromString( String( html ), 'text/html' );
	return ( doc.body.textContent || '' ).replace( /\s+/g, ' ' ).trim();
};

/** Same as wp_trim_words(): first N words, then an ellipsis when cut. */
const trimWords = ( text, n ) => {
	const words = text.split( ' ' ).filter( Boolean );
	return words.length > n ? words.slice( 0, n ).join( ' ' ) + '…' : words.join( ' ' );
};

const IMAGE_SIZES = [ 'medium', 'medium_large', 'large', 'full' ];

/** Pick the requested size from an embedded media object, falling back to the source file. */
const imageUrl = ( media, size ) => {
	if ( ! media ) return '';
	const sizes = media.media_details?.sizes || {};
	const key = IMAGE_SIZES.includes( size ) ? size : 'medium_large';
	return sizes[ key ]?.source_url || sizes.large?.source_url || media.source_url || '';
};

/**
 * Fetch the posts the block will show and normalise them to what PostsGrid needs.
 * The REST API cannot order by comment count or at random, so those two fall
 * back to date in the editor preview only (the front end honours them).
 *
 * @param {Object} attributes Block attributes.
 * @return {{posts: Array, isLoading: boolean}} Normalised posts and loading flag.
 */
export const usePosts = ( attributes ) => {
	const { query, layout, content } = attributes;
	const count = Math.max( 1, Math.min( 24, parseInt( query?.count, 10 ) || 6 ) );
	const orderBy = [ 'date', 'modified', 'title' ].includes( query?.orderBy ) ? query.orderBy : 'date';
	const order = 'asc' === query?.order ? 'asc' : 'desc';

	const { records, isLoading, currentId, currentType } = useSelect(
		( select ) => {
			const editor = select( 'core/editor' );
			const type = editor?.getCurrentPostType?.();
			const id = editor?.getCurrentPostId?.();
			// Mirror the front end: a post never lists itself.
			const args = { per_page: count, orderby: orderBy, order, status: 'publish', _embed: 'wp:featuredmedia,wp:term,author,replies' };
			if ( 'post' === type && id ) args.exclude = [ id ];
			return {
				records: select( coreStore ).getEntityRecords( 'postType', 'post', args ),
				isLoading: select( coreStore ).isResolving( 'getEntityRecords', [ 'postType', 'post', args ] ),
				currentId: id,
				currentType: type,
			};
		},
		[ count, orderBy, order ]
	);

	const words = Math.max( 5, Math.min( 60, parseInt( content?.excerptWords, 10 ) || 18 ) );
	const format = content?.dateFormat || getSettings().formats.date;

	const posts = ( records || [] )
		.filter( ( p ) => ! p.content?.protected && ! p.excerpt?.protected && ! ( 'post' === currentType && p.id === currentId ) )
		.map( ( p ) => {
			const embedded = p._embedded || {};
			const terms = ( embedded[ 'wp:term' ] || [] )[ 0 ] || [];
			const cat = terms.find( ( t ) => 'category' === t.taxonomy ) || null;
			const source = toText( p.excerpt?.rendered ) || toText( p.content?.rendered );
			const body = toText( p.content?.rendered );
			return {
				id: p.id,
				link: p.link,
				title: toText( p.title?.rendered ) || '',
				img: imageUrl( ( embedded[ 'wp:featuredmedia' ] || [] )[ 0 ], layout?.imageSize ),
				cat: cat ? { name: toText( cat.name ), link: cat.link } : null,
				author: ( embedded.author || [] )[ 0 ]?.name || '',
				// date_gmt + 'Z' is an absolute time, so dateI18n() shows it in the site timezone like get_the_date().
				dateIso: p.date_gmt ? p.date_gmt + 'Z' : p.date,
				dateText: dateI18n( format, p.date_gmt ? p.date_gmt + 'Z' : p.date ),
				minutes: Math.max( 1, Math.ceil( body.split( ' ' ).filter( Boolean ).length / 200 ) ),
				// Only the embedded replies are counted: an approximation of get_comments_number().
				comments: ( embedded.replies || [] )[ 0 ]?.length || 0,
				excerpt: trimWords( source, words ),
				// Raw (unrendered) fields for the editor's quick-edit form (core-data fetches with context=edit).
				raw: {
					title: p.title?.raw,
					excerpt: p.excerpt?.raw,
					categories: p.categories || [],
					featuredMedia: p.featured_media || 0,
					status: p.status,
					content: p.content?.raw,
					modified: p.modified,
				},
			};
		} );

	return { posts, isLoading: isLoading || null === records };
};
