import { __ } from '@wordpress/i18n';
import { starIcon } from '../../utils/icons';
import { safeHref } from '../../../utils/security';

/**
 * "1,240" → "1,240 reviews"; text that already says what it counts ("680 upvotes") is shown as typed.
 */
const reviewCountText = ( count ) => {
	const c = String( count || '' ).trim();
	return /^[\d.,\s+]+[kKmM]?\+?$/.test( c ) ? `${ c } ${ __( 'reviews', 'section-collection' ) }` : c;
};

/**
 * Review Badge Bar — horizontal strip of aggregate platform scores.
 * Used in Styles 1 and 2 above or below the grid.
 */
const ReviewBadgeBar = ( { reviewBadges = [], extraClass = '' } ) => {
	if ( ! reviewBadges.length ) return null;

	return (
		<div className={ `bpsc-spw-rb-bar ${ extraClass }` } aria-label={ __( 'Review platform scores', 'section-collection' ) }>
			{ reviewBadges.map( ( badge, idx ) => {
				const hasStarScore = badge.outOf === '5' && ! isNaN( parseFloat( badge.score ) );
				return (
					<div key={ badge.id || idx } className="bpsc-spw-rb-card">
						<span className="bpsc-spw-rb-platform">{ badge.platform }</span>
						<div className="bpsc-spw-rb-score-row">
							<span className="bpsc-spw-rb-score">{ badge.score }{ badge.outOf ? `/${ badge.outOf }` : '' }</span>
							{ hasStarScore && (
								<span className="bpsc-spw-rb-star" aria-hidden="true">{ starIcon }</span>
							) }
						</div>
						{ badge.reviewCount && (
							<span className="bpsc-spw-rb-count">{ reviewCountText( badge.reviewCount ) }</span>
						) }
					</div>
				);
			} ) }
		</div>
	);
};

/**
 * Social Proof Counter bar — compact stat display.
 */
const SocialProofCounters = ( { counters = [], extraClass = '' } ) => {
	if ( ! counters.length ) return null;

	return (
		<div className={ `bpsc-spw-counters ${ extraClass }` }>
			{ counters.map( ( counter, idx ) => (
				<div key={ counter.id || idx } className="bpsc-spw-counter-item">
					{ idx > 0 && <div className="bpsc-spw-counter-sep" aria-hidden="true" /> }
					<span className="bpsc-spw-counter-value">{ counter.value }</span>
					<span className="bpsc-spw-counter-label">{ counter.label }</span>
				</div>
			) ) }
		</div>
	);
};

/**
 * Shared section header block (badge, title, subtitle, counters, cta).
 */
const SectionHeader = ( { attributes, extraClass = '' } ) => {
	const { content, elements, socialProofCounters = [], reviewBadges = [] } = attributes;
	const {
		badgeText,
		title,
		subtitle,
		ctaLabel,
		ctaUrl,
		ctaNewTab,
	} = content || {};

	const {
		isBadge,
		isTitle,
		isSubtitle,
		isReviewBadgeBar,
		isSocialProofCounter,
		isCta,
	} = elements || {};

	return (
		<header className={ `bpsc-spw-header ${ extraClass }` }>
			{ isSocialProofCounter && socialProofCounters.length > 0 && (
				<SocialProofCounters counters={ socialProofCounters } />
			) }

			{ isBadge && badgeText && (
				<div className="bpsc-spw-badge-wrap">
					<span className="bpsc-spw-badge">{ badgeText }</span>
				</div>
			) }
			{ isTitle && title && (
				<h2 className="bpsc-spw-title">{ title }</h2>
			) }
			{ isSubtitle && subtitle && (
				<p className="bpsc-spw-subtitle">{ subtitle }</p>
			) }

			{ isReviewBadgeBar && reviewBadges.length > 0 && (
				<ReviewBadgeBar reviewBadges={ reviewBadges } />
			) }

			{ isCta && ctaLabel && (
				<div className="bpsc-spw-cta-wrap">
					<a
						href={ safeHref( ctaUrl || '#' ) }
						className="bpsc-spw-cta"
						target={ ctaNewTab ? '_blank' : '_self' }
						rel={ ctaNewTab ? 'noopener noreferrer' : undefined }
					>
						{ ctaLabel }
					</a>
				</div>
			) }
		</header>
	);
};

export { ReviewBadgeBar, SocialProofCounters, reviewCountText };
export default SectionHeader;
