// Style 5 — Featured Spotlight + Grid
// One hero menu item (isSpotlight: true) displayed prominently at top:
// large image left / name + description + price + CTA right.
// Remaining items displayed in a compact 4-col mini-card grid below.
// Falls back to first item if no spotlight item is flagged.
import { __ } from '@wordpress/i18n';
import SectionHeader from '../Common/SectionHeader';
import MenuItemCard from '../Common/MenuItemCard';
import DietaryBadges from '../Common/DietaryBadges';
import PriceDisplay from '../Common/PriceDisplay';
import BottomCta from '../Common/BottomCta';
import DietaryLegend from '../Common/DietaryLegend';
import { safeHref, readableTextOn } from '../../utils/functions';
import { imagePlaceholderIcon } from '../../utils/icons';
import { cssColor } from '../../../utils/cssSafe';

const Style5 = ( { attributes } ) => {
	const {
		menuItems = [],
		elements,
		currency,
		content,
		accentColor,
	} = attributes;

	const accent      = cssColor( accentColor?.color ) || '#f59e0b';
	const headerAlign = content?.headerAlign || 'center';
	const showImages  = elements?.isImages !== false;
	const showDietary = elements?.isDietaryBadges !== false;
	const showLegend  = elements?.isDietaryLegend;
	const showOld     = elements?.isOldPrice !== false;
	const showBadges  = elements?.isBadgeChip !== false;

	// Find spotlight item — first one with isSpotlight, or fallback to first item
	const spotlight = menuItems.find( ( i ) => i.isSpotlight ) || menuItems[ 0 ] || null;
	const gridItems = menuItems.filter( ( i ) => i !== spotlight );

	return (
		<section className="bpsc-fm-section bpsc-fm-style-5">
			<div className="bpsc-fm-container">
				<SectionHeader
					attributes={ attributes }
					extraClass={ `bpsc-fm-header--${ headerAlign }` }
				/>

				{ /* Hero spotlight */ }
				{ spotlight && (
					<div className="bpsc-fm-s5-spotlight">
						<div className="bpsc-fm-s5-spotlight-visual">
							{ showImages && spotlight.image ? (
								<img
									src={ spotlight.image }
									alt={ spotlight.imageAlt || '' }
									className="bpsc-fm-s5-spotlight-img"
								/>
							) : (
								<div className="bpsc-fm-s5-spotlight-placeholder" aria-hidden="true">
									{ imagePlaceholderIcon }
								</div>
							) }
						</div>

						<div className="bpsc-fm-s5-spotlight-content">
							{ showBadges && spotlight.badgeLabel && (
								<span
									className="bpsc-fm-badge-chip"
									style={ { backgroundColor: spotlight.badgeColor || accent, color: readableTextOn( spotlight.badgeColor || accent ) } }
								>
									{ spotlight.badgeLabel }
								</span>
							) }

							<h3 className="bpsc-fm-item-name bpsc-fm-item-name--spotlight">
								{ spotlight.name }
							</h3>

							{ spotlight.description && (
								<p className="bpsc-fm-item-description bpsc-fm-item-description--spotlight">
									{ spotlight.description }
								</p>
							) }

							<div className="bpsc-fm-s5-price-row">
								<PriceDisplay
									price={ spotlight.price }
									oldPrice={ showOld ? spotlight.oldPrice : '' }
									currency={ currency }
									showOldPrice={ showOld }
								/>
							</div>

							{ showDietary && (
								<DietaryBadges badges={ spotlight.dietaryBadges } accentColor={ accent } />
							) }

							{ spotlight.linkUrl && (
								<a
									href={ safeHref( spotlight.linkUrl ) }
									className="bpsc-fm-btn bpsc-fm-btn--primary bpsc-fm-btn--spotlight"
									target={ spotlight.linkNewTab ? '_blank' : undefined }
									rel={ spotlight.linkNewTab ? 'noopener noreferrer' : undefined }
									style={ { backgroundColor: accent, borderColor: accent } }
								>
									{ __( 'Order Now', 'section-collection' ) }
								</a>
							) }
						</div>
					</div>
				) }

				{ /* Compact grid of remaining items */ }
				{ gridItems.length > 0 && (
					<>
						<h3 className="bpsc-fm-s5-grid-heading">
							{ __( 'More from our kitchen', 'section-collection' ) }
						</h3>
						<div className="bpsc-fm-grid bpsc-fm-grid--compact">
							{ gridItems.map( ( item ) => (
								<MenuItemCard
									key={ item.id }
									item={ item }
									attributes={ attributes }
									compact={ true }
								/>
							) ) }
						</div>
					</>
				) }

				{ showLegend && <DietaryLegend menuItems={ menuItems } accentColor={ accent } /> }

				<BottomCta attributes={ attributes } />
			</div>
		</section>
	);
};

export default Style5;
