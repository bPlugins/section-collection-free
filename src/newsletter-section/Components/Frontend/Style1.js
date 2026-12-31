// Style 1 - Centered Classic
// Icon, eyebrow, heading and sub-heading centred above one inline
// input + button pill, fine print underneath, on a soft tinted band.
import { safeTag } from '../../../utils/security';
import { NlIcon, NlHeading, BenefitList, SocialProof, SubscribeForm, FinePrint } from '../Common/NewsletterParts';

const Style1 = ( props ) => {
	const { attributes } = props;
	const { sectionTag, ariaLabel, content, elements, benefits, avatars } = attributes;
	const SectionTag = safeTag( sectionTag, 'section' );

	return (
		<SectionTag className="bpsc-nl-section bpsc-nl-style-1" aria-label={ ariaLabel || undefined }>
			<div className="bpsc-nl-container">
				<div className="bpsc-nl-copy">
					<NlIcon elements={ elements } />
					<NlHeading content={ content } elements={ elements } renderHeading={ props.renderHeading } renderSubheading={ props.renderSubheading } />
					<BenefitList benefits={ benefits } elements={ elements } />
					<SubscribeForm { ...props } />
					<FinePrint content={ content } elements={ elements } />
					<SocialProof avatars={ avatars } content={ content } elements={ elements } />
				</div>
			</div>
		</SectionTag>
	);
};

export default Style1;
