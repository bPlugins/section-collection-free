// Style 1 — Masonry Multi-Column
// 3-column CSS column-count masonry on a light grey background.
// White cards with 1px border and soft shadow.
// Review badge bar above the grid. The canonical SaaS "Wall of Love" pattern.
import SectionHeader from '../Common/SectionHeader';
import TestimonialCard from '../Common/TestimonialCard';

const Style1 = ( { attributes } ) => {
	const { testimonials = [], layout } = attributes;

	return (
		<section className="bpsc-spw-section bpsc-spw-style-1">
			<div className="bpsc-spw-container">

				<SectionHeader attributes={ attributes } extraClass="bpsc-spw-header--center" />

				{ testimonials.length > 0 && (
					<div className="bpsc-spw-grid bpsc-spw-masonry">
						{ testimonials.map( ( item ) => (
							<div key={ item.id } className="bpsc-spw-masonry-item">
								<TestimonialCard
									item={ item }
									layout={ layout }
									extraClass={ item.isFeatured ? 'is-featured' : '' }
								/>
							</div>
						) ) }
					</div>
				) }

			</div>
		</section>
	);
};

export default Style1;
