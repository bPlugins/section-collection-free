// Style 1 - Photo left, campaign card right (bar meter, amount chips).
import { safeTag } from '../../../utils/security';
import { DcHead, DcImage, GoalMeter, CampaignStats, DonatePanel, FinePrint } from '../Common/DonationParts';

const Style1 = ( props ) => {
	const { attributes, isEditor } = props;
	const { sectionTag, ariaLabel, content, elements, meter } = attributes;
	const SectionTag = safeTag( sectionTag, 'section' );
	const head = <DcHead content={ content } elements={ elements } renderHeading={ props.renderHeading } renderSubheading={ props.renderSubheading } />;
	const gauge = <GoalMeter content={ content } elements={ elements } meter={ meter } isEditor={ isEditor } />;
	const stats = <CampaignStats content={ content } elements={ elements } />;
	const fine = <FinePrint content={ content } elements={ elements } />;

	return (
		<SectionTag className="bpsc-dc-section bpsc-dc-style-1" aria-label={ ariaLabel || undefined }>
			<div className="bpsc-dc-container">
				<div className={ `bpsc-dc-split${ elements.isImage ? ' has-image' : '' }` }>
					<DcImage content={ content } elements={ elements } />
					<div className="bpsc-dc-card">
						{ head }
						{ gauge }
						{ stats }
						<DonatePanel attributes={ attributes } isEditor={ isEditor } layout="stack" />
						{ fine }
					</div>
				</div>
			</div>
		</SectionTag>
	);
};

export default Style1;
