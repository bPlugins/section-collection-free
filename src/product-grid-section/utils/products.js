import { useEffect, useState } from '@wordpress/element';
import { useSelect } from '@wordpress/data';
import apiFetch from '@wordpress/api-fetch';

/** Plain text from an HTML string. */
export const toText = ( html ) => {
	if ( ! html ) return '';
	const doc = new window.DOMParser().parseFromString( String( html ), 'text/html' );
	return ( doc.body.textContent || '' ).replace( /\s+/g, ' ' ).trim();
};

/** Same as wp_trim_words(): first N words, then an ellipsis when cut. */
export const trimWords = ( text, n ) => {
	const words = text.split( ' ' ).filter( Boolean );
	return words.length > n ? words.slice( 0, n ).join( ' ' ) + '…' : words.join( ' ' );
};

/** Store API money (minor units) -> formatted string, used only when price_html is missing. */
const money = ( amount, prices ) => {
	const minor = parseInt( prices?.currency_minor_unit ?? 2, 10 );
	const value = ( parseInt( amount, 10 ) || 0 ) / Math.pow( 10, minor );
	const [ whole, frac ] = value.toFixed( minor ).split( '.' );
	const grouped = whole.replace( /\B(?=(\d{3})+(?!\d))/g, prices?.currency_thousand_separator ?? ',' );
	return `${ prices?.currency_prefix ?? '' }${ grouped }${ frac ? ( prices?.currency_decimal_separator ?? '.' ) + frac : '' }${ prices?.currency_suffix ?? '' }`;
};

/** Seeded shuffle so the "Random" preview does not jump on every render. */
const shuffle = ( list, seed ) => {
	let s = seed || 1;
	const rnd = () => {
		s = ( s * 16807 ) % 2147483647;
		return s / 2147483647;
	};
	const out = [ ...list ];
	for ( let i = out.length - 1; i > 0; i-- ) {
		const j = Math.floor( rnd() * ( i + 1 ) );
		[ out[ i ], out[ j ] ] = [ out[ j ], out[ i ] ];
	}
	return out;
};

/** Store API product -> what ProductsGrid needs. */
const normalise = ( p, words ) => {
	const prices = p.prices || {};
	const regular = parseInt( prices.regular_price, 10 ) || 0;
	const current = parseInt( prices.price, 10 ) || 0;
	const simple = [ 'simple', 'external' ].includes( p.type );
	const percent = p.on_sale && simple && regular > 0 && current < regular ? Math.round( ( ( regular - current ) / regular ) * 100 ) : 0;
	const cats = ( p.categories || [] ).filter( ( c ) => 'uncategorized' !== c.slug );
	const images = p.images || [];
	return {
		id: p.id,
		name: toText( p.name ),
		link: p.permalink,
		img: images[ 0 ] || null,
		hoverImg: images[ 1 ] || null,
		cat: cats[ 0 ] ? { name: toText( cats[ 0 ].name ), link: cats[ 0 ].link } : null,
		avg: parseFloat( p.average_rating ) || 0,
		reviews: parseInt( p.review_count, 10 ) || 0,
		onSale: !! p.on_sale,
		percent,
		inStock: false !== p.is_in_stock,
		purchasable: false !== p.is_purchasable && false !== p.is_in_stock,
		type: p.type,
		priceHtml: p.price_html || '',
		priceNow: money( prices.price, prices ),
		priceRegular: money( prices.regular_price, prices ),
		excerpt: trimWords( toText( p.short_description ), words ),
		buttonText: p.add_to_cart?.text || '',
		buttonUrl: p.add_to_cart?.url || p.permalink,
		buttonLabel: p.add_to_cart?.description || '',
	};
};

/**
 * Fetch the products the block will show (WooCommerce Store API) and normalise
 * them. The server render (render.php) is the source of truth; this mirrors its
 * query closely. Random order is shuffled client-side for the preview only.
 *
 * @param {Object} attributes Block attributes.
 * @return {{products: Array, isLoading: boolean, error: boolean, notice: string}} Preview state.
 */
export const useProducts = ( attributes ) => {
	const { query, content } = attributes;
	const source = query?.source || 'latest';
	const count = Math.max( 1, Math.min( 24, parseInt( query?.count, 10 ) || 8 ) );
	const orderBy = query?.orderBy || 'date';
	const order = 'asc' === query?.order ? 'asc' : 'desc';
	const cats = ( query?.categories || [] ).map( Number ).filter( Boolean );
	const ids = ( query?.productIds || [] ).map( Number ).filter( Boolean ).slice( 0, 24 );
	const words = Math.max( 5, Math.min( 40, parseInt( content?.excerptWords, 10 ) || 15 ) );
	const hideOos = !! window.bpscWc?.hideOutOfStock;

	const { type, id } = useSelect( ( select ) => {
		const editor = select( 'core/editor' );
		return { type: editor?.getCurrentPostType?.(), id: editor?.getCurrentPostId?.() };
	}, [] );

	const [ state, setState ] = useState( { products: [], isLoading: true, error: false } );

	let notice = '';
	if ( 'category' === source && ! cats.length ) notice = 'categories';
	if ( 'hand_picked' === source && ! ids.length ) notice = 'products';

	const key = JSON.stringify( [ source, count, orderBy, order, cats, ids, words, hideOos, type, id ] );

	useEffect( () => {
		if ( notice ) {
			setState( { products: [], isLoading: false, error: false } );
			return undefined;
		}
		let cancelled = false;
		const params = new URLSearchParams();
		params.set( 'catalog_visibility', 'catalog' );
		params.set( 'per_page', String( 'hand_picked' === source ? ids.length : count + ( hideOos ? 4 : 0 ) ) );
		if ( 'product' === type && id ) params.set( 'exclude', String( id ) );

		let sort = 'rand' === orderBy ? 'date' : orderBy;
		let dir = order;
		switch ( source ) {
			case 'featured':
				params.set( 'featured', 'true' );
				break;
			case 'on_sale':
				params.set( 'on_sale', 'true' );
				break;
			case 'best_selling':
				sort = 'popularity';
				dir = 'desc';
				break;
			case 'top_rated':
				sort = 'rating';
				dir = 'desc';
				break;
			case 'category':
				params.set( 'category', cats.join( ',' ) );
				params.set( 'category_operator', 'in' );
				break;
			case 'hand_picked':
				params.set( 'include', ids.join( ',' ) );
				sort = 'include';
				dir = 'asc';
				break;
			default:
				break;
		}
		params.set( 'orderby', sort );
		params.set( 'order', dir );

		setState( ( s ) => ( { ...s, isLoading: true } ) );
		const timer = setTimeout( () => {
			apiFetch( { path: `/wc/store/v1/products?${ params.toString() }` } )
				.then( ( rows ) => {
					if ( cancelled ) return;
					let list = Array.isArray( rows ) ? rows : [];
					if ( hideOos ) list = list.filter( ( p ) => p.is_in_stock || p.on_backorder );
					if ( 'rand' === orderBy && ! [ 'best_selling', 'top_rated', 'hand_picked' ].includes( source ) ) list = shuffle( list, 7 );
					// The Store API has no tie-break for equal dates (products created in the same second): order by ID like render.php.
					if ( 'date' === orderBy && ! [ 'best_selling', 'top_rated', 'hand_picked' ].includes( source ) ) {
						list = [ ...list ].sort( ( x, y ) => ( 'asc' === order ? x.id - y.id : y.id - x.id ) );
					}
					if ( 'hand_picked' !== source ) list = list.slice( 0, count );
					setState( { products: list.map( ( p ) => normalise( p, words ) ), isLoading: false, error: false } );
				} )
				.catch( () => {
					if ( ! cancelled ) setState( { products: [], isLoading: false, error: true } );
				} );
		}, 300 );

		return () => {
			cancelled = true;
			clearTimeout( timer );
		};
	}, [ key, notice ] );

	return { ...state, notice };
};
