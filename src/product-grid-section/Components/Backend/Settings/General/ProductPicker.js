import { useEffect, useState } from '@wordpress/element';
import { Button, Spinner, TextControl } from '@wordpress/components';
import apiFetch from '@wordpress/api-fetch';
import { __, sprintf } from '@wordpress/i18n';
import { toText } from '../../../../utils/products';

const MAX = 24;

/** One product line: thumbnail, name, price and the action buttons. */
const Row = ( { product, children } ) => (
	<li className="bpsc-pg-picker-row">
		{ product.images?.[ 0 ]?.thumbnail ? <img className="bpsc-pg-picker-thumb" src={ product.images[ 0 ].thumbnail } alt="" /> : <span className="bpsc-pg-picker-thumb" /> }
		<span className="bpsc-pg-picker-name">
			{ toText( product.name ) }
			{ product.price_html && <span className="bpsc-pg-picker-price" dangerouslySetInnerHTML={ { __html: product.price_html } } /> }
		</span>
		<span className="bpsc-pg-picker-actions">{ children }</span>
	</li>
);

/**
 * Search the store and pick products for the "Hand-picked products" source.
 * Writes `query.productIds` (max 24). The selected list can be re-ordered.
 *
 * @param {Object}   props          Component props.
 * @param {number[]} props.value    Picked product IDs.
 * @param {Function} props.onChange Receives the new ID list.
 */
const ProductPicker = ( { value = [], onChange } ) => {
	const [ term, setTerm ] = useState( '' );
	const [ results, setResults ] = useState( [] );
	const [ searching, setSearching ] = useState( false );
	const [ picked, setPicked ] = useState( {} );

	const ids = ( value || [] ).map( Number ).filter( Boolean );
	const idsKey = ids.join( ',' );

	// Details (name, thumbnail, price) of the products already picked.
	useEffect( () => {
		const missing = ids.filter( ( id ) => ! picked[ id ] );
		if ( ! missing.length ) return undefined;
		let cancelled = false;
		apiFetch( { path: `/wc/store/v1/products?include=${ missing.join( ',' ) }&per_page=${ MAX }&catalog_visibility=any` } )
			.then( ( rows ) => {
				if ( cancelled || ! Array.isArray( rows ) ) return;
				setPicked( ( prev ) => {
					const next = { ...prev };
					rows.forEach( ( r ) => {
						next[ r.id ] = r;
					} );
					return next;
				} );
			} )
			.catch( () => {} );
		return () => {
			cancelled = true;
		};
	}, [ idsKey ] );

	// Debounced search: one request 350 ms after the last keystroke.
	useEffect( () => {
		const q = term.trim();
		if ( ! q ) {
			setResults( [] );
			setSearching( false );
			return undefined;
		}
		setSearching( true );
		let cancelled = false;
		const timer = setTimeout( () => {
			apiFetch( { path: `/wc/store/v1/products?search=${ encodeURIComponent( q ) }&per_page=10&catalog_visibility=catalog` } )
				.then( ( rows ) => ! cancelled && setResults( Array.isArray( rows ) ? rows : [] ) )
				.catch( () => ! cancelled && setResults( [] ) )
				.finally( () => ! cancelled && setSearching( false ) );
		}, 350 );
		return () => {
			cancelled = true;
			clearTimeout( timer );
		};
	}, [ term ] );

	const onSearch = ( q ) => setTerm( q );

	const add = ( product ) => {
		setPicked( ( prev ) => ( { ...prev, [ product.id ]: product } ) );
		onChange( [ ...ids, product.id ].slice( 0, MAX ) );
	};
	const remove = ( id ) => onChange( ids.filter( ( x ) => x !== id ) );
	const move = ( index, dir ) => {
		const next = [ ...ids ];
		const to = index + dir;
		if ( to < 0 || to >= next.length ) return;
		[ next[ index ], next[ to ] ] = [ next[ to ], next[ index ] ];
		onChange( next );
	};

	return (
		<div className="bpsc-pg-picker">
			<TextControl
				label={ __( 'Search products', 'section-collection' ) }
				value={ term }
				onChange={ onSearch }
				placeholder={ __( 'Type a product name…', 'section-collection' ) }
				__nextHasNoMarginBottom
			/>
			{ searching && <Spinner /> }
			{ ! searching && term.trim() && ! results.length && <p className="bpsc-pg-help">{ __( 'No products found.', 'section-collection' ) }</p> }
			{ results.length > 0 && (
				<ul className="bpsc-pg-picker-list">
					{ results.map( ( product ) => (
						<Row key={ product.id } product={ product }>
							<Button variant="secondary" size="small" disabled={ ids.includes( product.id ) || ids.length >= MAX } onClick={ () => add( product ) }>
								{ ids.includes( product.id ) ? __( 'Added', 'section-collection' ) : __( 'Add', 'section-collection' ) }
							</Button>
						</Row>
					) ) }
				</ul>
			) }

			<p className="bpsc-pg-picker-title">{ sprintf( /* translators: 1: picked products, 2: maximum. */ __( 'Selected products (%1$d of %2$d)', 'section-collection' ), ids.length, MAX ) }</p>
			{ ! ids.length && <p className="bpsc-pg-help">{ __( 'No products picked yet. Search above and press Add.', 'section-collection' ) }</p> }
			{ ids.length > 0 && (
				<ul className="bpsc-pg-picker-list">
					{ ids.map( ( id, index ) => (
						<Row key={ id } product={ picked[ id ] || { id, name: `#${ id }` } }>
							<Button icon="arrow-up-alt2" size="small" label={ __( 'Move up', 'section-collection' ) } disabled={ 0 === index } onClick={ () => move( index, -1 ) } />
							<Button icon="arrow-down-alt2" size="small" label={ __( 'Move down', 'section-collection' ) } disabled={ index === ids.length - 1 } onClick={ () => move( index, 1 ) } />
							<Button icon="no-alt" size="small" isDestructive label={ __( 'Remove', 'section-collection' ) } onClick={ () => remove( id ) } />
						</Row>
					) ) }
				</ul>
			) }
		</div>
	);
};

export default ProductPicker;
