// Style 1 — Light Badge Grid
// 3-column responsive card grid on pale-grey background.
// Each card: badge image (or text-initial pill fallback), award name (600-weight),
// awarding body (muted grey), year chip, optional description.
// Card hover lifts with subtle box-shadow transition.
import SectionHeader from '../Common/SectionHeader';
import AwardCard from '../Common/AwardCard';

const Style1 = ( { attributes } ) => {
	const { awards = [], elements } = attributes;

	return (
		<section className="bpsc-ars-section bpsc-ars-style-1">
			<div className="bpsc-ars-container">
				<SectionHeader attributes={ attributes } extraClass="bpsc-ars-header--center" />

				{ awards.length > 0 && (
					<div className="bpsc-ars-grid bpsc-ars-s1-grid">
						{ awards.map( ( item ) => (
							<AwardCard
								key={ item.id }
								item={ item }
								elements={ elements }
								extraClass="bpsc-ars-s1-card"
							/>
						) ) }
					</div>
				) }
			</div>
		</section>
	);
};

export default Style1;
