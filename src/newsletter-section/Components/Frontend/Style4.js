// Style 4 - Image Side
// A rounded card: a tall image / illustration on one side, the form column on
// the other. On mobile the image stacks above the form.
import { safeTag } from '../../../utils/security';
import { NlIcon, NlHeading, NlImage, BenefitList, SocialProof, SubscribeForm, FinePrint } from '../Common/NewsletterParts';

const Style4 = ( props ) => {
	const { attributes } = props;
	const { sectionTag, ariaLabel, content, elements, benefits, avatars } = attributes;
	const SectionTag = safeTag( sectionTag, 'section' );

	return (
		<SectionTag className="bpsc-nl-section bpsc-nl-style-4" aria-label={ ariaLabel || undefined }>
			<div className="bpsc-nl-container">
				<div className="bpsc-nl-card bpsc-nl-media-card">
					<NlImage content={ content } elements={ { ...elements, isImage: true } } />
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

export default Style4;
