import { useMemo } from 'react';
import { __ } from '@wordpress/i18n';
import { Spinner } from '@wordpress/components';

import { debounce } from '../../../../../bpl-tools/utils/functions';
import { searchIcon } from '../utils/icons';

const Sidebar = ( { main, mainLoading, setTemplates, type, category, setCategory, access, setAccess, setPageNumber, setSearch } ) => {
	const handleSearch = useMemo(
		() =>
			debounce( ( sq ) => {
				setSearch( sq );
				setPageNumber( 1 );
				setTemplates( [] );
			}, 500 ),
		[]
	);

	const { 'patterns-category': patternsCats = [], 'pages-category': pagesCats = [] } = main || {};
	const cats = 'pages' === type ? pagesCats : patternsCats;

	// Counts from the taxonomy. `free` isn't a real term — it's "not pro" — so
	// freeCount is derived: total of the type minus the pro count.
	const typeTotal = ( main?.type || [] ).find( ( t ) => t.name === type )?.count;
	const proCount = ( cats || [] ).find( ( c ) => c.name === 'pro' )?.count ?? 0;
	const freeCount = Number.isFinite( typeTotal ) ? typeTotal - proCount : undefined;

	// "All Templates" reflects the active access filter.
	const allCount = 'pro' === access ? proCount : 'free' === access ? freeCount : typeTotal;

	// Content categories (`pro`/`free` live in the access filter instead).
	const contentCats = [
		{ label: __( 'All Templates', 'section-collection' ), name: 'all', count: allCount },
		...( cats || [] ).filter( ( c ) => 'free' !== c.name && 'pro' !== c.name ),
	];

	// Access filter (All / Free / Pro) — combines with any category.
	const accessFilters = [
		{ name: 'all', label: __( 'All', 'section-collection' ) },
		{ name: 'free', label: __( 'Free', 'section-collection' ) },
		{ name: 'pro', label: __( 'Pro', 'section-collection' ) },
	];

	const pickCategory = ( name ) => {
		setCategory( name );
		setPageNumber( 1 );
		setTemplates( [] );
	};

	const toggleAccess = ( name ) => {
		const next = access === name ? 'all' : name;
		setAccess( next );
		// The server query only changes when entering/leaving "pro" with no
		// content category active — refetch from page 1 in that case.
		if ( 'all' === category && ( 'pro' === access ) !== ( 'pro' === next ) ) {
			setPageNumber( 1 );
			setTemplates( [] );
		}
	};

	const renderCount = ( count ) =>
		Number.isFinite( count ) ? <span className="scTLCount">{ count }</span> : null;

	return (
		<aside className="scTLSidebar">
			<div className="scTLSearch">
				{ searchIcon }
				<input
					type="text"
					placeholder={ __( 'Search templates…', 'section-collection' ) }
					onChange={ ( e ) => handleSearch( e.target.value ) }
				/>
			</div>

			{ /* Free / Pro filter — combines with the selected category */ }
			<div className="scTLAccess">
				{ accessFilters.map( ( { name, label } ) => (
					<button
						key={ name }
						type="button"
						className={ `scTLAccessBtn is-${ name } ${ access === name ? 'isActive' : '' }` }
						onClick={ () => toggleAccess( name ) }
						aria-pressed={ access === name }
					>
						<span className="scTLTick" aria-hidden="true" />
						<span>{ label }</span>
					</button>
				) ) }
			</div>

			<div className="scTLCatHeading">{ __( 'Categories', 'section-collection' ) }</div>

			<div className="scTLCategories">
				{ mainLoading ? (
					<div className="scTLCenter">
						<Spinner />
					</div>
				) : (
					contentCats.map( ( { name, label, count }, i ) => (
						<button
							key={ i }
							type="button"
							className={ `scTLCategory ${ name === category ? 'isActive' : '' }` }
							onClick={ () => pickCategory( name ) }
						>
							<span className="scTLCatLabel" dangerouslySetInnerHTML={ { __html: label } } />
							{ /* All Templates reflects the filter; per-category exact counts
							     aren't knowable under a Free/Pro filter, so show them only
							     when no access filter is active. */ }
							{ ( 'all' === name || 'all' === access ) && renderCount( name === 'all' ? allCount : count ) }
						</button>
					) )
				) }
			</div>
		</aside>
	);
};

export default Sidebar;
