// Style 2 - Split with Benefits
// Left: heading, check-mark benefit list and social-proof avatars.
// Right: a white card with the stacked form (optional name + consent).
import { safeTag } from '../../../utils/security';
import { NlIcon, NlHeading, BenefitList, SocialProof, SubscribeForm, FinePrint } from '../Common/NewsletterParts';

const Style2 = ( props ) => {
	const { attributes } = props;
	const { sectionTag, ariaLabel, content, elements, benefits, avatars } = attributes;
	const SectionTag = safeTag( sectionTag, 'section' );

	return (
		<SectionTag className="bpsc-nl-section bpsc-nl-style-2" aria-label={ ariaLabel || undefined }>
			<div className="bpsc-nl-container bpsc-nl-split">
				<div className="bpsc-nl-copy">
					<NlIcon elements={ elements } />
					<NlHeading content={ content } elements={ elements } renderHeading={ props.renderHeading } renderSubheading={ props.renderSubheading } />
					<BenefitList benefits={ benefits } elements={ elements } />
					<SocialProof avatars={ avatars } content={ content } elements={ elements } />
				</div>
				<div className="bpsc-nl-card bpsc-nl-form-card">
					<SubscribeForm { ...props } />
					<FinePrint content={ content } elements={ elements } />
				</div>
			</div>
		</SectionTag>
	);
};

export default Style2;
