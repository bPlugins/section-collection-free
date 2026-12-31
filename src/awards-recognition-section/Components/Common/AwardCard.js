import { __ } from '@wordpress/i18n';
import { readableTextOn, safeHref } from '../../utils/functions';
import { externalLinkIcon, featuredIcon } from '../../utils/icons';
import { cssColor } from '../../../utils/cssSafe';

/**
 * Text-initial pill fallback for missing badge images.
 * Uses the first character of awardingBody as a visual placeholder.
 */
const BadgePlaceholder = ( { awardingBody = '', accentColor = '#4f46e5' } ) => {
	const letter = awardingBody.charAt( 0 ).toUpperCase() || 'A';
	return (
		<div
			className="bpsc-ars-badge-placeholder"
			style={ { backgroundColor: accentColor, color: readableTextOn( accentColor ) } }
			aria-hidden="true"
		>
			{ letter }
		</div>
	);
};

/**
 * Single award card — used by Style 1, Style 3, Style 4.
 * Props:
 *   item      — award data object
 *   elements  — elements visibility object
 *   extraClass — additional CSS class(es)
 *   showAccentGlow — for dark glassmorphism (Style 3)
 */
const AwardCard = ( { item, elements = {}, extraClass = '', showAccentGlow = false } ) => {
	const {
		badgeImage,
		awardName,
		awardingBody,
		year,
		description,
		linkUrl,
		linkNewTab,
		accentColor,
		isFeatured,
	} = item;

	const { isYear, isAwardingBody, isDescription } = elements;

	const cardInner = (
		<>
			{ isFeatured && (
				<span className="bpsc-ars-featured-flag" aria-label={ __( 'Featured award', 'section-collection' ) }>
					<span className="bpsc-ars-featured-icon" aria-hidden="true">{ featuredIcon }</span>
					{ __( 'FEATURED', 'section-collection' ) }
				</span>
			) }

			<div className="bpsc-ars-card-badge-wrap">
				{ badgeImage ? (
					<img
						src={ badgeImage }
						alt={ awardingBody || awardName }
						className="bpsc-ars-card-badge-img"
						loading="lazy"
					/>
				) : (
					<BadgePlaceholder awardingBody={ awardingBody } accentColor={ accentColor || '#4f46e5' } />
				) }
			</div>

			<div className="bpsc-ars-card-content">
				{ awardName && (
					<h3 className="bpsc-ars-award-name">{ awardName }</h3>
				) }

				<div className="bpsc-ars-card-meta">
					{ isAwardingBody && awardingBody && (
						<span className="bpsc-ars-awarding-body">{ awardingBody }</span>
					) }
					{ isYear && year && (
						<span className="bpsc-ars-year-chip">{ year }</span>
					) }
				</div>

				{ isDescription && description && (
					<p className="bpsc-ars-description">{ description }</p>
				) }
			</div>

			{ linkUrl && (
				<span className="bpsc-ars-card-link-icon" aria-hidden="true">
					{ externalLinkIcon }
				</span>
			) }
		</>
	);

	const glowStyle = showAccentGlow && accentColor
		? { '--bpsc-ars-item-accent': cssColor( accentColor ) }
		: {};

	if ( linkUrl ) {
		return (
			<a
				href={ safeHref( linkUrl ) }
				className={ `bpsc-ars-card ${ isFeatured ? 'is-featured' : '' } ${ extraClass }` }
				target={ linkNewTab ? '_blank' : '_self' }
				rel={ linkNewTab ? 'noopener noreferrer' : undefined }
				style={ glowStyle }
				aria-label={ awardName ? `${ awardName }${ awardingBody ? ` — ${ awardingBody }` : '' }` : undefined }
			>
				{ cardInner }
			</a>
		);
	}

	return (
		<div
			className={ `bpsc-ars-card ${ isFeatured ? 'is-featured' : '' } ${ extraClass }` }
			style={ glowStyle }
		>
			{ cardInner }
		</div>
	);
};

export { BadgePlaceholder };
export default AwardCard;
