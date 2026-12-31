// Style 2 - Full-width banner: story and thermometer left, inline chips and button right.
import { safeTag } from '../../../utils/security';
import { DcHead, GoalMeter, CampaignStats, DonatePanel, FinePrint } from '../Common/DonationParts';

const Style2 = ( props ) => {
	const { attributes, isEditor } = props;
	const { sectionTag, ariaLabel, content, elements, meter } = attributes;
	const SectionTag = safeTag( sectionTag, 'section' );
	const head = <DcHead content={ content } elements={ elements } renderHeading={ props.renderHeading } renderSubheading={ props.renderSubheading } />;
	const gauge = <GoalMeter content={ content } elements={ elements } meter={ meter } isEditor={ isEditor } />;
	const stats = <CampaignStats content={ content } elements={ elements } />;
	const fine = <FinePrint content={ content } elements={ elements } />;

	return (
		<SectionTag className="bpsc-dc-section bpsc-dc-style-2" aria-label={ ariaLabel || undefined }>
			<div className="bpsc-dc-container">
				<div className="bpsc-dc-card bpsc-dc-banner">
					<div className="bpsc-dc-banner-main">
						{ head }
						{ gauge }
						{ stats }
					</div>
					<div className="bpsc-dc-banner-side">
						<DonatePanel attributes={ attributes } isEditor={ isEditor } layout="inline" />
						{ fine }
					</div>
				</div>
			</div>
		</SectionTag>
	);
};

export default Style2;
