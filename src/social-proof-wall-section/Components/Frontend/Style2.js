// Style 2 — Featured Spotlight + Staggered Grid
// One "featured" card renders full-width at top with large quote text.
// Below it, remaining cards render in a CSS Grid with asymmetric heights.
// Social proof counter bar above the heading.
import SectionHeader from '../Common/SectionHeader';
import TestimonialCard from '../Common/TestimonialCard';

const Style2 = ( { attributes } ) => {
	const { testimonials = [], layout } = attributes;

	const featured  = testimonials.filter( ( t ) => t.isFeatured );
	const remaining = testimonials.filter( ( t ) => ! t.isFeatured );
	const heroCard  = featured[ 0 ] || testimonials[ 0 ];
	const gridCards = featured.length > 0 ? remaining : testimonials.slice( 1 );

	return (
		<section className="bpsc-spw-section bpsc-spw-style-2">
			<div className="bpsc-spw-container">

				<SectionHeader attributes={ attributes } extraClass="bpsc-spw-header--center" />

				{ heroCard && (
					<div className="bpsc-spw-s2-hero">
						<TestimonialCard
							item={ heroCard }
							layout={ layout }
							extraClass="bpsc-spw-card--hero"
						/>
					</div>
				) }

				{ gridCards.length > 0 && (
					<div className="bpsc-spw-flex-grid bpsc-spw-s2-grid">
						{ gridCards.map( ( item ) => (
							<TestimonialCard
								key={ item.id }
								item={ item }
								layout={ layout }
							/>
						) ) }
					</div>
				) }

			</div>
		</section>
	);
};

export default Style2;
