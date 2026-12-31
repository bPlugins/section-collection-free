// Style 3 - Dark Card
// A rounded dark panel inside the page width with a soft gradient glow,
// large heading and an inline form with a glass-style input.
import { safeTag } from '../../../utils/security';
import { NlIcon, NlHeading, BenefitList, SocialProof, SubscribeForm, FinePrint } from '../Common/NewsletterParts';

const Style3 = ( props ) => {
	const { attributes } = props;
	const { sectionTag, ariaLabel, content, elements, benefits, avatars } = attributes;
	const SectionTag = safeTag( sectionTag, 'section' );

	return (
		<SectionTag className="bpsc-nl-section bpsc-nl-style-3" aria-label={ ariaLabel || undefined }>
			<div className="bpsc-nl-container">
				<div className="bpsc-nl-card bpsc-nl-panel">
					<span className="bpsc-nl-glow" aria-hidden="true" />
					<div className="bpsc-nl-copy">
						<NlIcon elements={ elements } />
						<NlHeading content={ content } elements={ elements } renderHeading={ props.renderHeading } renderSubheading={ props.renderSubheading } />
						<BenefitList benefits={ benefits } elements={ elements } />
						<SubscribeForm { ...props } />
						<FinePrint content={ content } elements={ elements } />
						<SocialProof avatars={ avatars } content={ content } elements={ elements } />
					</div>
				</div>
			</div>
		</SectionTag>
	);
};

export default Style3;
