// Style 2 — Horizontal List with Dividers
// Single-column rows: thumbnail left, name+description centre, price right.
// Category names render as full-width section headings between groups.
// Clean editorial layout, ideal for long menus.
import { __ } from '@wordpress/i18n';
import SectionHeader from '../Common/SectionHeader';
import DietaryBadges from '../Common/DietaryBadges';
import PriceDisplay from '../Common/PriceDisplay';
import BottomCta from '../Common/BottomCta';
import DietaryLegend from '../Common/DietaryLegend';
import { deriveCategories, safeHref, readableTextOn } from '../../utils/functions';
import { imagePlaceholderIcon, unavailableIcon } from '../../utils/icons';
import { cssColor } from '../../../utils/cssSafe';

const Style2 = ( { attributes } ) => {
	const {
		menuItems = [],
		categories: categoriesOverride = [],
		elements,
		currency,
		content,
		accentColor,
	} = attributes;

	const accent      = cssColor( accentColor?.color ) || '#f59e0b';
	const headerAlign = content?.headerAlign || 'center';
	const showImages  = elements?.isImages !== false;
	const showBadges  = elements?.isBadgeChip !== false;
	const showDietary = elements?.isDietaryBadges !== false;
	const showLegend  = elements?.isDietaryLegend;
	const showOld     = elements?.isOldPrice !== false;

	const allCategories = deriveCategories( menuItems, categoriesOverride );

	// Group items by category
	const grouped = allCategories.length > 0
		? allCategories.map( ( cat ) => ( {
			category: cat,
			items: menuItems.filter( ( i ) => i.category === cat ),
		} ) )
		: [ { category: null, items: menuItems } ];

	return (
		<section className="bpsc-fm-section bpsc-fm-style-2">
			<div className="bpsc-fm-container">
				<SectionHeader
					attributes={ attributes }
					extraClass={ `bpsc-fm-header--${ headerAlign }` }
				/>

				<div className="bpsc-fm-list-feed">
					{ grouped.map( ( group, gi ) => (
						<div key={ group.category || gi } className="bpsc-fm-category-group">
							{ group.category && (
								<h3 className="bpsc-fm-category-heading">
									<span style={ { borderColor: accent } }>{ group.category }</span>
								</h3>
							) }

							<ul className="bpsc-fm-list" role="list">
								{ group.items.map( ( item, idx ) => (
									<li
										key={ item.id || idx }
										className={ [
											'bpsc-fm-list-row',
											item.isUnavailable ? 'bpsc-fm-list-row--unavailable' : '',
										].filter( Boolean ).join( ' ' ) }
									>
										{ showImages && (
											<div className="bpsc-fm-list-thumb">
												{ item.image ? (
													<img
														src={ item.image }
														alt={ item.imageAlt || '' }
														className="bpsc-fm-list-thumb-img"
													/>
												) : (
													<div className="bpsc-fm-list-thumb-placeholder" aria-hidden="true">
														{ imagePlaceholderIcon }
													</div>
												) }
												{ showBadges && item.badgeLabel && (
													<span
														className="bpsc-fm-badge-chip bpsc-fm-badge-chip--sm"
														style={ { backgroundColor: item.badgeColor || accent, color: readableTextOn( item.badgeColor || accent ) } }
													>
														{ item.badgeLabel }
													</span>
												) }
											</div>
										) }

										<div className="bpsc-fm-list-content">
											<div className="bpsc-fm-list-name-row">
												<h4 className="bpsc-fm-item-name">
													{ item.linkUrl ? (
														<a
															href={ safeHref( item.linkUrl ) }
															target={ item.linkNewTab ? '_blank' : undefined }
															rel={ item.linkNewTab ? 'noopener noreferrer' : undefined }
															className="bpsc-fm-item-link"
														>
															{ item.name }
														</a>
													) : item.name }
													{ item.isUnavailable && (
														<span
															className="bpsc-fm-unavailable-inline"
															aria-label={ __( 'Currently unavailable', 'section-collection' ) }
														>
															<span aria-hidden="true">{ unavailableIcon }</span>
														</span>
													) }
												</h4>
											</div>

											{ item.description && (
												<p className="bpsc-fm-item-description">{ item.description }</p>
											) }

											{ showDietary && (
												<DietaryBadges badges={ item.dietaryBadges } accentColor={ accent } />
											) }
										</div>

										<div className="bpsc-fm-list-price">
											<PriceDisplay
												price={ item.price }
												oldPrice={ showOld ? item.oldPrice : '' }
												currency={ currency }
												showOldPrice={ showOld }
											/>
										</div>
									</li>
								) ) }
							</ul>
						</div>
					) ) }
				</div>

				{ showLegend && <DietaryLegend menuItems={ menuItems } accentColor={ accent } /> }

				<BottomCta attributes={ attributes } />
			</div>
		</section>
	);
};

export default Style2;
