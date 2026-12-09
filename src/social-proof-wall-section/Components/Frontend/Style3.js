// Style 3 — Dark Mosaic Glassmorphism (self-contained dark navy preset)
// backdrop-filter frosted cards, neon accent stars, gradient title.
// Overrides all colours — Section Background panel is suppressed via Settings.
import { __ } from '@wordpress/i18n';
import TestimonialCard from '../Common/TestimonialCard';
import { reviewCountText } from '../Common/SectionHeader';
import { starIcon } from '../../utils/icons';
import { safeHref } from '../../../utils/security';

const Style3 = ( { attributes } ) => {
	const { content, elements, testimonials = [], layout, reviewBadges = [] } = attributes;
	const {
		badgeText,
		title,
		subtitle,
		ctaLabel,
		ctaUrl,
		ctaNewTab,
	} = content || {};
	const { isBadge, isTitle, isSubtitle, isReviewBadgeBar, isCta } = elements || {};

	return (
		<section className="bpsc-spw-section bpsc-spw-style-3">
			<div className="bpsc-spw-s3-glow" aria-hidden="true" />

			<div className="bpsc-spw-container bpsc-spw-s3-content">
				<header className="bpsc-spw-header bpsc-spw-header--center">
					{ isBadge && badgeText && (
						<div className="bpsc-spw-badge-wrap">
							<span className="bpsc-spw-badge bpsc-spw-s3-badge">{ badgeText }</span>
						</div>
					) }
					{ isTitle && title && (
						<h2 className="bpsc-spw-title bpsc-spw-s3-title">{ title }</h2>
					) }
					{ isSubtitle && subtitle && (
						<p className="bpsc-spw-subtitle bpsc-spw-s3-subtitle">{ subtitle }</p>
					) }

					{ isReviewBadgeBar && reviewBadges.length > 0 && (
						<div className="bpsc-spw-rb-bar bpsc-spw-s3-rb-bar" aria-label={ __( 'Review platform scores', 'section-collection' ) }>
							{ reviewBadges.map( ( badge, idx ) => (
								<div key={ badge.id || idx } className="bpsc-spw-rb-card bpsc-spw-s3-rb-card">
									<span className="bpsc-spw-rb-platform bpsc-spw-s3-rb-platform">{ badge.platform }</span>
									<div className="bpsc-spw-rb-score-row">
										<span className="bpsc-spw-rb-score bpsc-spw-s3-rb-score">{ badge.score }{ badge.outOf ? `/${ badge.outOf }` : '' }</span>
										{ badge.outOf === '5' && (
											<span className="bpsc-spw-rb-star bpsc-spw-s3-star" aria-hidden="true">{ starIcon }</span>
										) }
									</div>
									{ badge.reviewCount && (
										<span className="bpsc-spw-rb-count bpsc-spw-s3-rb-count">{ reviewCountText( badge.reviewCount ) }</span>
									) }
								</div>
							) ) }
						</div>
					) }
				</header>

				{ testimonials.length > 0 && (
					<div className="bpsc-spw-grid bpsc-spw-masonry bpsc-spw-s3-grid">
						{ testimonials.map( ( item ) => (
							<div key={ item.id } className="bpsc-spw-masonry-item">
								<TestimonialCard
									item={ item }
									layout={ layout }
									extraClass={ `bpsc-spw-s3-card${ item.isFeatured ? ' is-featured bpsc-spw-s3-card--featured' : '' }` }
								/>
							</div>
						) ) }
					</div>
				) }

				{ isCta && ctaLabel && (
					<div className="bpsc-spw-cta-wrap bpsc-spw-cta-wrap--center">
						<a
							href={ safeHref( ctaUrl || '#' ) }
							className="bpsc-spw-cta bpsc-spw-s3-cta"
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
