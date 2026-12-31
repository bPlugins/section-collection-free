import { __ } from '@wordpress/i18n';
import { safeHref, readableTextOn } from '../../utils/functions';
import DietaryBadges from './DietaryBadges';
import PriceDisplay from './PriceDisplay';
import { imagePlaceholderIcon, unavailableIcon } from '../../utils/icons';
import { cssColor } from '../../../utils/cssSafe';

/**
 * Standard card layout — image top, name + price row, description, badges.
 * Used in Style 1 (Card Grid), Style 5 (mini-card grid).
 */
const MenuItemCard = ( { item, attributes, compact = false } ) => {
	const { elements, currency, accentColor } = attributes;
	const accent = cssColor( accentColor?.color ) || '#f59e0b';

	const {
		isImages      = true,
		isBadgeChip   = true,
		isDietaryBadges = true,
		isOldPrice    = true,
	} = elements || {};

	if ( ! item ) return null;

	const wrapClass = [
		'bpsc-fm-card',
		compact      ? 'bpsc-fm-card--compact' : '',
		item.isUnavailable ? 'bpsc-fm-card--unavailable' : '',
	].filter( Boolean ).join( ' ' );

	const cardContent = (
		<>
			{ isImages && (
				<div className="bpsc-fm-card-img-wrap">
					{ item.image ? (
						<img
							src={ item.image }
							alt={ item.imageAlt || '' }
							className="bpsc-fm-card-img"
						/>
					) : (
						<div className="bpsc-fm-card-img-placeholder" aria-hidden="true">
							{ imagePlaceholderIcon }
						</div>
					) }
					{ isBadgeChip && item.badgeLabel && (
						<span
							className="bpsc-fm-badge-chip"
							style={ { backgroundColor: item.badgeColor || accent, color: readableTextOn( item.badgeColor || accent ) } }
						>
							{ item.badgeLabel }
						</span>
					) }
					{ item.isUnavailable && (
						<div
							className="bpsc-fm-unavailable-chip"
							aria-label={ __( 'Currently unavailable', 'section-collection' ) }
						>
							<span aria-hidden="true">{ unavailableIcon }</span>
							{ __( '86\'d', 'section-collection' ) }
						</div>
					) }
				</div>
			) }

			<div className="bpsc-fm-card-body">
				<div className="bpsc-fm-card-top-row">
					<h3 className="bpsc-fm-item-name">{ item.name }</h3>
					<PriceDisplay
						price={ item.price }
						oldPrice={ isOldPrice ? item.oldPrice : '' }
						currency={ currency }
						showOldPrice={ isOldPrice }
					/>
				</div>

				{ item.description && (
					<p className="bpsc-fm-item-description">{ item.description }</p>
				) }

				{ isDietaryBadges && (
					<DietaryBadges
						badges={ item.dietaryBadges }
						accentColor={ accent }
					/>
				) }
			</div>
		</>
	);

	// If item has a link, wrap the entire card in an anchor
	if ( item.linkUrl ) {
		return (
			<article className={ wrapClass } style={ { borderStyle: 'solid' } }>
				<a
					href={ safeHref( item.linkUrl ) }
					className="bpsc-fm-card-link"
					target={ item.linkNewTab ? '_blank' : undefined }
					rel={ item.linkNewTab ? 'noopener noreferrer' : undefined }
					aria-label={ item.name }
				>
					{ cardContent }
				</a>
			</article>
		);
	}

	return (
		<article className={ wrapClass } style={ { borderStyle: 'solid' } }>
			{ cardContent }
		</article>
	);
};

export default MenuItemCard;
