// Style 4 — Review Platform Badge Hub
// Top half: large aggregate-score badge cards (one per review platform).
// Bottom half: compact 4-column testimonial grid with minimal cards.
import { __ } from '@wordpress/i18n';
import { starIcon } from '../../utils/icons';
import SectionHeader, { reviewCountText } from '../Common/SectionHeader';
import TestimonialCard from '../Common/TestimonialCard';

/**
 * Large platform score card for the top hub row.
 */
const PlatformHubCard = ( { badge } ) => {
	const hasStarScore = badge.outOf === '5' && ! isNaN( parseFloat( badge.score ) );
	const numericScore = parseFloat( badge.score );
	const filledStars  = hasStarScore ? Math.round( numericScore ) : 0;

	return (
		<div className="bpsc-spw-s4-hub-card" role="region" aria-label={ `${ badge.platform } ${ __( 'review score', 'section-collection' ) }` }>
			<h3 className="bpsc-spw-s4-hub-platform">{ badge.platform }</h3>
			<div className="bpsc-spw-s4-hub-score" aria-label={ hasStarScore ? `${ badge.score } ${ __( 'out of 5 stars', 'section-collection' ) }` : undefined }>
				{ badge.score }{ badge.outOf ? <span className="bpsc-spw-s4-hub-out-of">{ ` / ${ badge.outOf }` }</span> : null }
			</div>
			{ hasStarScore && (
				<div className="bpsc-spw-s4-hub-stars" aria-hidden="true">
					{ [ 1, 2, 3, 4, 5 ].map( ( n ) => (
						<span key={ n } className={ `bpsc-spw-star ${ n <= filledStars ? 'is-filled' : 'is-empty' }` }>
							{ starIcon }
						</span>
					) ) }
				</div>
			) }
			{ badge.reviewCount && (
				<p className="bpsc-spw-s4-hub-count">{ reviewCountText( badge.reviewCount ) }</p>
			) }
		</div>
	);
};

const Style4 = ( { attributes } ) => {
	const { testimonials = [], reviewBadges = [], layout } = attributes;

	const compactLayout = { ...layout, showStarRating: false };

	return (
		<section className="bpsc-spw-section bpsc-spw-style-4">
			<div className="bpsc-spw-container">

				{ /* The hub below shows the platform scores, so the header bar is not repeated. */ }
				<SectionHeader attributes={ { ...attributes, elements: { ...attributes.elements, isReviewBadgeBar: false } } } extraClass="bpsc-spw-header--center" />

				{ /* Platform aggregate hub */ }
				{ reviewBadges.length > 0 && (
					<div className="bpsc-spw-s4-hub-row">
						{ reviewBadges.map( ( badge, idx ) => (
							<PlatformHubCard key={ badge.id || idx } badge={ badge } />
						) ) }
					</div>
				) }

				{ /* Compact testimonial grid */ }
				{ testimonials.length > 0 && (
					<div className="bpsc-spw-flex-grid bpsc-spw-s4-grid">
						{ testimonials.map( ( item ) => (
							<TestimonialCard
								key={ item.id }
								item={ item }
								layout={ compactLayout }
								extraClass="bpsc-spw-s4-card"
							/>
						) ) }
					</div>
				) }

			</div>
		</section>
	);
};

export default Style4;
