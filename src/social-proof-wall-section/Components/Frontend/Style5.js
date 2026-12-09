// Style 5 — Horizontal Marquee Rows
// Two rows of testimonial cards scrolling in alternating directions via pure CSS @keyframes.
// Pauses on hover. Respects prefers-reduced-motion.
// Gradient fade masks on left and right edges.
import { __ } from '@wordpress/i18n';
import SectionHeader from '../Common/SectionHeader';
import TestimonialCard from '../Common/TestimonialCard';

/**
 * Splits an array into N roughly-equal chunks.
 */
const chunkArray = ( arr, n ) => {
	const size = Math.ceil( arr.length / n );
	return Array.from( { length: n }, ( _, i ) => arr.slice( i * size, i * size + size ) );
};

const Style5 = ( { attributes } ) => {
	const { testimonials = [], layout } = attributes;

	// Ensure we have at least one card to duplicate for seamless loop.
	const cards = testimonials.length > 0 ? testimonials : [];
	// Split into 2 rows; duplicate each row's cards for seamless looping.
	const rows  = chunkArray( cards, 2 );

	return (
		<section className="bpsc-spw-section bpsc-spw-style-5">
			<div className="bpsc-spw-container">
				<SectionHeader attributes={ attributes } extraClass="bpsc-spw-header--center" />
			</div>

			{ /* Marquee wrapper (full-width, outside container for edge-to-edge) */ }
			<div className="bpsc-spw-s5-marquee-wrap" aria-label={ __( 'Testimonials', 'section-collection' ) } role="region">
				{ /* Left and right gradient masks */ }
				<div className="bpsc-spw-s5-fade bpsc-spw-s5-fade--left" aria-hidden="true" />
				<div className="bpsc-spw-s5-fade bpsc-spw-s5-fade--right" aria-hidden="true" />

				{ rows.map( ( rowCards, rowIdx ) => {
					if ( ! rowCards.length ) return null;
					const direction = rowIdx % 2 === 0 ? 'left' : 'right';
					// Duplicate cards for seamless infinite loop.
					const loopCards = [ ...rowCards, ...rowCards, ...rowCards ];

					return (
						<div
							key={ rowIdx }
							className={ `bpsc-spw-s5-row bpsc-spw-marquee-row--${ direction }` }
							aria-hidden={ rowIdx > 0 ? 'true' : undefined }
						>
							<div className={ `bpsc-spw-s5-track bpsc-spw-s5-track--${ direction }` }>
								{ loopCards.map( ( item, idx ) => (
									<div key={ `${ item.id }-${ idx }` } className="bpsc-spw-s5-card-wrap">
										<TestimonialCard
											item={ item }
											layout={ layout }
											extraClass="bpsc-spw-s5-card"
										/>
									</div>
								) ) }
							</div>
						</div>
					);
				} ) }
			</div>
		</section>
	);
};

export default Style5;
