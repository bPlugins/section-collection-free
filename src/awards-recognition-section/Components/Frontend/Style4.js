// Style 4 — Tabbed by Category (ARIA tablist)
// Groups awards by the `category` field.
// Full ARIA: role="tablist", role="tab" + aria-selected + aria-controls,
// role="tabpanel" + aria-labelledby + id.
// Left/Right arrow keyboard navigation (wraps).
import { __ } from '@wordpress/i18n';
import { useState, useRef, useCallback } from '@wordpress/element';
import SectionHeader from '../Common/SectionHeader';
import AwardCard from '../Common/AwardCard';

/**
 * Derive unique, ordered categories from the awards array.
 */
const deriveCategories = ( awards ) => {
	const seen = new Set();
	const cats = [];
	awards.forEach( ( a ) => {
		const cat = ( a.category || '' ).trim();
		if ( cat && ! seen.has( cat ) ) {
			seen.add( cat );
			cats.push( cat );
		}
	} );
	return cats;
};

const Style4 = ( { attributes } ) => {
	const { awards = [], elements } = attributes;

	const categories = deriveCategories( awards );
	const [ activeIdx, setActiveIdx ] = useState( 0 );
	const tabRefs = useRef( [] );

	// Left/Right arrow keyboard navigation (wraps around).
	const handleKeyDown = useCallback( ( e ) => {
		if ( e.key === 'ArrowRight' ) {
			e.preventDefault();
			const next = ( activeIdx + 1 ) % categories.length;
			setActiveIdx( next );
			tabRefs.current[ next ]?.focus();
		} else if ( e.key === 'ArrowLeft' ) {
			e.preventDefault();
			const prev = ( activeIdx - 1 + categories.length ) % categories.length;
			setActiveIdx( prev );
			tabRefs.current[ prev ]?.focus();
		} else if ( e.key === 'Home' ) {
			e.preventDefault();
			setActiveIdx( 0 );
			tabRefs.current[ 0 ]?.focus();
		} else if ( e.key === 'End' ) {
			e.preventDefault();
			const last = categories.length - 1;
			setActiveIdx( last );
			tabRefs.current[ last ]?.focus();
		}
	}, [ activeIdx, categories.length ] );

	if ( categories.length === 0 ) {
		return (
			<section className="bpsc-ars-section bpsc-ars-style-4">
				<div className="bpsc-ars-container">
					<SectionHeader attributes={ attributes } extraClass="bpsc-ars-header--center" />
					<p className="bpsc-ars-empty">{ __( 'Add awards with category labels to display tabs.', 'section-collection' ) }</p>
				</div>
			</section>
		);
	}

	return (
		<section className="bpsc-ars-section bpsc-ars-style-4">
			<div className="bpsc-ars-container">
				<SectionHeader attributes={ attributes } extraClass="bpsc-ars-header--center" />

				{ /* ARIA tablist */ }
				<div
					className="bpsc-ars-s4-tablist"
					role="tablist"
					aria-label={ __( 'Award categories', 'section-collection' ) }
					onKeyDown={ handleKeyDown }
				>
					{ categories.map( ( cat, idx ) => {
						const tabId = `bpsc-ars-tab-${ idx }`;
						const panelId = `bpsc-ars-panel-${ idx }`;
						const isActive = idx === activeIdx;

						return (
							<button
								key={ cat }
								type="button"
								id={ tabId }
								role="tab"
								aria-selected={ isActive }
								aria-controls={ panelId }
								tabIndex={ isActive ? 0 : -1 }
								className={ `bpsc-ars-s4-tab ${ isActive ? 'is-active' : '' }` }
								ref={ ( el ) => { tabRefs.current[ idx ] = el; } }
								onClick={ () => setActiveIdx( idx ) }
							>
								{ cat }
							</button>
						);
					} ) }
				</div>

				{ /* ARIA tabpanels */ }
				{ categories.map( ( cat, idx ) => {
					const tabId = `bpsc-ars-tab-${ idx }`;
					const panelId = `bpsc-ars-panel-${ idx }`;
					const isActive = idx === activeIdx;

					const panelAwards = awards.filter(
						( a ) => ( a.category || '' ).trim() === cat
					);

					return (
						<div
							key={ cat }
							id={ panelId }
							role="tabpanel"
							aria-labelledby={ tabId }
							className={ `bpsc-ars-s4-panel ${ isActive ? 'is-active' : '' }` }
							hidden={ ! isActive }
						>
							{ panelAwards.length > 0 ? (
								<div className="bpsc-ars-grid bpsc-ars-s4-grid">
									{ panelAwards.map( ( item ) => (
										<AwardCard
											key={ item.id }
											item={ item }
											elements={ elements }
											extraClass="bpsc-ars-s4-card"
										/>
									) ) }
								</div>
							) : (
								<p className="bpsc-ars-empty">
									{ __( 'No awards in this category yet.', 'section-collection' ) }
								</p>
							) }
						</div>
					);
				} ) }
			</div>
		</section>
	);
};

export default Style4;
