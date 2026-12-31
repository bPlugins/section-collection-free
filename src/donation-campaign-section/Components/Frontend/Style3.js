// Style 3 - Centered card with a circular progress ring and big raised number.
import { safeTag } from '../../../utils/security';
import { DcHead, GoalMeter, CampaignStats, DonatePanel, FinePrint } from '../Common/DonationParts';

const Style3 = ( props ) => {
	const { attributes, isEditor } = props;
	const { sectionTag, ariaLabel, content, elements, meter } = attributes;
	const SectionTag = safeTag( sectionTag, 'section' );
	const head = <DcHead content={ content } elements={ elements } renderHeading={ props.renderHeading } renderSubheading={ props.renderSubheading } />;
	const gauge = <GoalMeter content={ content } elements={ elements } meter={ meter } isEditor={ isEditor } />;
	const stats = <CampaignStats content={ content } elements={ elements } />;
	const fine = <FinePrint content={ content } elements={ elements } />;

	return (
		<SectionTag className="bpsc-dc-section bpsc-dc-style-3" aria-label={ ariaLabel || undefined }>
			<div className="bpsc-dc-container">
				<div className="bpsc-dc-card bpsc-dc-centered">
					{ head }
					{ gauge }
					{ stats }
					<DonatePanel attributes={ attributes } isEditor={ isEditor } layout="stack" />
					{ fine }
				</div>
			</div>
		</SectionTag>
	);
};

export default Style3;
