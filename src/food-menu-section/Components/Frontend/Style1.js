// Style 1 — Card Grid with Category Filter Pills
// Responsive card grid. Category filter pills row above (React useState).
// Each pill is a <button> with aria-pressed. Group has role="group" + aria-label.
import { __ } from '@wordpress/i18n';
import { useState } from '@wordpress/element';
import SectionHeader from '../Common/SectionHeader';
import MenuItemCard from '../Common/MenuItemCard';
import BottomCta from '../Common/BottomCta';
import DietaryLegend from '../Common/DietaryLegend';
import { deriveCategories } from '../../utils/functions';
import { cssColor } from '../../../utils/cssSafe';

const Style1 = ( { attributes } ) => {
	const {
		menuItems = [],
		categories: categoriesOverride = [],
		elements,
		content,
		accentColor,
	} = attributes;

	const accent        = cssColor( accentColor?.color ) || '#f59e0b';
	const headerAlign   = content?.headerAlign || 'center';
	const showFilter    = elements?.isCategoryFilter !== false;
	const showLegend    = elements?.isDietaryLegend;

	const allCategories = deriveCategories( menuItems, categoriesOverride );
	const [ activeCategory, setActiveCategory ] = useState( 'all' );

	const filteredItems = activeCategory === 'all'
		? menuItems
		: menuItems.filter( ( item ) => item.category === activeCategory );

	return (
		<section className="bpsc-fm-section bpsc-fm-style-1">
			<div className="bpsc-fm-container">
				<SectionHeader
					attributes={ attributes }
					extraClass={ `bpsc-fm-header--${ headerAlign }` }
				/>

				{ showFilter && allCategories.length > 0 && (
					<div
						className="bpsc-fm-filter-row"
						role="group"
						aria-label={ __( 'Filter by category', 'section-collection' ) }
					>
						<button
							type="button"
							className="bpsc-fm-filter-btn"
							aria-pressed={ activeCategory === 'all' }
							onClick={ () => setActiveCategory( 'all' ) }
						>
							{ __( 'All', 'section-collection' ) }
						</button>
						{ allCategories.map( ( cat ) => (
							<button
								key={ cat }
								type="button"
								className="bpsc-fm-filter-btn"
								aria-pressed={ activeCategory === cat }
								onClick={ () => setActiveCategory( cat ) }
							>
								{ cat }
							</button>
						) ) }
					</div>
				) }

				{ filteredItems.length > 0 ? (
					<div className="bpsc-fm-grid">
						{ filteredItems.map( ( item ) => (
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

				{ showLegend && <DietaryLegend menuItems={ menuItems } accentColor={ accent } /> }

				<BottomCta attributes={ attributes } />
			</div>
		</section>
	);
};

export default Style1;
