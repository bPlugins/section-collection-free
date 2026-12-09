/**
 * Dashboard "Demos" page.
 *
 * Copied from bpl-tools/Admin/Demos (never edit bpl-tools) and changed so that
 * nothing from another site is framed inside wp-admin (wordpress.org): each
 * card is a plain link that opens the live demo on sectionswp.com in a new tab.
 * The bpl-tools page opens demos in an <iframe> modal instead.
 *
 * Search, category chips and the card look are unchanged (same bpl-tools CSS).
 *
 * @props name     Plugin name shown in the heading (String)
 * @props demoInfo { demos, allInOneLabel?, allInOneLink? } (Object)
 */

import { __, _n, sprintf } from '@wordpress/i18n';
import { createInterpolateElement } from '@wordpress/element';
import { useMemo, useState } from 'react';

import { searchIcon, externalIcon } from '../../../../../../bpl-tools/Admin/utils/icons';
import { safeHref } from '../../../../utils/security';

import '../../../../../../bpl-tools/Admin/Demos/style.scss';

const CATEGORY_COLORS = [
	'#3b82f6', // blue
	'#10b981', // emerald
	'#8b5cf6', // violet
	'#f59e0b', // amber
	'#ec4899', // pink
	'#06b6d4', // cyan
	'#f43f5e', // rose
	'#14b8a6', // teal
];

const Demos = ( { name, demoInfo } ) => {
	const { demos = [], allInOneLabel, allInOneLink } = demoInfo || {};

	const [ activeCategory, setActiveCategory ] = useState( 'All' );
	const [ search, setSearch ] = useState( '' );

	const categories = useMemo( () => [
		'All',
		...demos.filter( ( d ) => d.children?.length > 0 || ( d.url && d.url !== '#' ) ).map( ( d ) => d.title ),
	], [ demos ] );

	const categoryAccents = useMemo( () => {
		const map = {};
		categories.filter( ( cat ) => cat !== 'All' ).forEach( ( cat, index ) => {
			map[ cat ] = CATEGORY_COLORS[ index % CATEGORY_COLORS.length ];
		} );
		return map;
	}, [ categories ] );

	const allCards = useMemo( () => {
		const cards = [];
		demos.forEach( ( demo ) => {
			const card = ( data ) => ( {
				...data,
				category: demo.title,
				categoryIcon: demo.icon,
				accent: categoryAccents[ demo.title ],
				searchTarget: `${ data.title.toLowerCase() } ${ demo.title.toLowerCase() }`,
			} );
			if ( demo.children?.length ) {
				demo.children.forEach( ( child ) => cards.push( card( child ) ) );
			} else if ( demo.url && demo.url !== '#' ) {
				cards.push( card( demo ) );
			}
		} );
		return cards;
	}, [ demos, categoryAccents ] );

	const filtered = useMemo( () => {
		const q = search.trim().toLowerCase();
		return allCards.filter( ( card ) => {
			if ( activeCategory !== 'All' && card.category !== activeCategory ) return false;
			if ( q && ! card.searchTarget.includes( q ) ) return false;
			return true;
		} );
	}, [ allCards, activeCategory, search ] );

	// One whole sentence per filter combination. The search term is user input,
	// so it goes in as an element rather than into the parsed string.
	const countText = ( () => {
		const count = filtered.length;
		const inCategory = activeCategory !== 'All';
		const isSearching = !! search.trim();

		if ( inCategory && isSearching ) {
			return sprintf(
				/* translators: 1: Number of demos, 2: Demo category name. <search /> is replaced with the search term. */
				_n( '<strong>%1$d</strong> demo in %2$s matching "<search />"', '<strong>%1$d</strong> demos in %2$s matching "<search />"', count, 'section-collection' ),
				count,
				activeCategory
			);
		}
		if ( inCategory ) {
			return sprintf(
				/* translators: 1: Number of demos, 2: Demo category name. */
				_n( '<strong>%1$d</strong> demo in %2$s', '<strong>%1$d</strong> demos in %2$s', count, 'section-collection' ),
				count,
				activeCategory
			);
		}
		if ( isSearching ) {
			return sprintf(
				/* translators: %d: Number of demos. <search /> is replaced with the search term. */
				_n( '<strong>%d</strong> demo matching "<search />"', '<strong>%d</strong> demos matching "<search />"', count, 'section-collection' ),
				count
			);
		}
		return sprintf(
			/* translators: %d: Number of demos. */
			_n( '<strong>%d</strong> demo', '<strong>%d</strong> demos', count, 'section-collection' ),
			count
		);
	} )();

	return <div className='bPlDashboardDemos'>
		<header className='hero'>
			<span className='eyebrow'>{ __( 'Live Demos', 'section-collection' ) }</span>
			<h1>{ sprintf(
				/* translators: %s: Plugin name. */
				__( 'See %s in action', 'section-collection' ),
				name || 'Section Collection'
			) }</h1>
			<p>{ __( 'Each demo opens on sectionswp.com in a new tab.', 'section-collection' ) }</p>
		</header>

		<div className='toolbar'>
			<div className='search'>
				{ searchIcon }
				<input
					type='text'
					value={ search }
					placeholder={ __( 'Search demos…', 'section-collection' ) }
					aria-label={ __( 'Search demos', 'section-collection' ) }
					onChange={ ( e ) => setSearch( e.target.value ) }
				/>
				{ search && <button className='searchClear' onClick={ () => setSearch( '' ) } aria-label={ __( 'Clear search', 'section-collection' ) }>×</button> }
			</div>

			<div className='chips' role='tablist'>
				{ categories.map( ( cat ) => <button
					key={ cat }
					type='button'
					role='tab'
					aria-selected={ activeCategory === cat }
					className={ `chip ${ activeCategory === cat ? 'isActive' : '' }` }
					style={ cat !== 'All' ? { '--accent': categoryAccents[ cat ] } : undefined }
					onClick={ () => setActiveCategory( cat ) }
				>
					<span className='chipDot' />
					{ 'All' === cat ? __( 'All', 'section-collection' ) : cat }
				</button> ) }
			</div>
		</div>

		<p className='count'>
			{ createInterpolateElement( countText, { strong: <strong />, search: <>{ search }</> } ) }
		</p>

		{ filtered.length === 0
			? <div className='empty'>
				{ searchIcon }
				<h3>{ __( 'No demos found', 'section-collection' ) }</h3>
				<p>{ __( 'Try a different search or category.', 'section-collection' ) }</p>
			</div>
			: <div className='grid'>
				{ filtered.map( ( card, i ) => <a
					key={ `${ card.title }-${ i }` }
					className='card'
					href={ safeHref( card.url ) }
					target='_blank'
					rel='noopener noreferrer'
					style={ { ...( card.accent ? { '--accent': card.accent } : {} ), textDecoration: 'none' } }
				>
					{ card.categoryIcon && 'string' !== typeof card.categoryIcon && <div className='cardIcon'>{ card.categoryIcon }</div> }
					<span className='cardCat'>{ card.category }</span>
					<h3 className='cardTitle'>{ card.title }</h3>
					<span className='cardAction'>
						{ __( 'Open demo', 'section-collection' ) }
						{ externalIcon }
						<span className='screen-reader-text'>{ __( '(opens in a new tab)', 'section-collection' ) }</span>
					</span>
				</a> ) }
			</div>
		}

		{ allInOneLink && <p style={ { textAlign: 'center', marginTop: 24 } }>
			<a className='button button-primary' href={ safeHref( allInOneLink ) } target='_blank' rel='noopener noreferrer'>
				{ allInOneLabel || __( 'See all demos', 'section-collection' ) }
				<span className='screen-reader-text'>{ __( '(opens in a new tab)', 'section-collection' ) }</span>
			</a>
		</p> }
	</div>;
};

export default Demos;
