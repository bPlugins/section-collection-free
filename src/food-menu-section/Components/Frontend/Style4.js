// Style 4 — Dark Chalkboard
// Self-contained dark warm preset (#1c1a17 background, cream text).
// Item rows with dotted leader line between name and price.
// Chalk-style section dividers using category headings.
// System serif/display font stack — no Google Font loaded.
// Section background panel is suppressed (isDark flag in Style.js).
import SectionHeader from '../Common/SectionHeader';
import DietaryBadges from '../Common/DietaryBadges';
import PriceDisplay from '../Common/PriceDisplay';
import BottomCta from '../Common/BottomCta';
import DietaryLegend from '../Common/DietaryLegend';
import { deriveCategories, safeHref } from '../../utils/functions';
import { imagePlaceholderIcon } from '../../utils/icons';
import { cssColor } from '../../../utils/cssSafe';

const Style4 = ( { attributes } ) => {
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

	const grouped = allCategories.length > 0
		? allCategories.map( ( cat ) => ( {
			category: cat,
			items: menuItems.filter( ( i ) => i.category === cat ),
		} ) )
		: [ { category: null, items: menuItems } ];

	return (
		<section className="bpsc-fm-section bpsc-fm-style-4">
			<div className="bpsc-fm-s4-bg-texture" aria-hidden="true" />
			<div className="bpsc-fm-container">
				<SectionHeader
					attributes={ attributes }
					extraClass={ `bpsc-fm-header--${ headerAlign } bpsc-fm-header--dark` }
				/>

				<div className="bpsc-fm-s4-feed">
					{ grouped.map( ( group, gi ) => (
						<div key={ group.category || gi } className="bpsc-fm-s4-category-block">
							{ group.category && (
								<div className="bpsc-fm-s4-category-divider">
									<span className="bpsc-fm-s4-category-label" style={ { color: accent } }>
										{ group.category }
									</span>
								</div>
							) }

							<ul className="bpsc-fm-s4-list" role="list">
								{ group.items.map( ( item, idx ) => (
									<li
										key={ item.id || idx }
										className={ [
											'bpsc-fm-s4-row',
											item.isUnavailable ? 'bpsc-fm-s4-row--unavailable' : '',
										].filter( Boolean ).join( ' ' ) }
									>
										{ showImages && (
											<div className="bpsc-fm-s4-thumb">
												{ item.image ? (
													<img
														src={ item.image }
														alt={ item.imageAlt || '' }
														className="bpsc-fm-s4-thumb-img"
													/>
												) : (
													<div className="bpsc-fm-s4-thumb-placeholder" aria-hidden="true">
														{ imagePlaceholderIcon }
													</div>
												) }
											</div>
										) }

										<div className="bpsc-fm-s4-content">
											<div className="bpsc-fm-s4-name-row">
												<span className="bpsc-fm-item-name">
													{ item.linkUrl ? (
														<a
															href={ safeHref( item.linkUrl ) }
															className="bpsc-fm-item-link bpsc-fm-item-link--chalk"
															target={ item.linkNewTab ? '_blank' : undefined }
															rel={ item.linkNewTab ? 'noopener noreferrer' : undefined }
															style={ { color: accent } }
														>
															{ item.name }
														</a>
													) : item.name }
												</span>

												{ showBadges && item.badgeLabel && (
													<span
														className="bpsc-fm-badge-chip bpsc-fm-badge-chip--chalk"
														style={ { backgroundColor: item.badgeColor || accent, color: '#1c1a17' } }
													>
														{ item.badgeLabel }
													</span>
												) }

												{ /* Dotted leader line */ }
												<span className="bpsc-fm-s4-leader" aria-hidden="true" />

												<PriceDisplay
													price={ item.price }
													oldPrice={ showOld ? item.oldPrice : '' }
													currency={ currency }
													showOldPrice={ showOld }
												/>
											</div>

											{ item.description && (
												<p className="bpsc-fm-item-description bpsc-fm-item-description--dark">
													{ item.description }
												</p>
											) }

											{ showDietary && (
												<DietaryBadges badges={ item.dietaryBadges } accentColor={ accent } />
											) }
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

export default Style4;
