// Style 3 — Dark Glassmorphism Wall (self-contained dark navy preset)
// backdrop-filter: blur(14px), 1px rgba white border, per-item neon accent glow.
// Award name in gradient text. Colour emission suppressed via Style.js isDark check.
import { __ } from '@wordpress/i18n';
import { safeHref } from '../../utils/functions';
import { externalLinkIcon, featuredIcon } from '../../utils/icons';
import { BadgePlaceholder } from '../Common/AwardCard';
import { cssColor } from '../../../utils/cssSafe';

/**
 * Dark glassmorphism award card — accent glow driven by per-item accentColor.
 */
const DarkAwardCard = ( { item, elements = {} } ) => {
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

	const glowStyle = accentColor
		? { '--bpsc-ars-item-accent': cssColor( accentColor ) }
		: {};

	const cardInner = (
		<>
			{ isFeatured && (
				<span className="bpsc-ars-featured-flag bpsc-ars-s3-featured-flag" aria-label={ __( 'Featured award', 'section-collection' ) }>
					<span className="bpsc-ars-featured-icon" aria-hidden="true">{ featuredIcon }</span>
					{ __( 'FEATURED', 'section-collection' ) }
				</span>
			) }

			<div className="bpsc-ars-card-badge-wrap bpsc-ars-s3-badge-wrap">
				{ badgeImage ? (
					<img
						src={ badgeImage }
						alt={ awardingBody || awardName }
						className="bpsc-ars-card-badge-img bpsc-ars-s3-badge-img"
						loading="lazy"
					/>
				) : (
					<div
						className="bpsc-ars-s3-badge-circle"
						style={ accentColor ? { boxShadow: `0 0 20px color-mix(in srgb, ${ cssColor( accentColor ) } 40%, transparent)` } : {} }
					>
						<BadgePlaceholder awardingBody={ awardingBody } accentColor={ accentColor || '#4f46e5' } />
					</div>
				) }
			</div>

			<div className="bpsc-ars-card-content">
				{ awardName && (
					<h3 className="bpsc-ars-award-name bpsc-ars-s3-award-name">{ awardName }</h3>
				) }

				<div className="bpsc-ars-card-meta">
					{ isAwardingBody && awardingBody && (
						<span className="bpsc-ars-awarding-body bpsc-ars-s3-awarding-body">{ awardingBody }</span>
					) }
					{ isYear && year && (
						<span className="bpsc-ars-year-chip bpsc-ars-s3-year-chip">{ year }</span>
					) }
				</div>

				{ isDescription && description && (
					<p className="bpsc-ars-description bpsc-ars-s3-description">{ description }</p>
				) }
			</div>

			{ linkUrl && (
				<span className="bpsc-ars-card-link-icon bpsc-ars-s3-link-icon" aria-hidden="true">
					{ externalLinkIcon }
				</span>
			) }
		</>
	);

	if ( linkUrl ) {
		return (
			<a
				href={ safeHref( linkUrl ) }
				className={ `bpsc-ars-card bpsc-ars-s3-card ${ isFeatured ? 'is-featured' : '' }` }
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
			className={ `bpsc-ars-card bpsc-ars-s3-card ${ isFeatured ? 'is-featured' : '' }` }
			style={ glowStyle }
		>
			{ cardInner }
		</div>
	);
};

const Style3 = ( { attributes } ) => {
	const { content, elements, awards = [] } = attributes;
	const {
		badgeText,
		title,
		subtitle,
		ctaLabel,
		ctaUrl,
		ctaNewTab,
	} = content || {};
	const { isBadge, isTitle, isSubtitle, isCta } = elements || {};

	return (
		<section className="bpsc-ars-section bpsc-ars-style-3">
			<div className="bpsc-ars-s3-glow" aria-hidden="true" />

			<div className="bpsc-ars-container bpsc-ars-s3-content">
				<header className="bpsc-ars-header bpsc-ars-header--center">
					{ isBadge && badgeText && (
						<div className="bpsc-ars-badge-wrap">
							<span className="bpsc-ars-badge bpsc-ars-s3-badge">{ badgeText }</span>
						</div>
					) }
					{ isTitle && title && (
						<h2 className="bpsc-ars-title bpsc-ars-s3-title">{ title }</h2>
					) }
					{ isSubtitle && subtitle && (
						<p className="bpsc-ars-subtitle bpsc-ars-s3-subtitle">{ subtitle }</p>
					) }
				</header>

				{ awards.length > 0 && (
					<div className="bpsc-ars-grid bpsc-ars-s3-grid">
						{ awards.map( ( item ) => (
							<DarkAwardCard
								key={ item.id }
								item={ item }
								elements={ elements }
							/>
						) ) }
					</div>
				) }

				{ isCta && ctaLabel && (
					<div className="bpsc-ars-cta-wrap bpsc-ars-cta-wrap--center">
						<a
							href={ safeHref( ctaUrl ) }
							className="bpsc-ars-cta bpsc-ars-s3-cta"
							target={ ctaNewTab ? '_blank' : '_self' }
							rel={ ctaNewTab ? 'noopener noreferrer' : undefined }
						>
							{ ctaLabel }
						</a>
					</div>
				) }
			</div>
		</section>
	);
};

export default Style3;
