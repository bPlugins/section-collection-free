// Style 3 — Tabbed by Category
// Full ARIA tablist contract: role="tablist" / role="tab" / role="tabpanel".
// aria-selected, aria-controls, aria-labelledby, tabIndex roving.
// Keyboard navigation: ArrowLeft/ArrowRight + Home/End.
// Card grid rendered inside each tab panel.
import { __ } from '@wordpress/i18n';
import { useState, useRef, useCallback } from '@wordpress/element';
import SectionHeader from '../Common/SectionHeader';
import MenuItemCard from '../Common/MenuItemCard';
import BottomCta from '../Common/BottomCta';
import DietaryLegend from '../Common/DietaryLegend';
import { deriveCategories } from '../../utils/functions';
import { cssColor } from '../../../utils/cssSafe';

const Style3 = ( { attributes } ) => {
	const {
		menuItems = [],
		categories: categoriesOverride = [],
		elements,
		content,
		accentColor,
	} = attributes;

	const accent      = cssColor( accentColor?.color ) || '#f59e0b';
	// Active tab text uses the dish-name colour: the accent alone was unreadable
	// as text for light accents like amber. The accent stays as the underline.
	const nameColor   = attributes?.nameStyle?.color || '#111827';
	const headerAlign = content?.headerAlign || 'center';
	const showLegend  = elements?.isDietaryLegend;

	const allCategories = deriveCategories( menuItems, categoriesOverride );

	// Fallback: if no categories are derived, render everything in one pane
	const tabs = allCategories.length > 0 ? allCategories : [ __( 'Menu', 'section-collection' ) ];

	const [ activeIdx, setActiveIdx ] = useState( 0 );
	const tabRefs = useRef( [] );

	const handleKeyDown = useCallback( ( e ) => {
		if ( e.key === 'ArrowRight' ) {
			e.preventDefault();
			const next = ( activeIdx + 1 ) % tabs.length;
			setActiveIdx( next );
			tabRefs.current[ next ]?.focus();
		} else if ( e.key === 'ArrowLeft' ) {
			e.preventDefault();
			const prev = ( activeIdx - 1 + tabs.length ) % tabs.length;
			setActiveIdx( prev );
			tabRefs.current[ prev ]?.focus();
		} else if ( e.key === 'Home' ) {
			e.preventDefault();
			setActiveIdx( 0 );
			tabRefs.current[ 0 ]?.focus();
		} else if ( e.key === 'End' ) {
			e.preventDefault();
			const last = tabs.length - 1;
			setActiveIdx( last );
			tabRefs.current[ last ]?.focus();
		}
	}, [ activeIdx, tabs.length ] );

	return (
		<section className="bpsc-fm-section bpsc-fm-style-3">
			<div className="bpsc-fm-container">
				<SectionHeader
					attributes={ attributes }
					extraClass={ `bpsc-fm-header--${ headerAlign }` }
				/>

				{ /* Tab list */ }
				<div
					className="bpsc-fm-s3-tabrow"
					role="tablist"
					aria-label={ __( 'Menu categories', 'section-collection' ) }
					onKeyDown={ handleKeyDown }
				>
					{ tabs.map( ( cat, idx ) => {
						const tabId   = `bpsc-fm-s3-tab-${ idx }`;
						const panelId = `bpsc-fm-s3-panel-${ idx }`;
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
								className={ `bpsc-fm-s3-tab ${ isActive ? 'is-active' : '' }` }
								ref={ ( el ) => { tabRefs.current[ idx ] = el; } }
								onClick={ () => setActiveIdx( idx ) }
								style={ isActive
									? { color: nameColor, borderBottomColor: accent }
									: {}
								}
							>
								{ cat }
							</button>
						);
					} ) }
				</div>

				{ /* Tab panels */ }
				{ tabs.map( ( cat, idx ) => {
					const tabId   = `bpsc-fm-s3-tab-${ idx }`;
					const panelId = `bpsc-fm-s3-panel-${ idx }`;
					const isActive = idx === activeIdx;

					const panelItems = allCategories.length > 0
						? menuItems.filter( ( item ) => item.category === cat )
						: menuItems;

					return (
						<div
							key={ cat }
							id={ panelId }
							role="tabpanel"
							aria-labelledby={ tabId }
							className={ `bpsc-fm-s3-panel ${ isActive ? 'is-active' : '' }` }
							hidden={ ! isActive }
						>
							{ panelItems.length > 0 ? (
								<div className="bpsc-fm-grid">
									{ panelItems.map( ( item ) => (
										<MenuItemCard
											key={ item.id }
											item={ item }
											attributes={ attributes }
										/>
									) ) }
								</div>
							) : (
								<p className="bpsc-fm-empty">
									{ __( 'No items in this category.', 'section-collection' ) }
								</p>
							) }
						</div>
					);
				} ) }

				{ showLegend && <DietaryLegend menuItems={ menuItems } accentColor={ accent } /> }

				<BottomCta attributes={ attributes } />
			</div>
		</section>
	);
};

export default Style3;
