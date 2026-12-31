// Style 5 - Slim Strip
// A single horizontal band: icon + one-line headline on the left, a compact
// inline form on the right. Meant for above the footer or mid-article.
import { safeTag } from '../../../utils/security';
import { NlIcon, NlHeading, SocialProof, SubscribeForm, FinePrint } from '../Common/NewsletterParts';

const Style5 = ( props ) => {
	const { attributes } = props;
	const { sectionTag, ariaLabel, content, elements, avatars } = attributes;
	const SectionTag = safeTag( sectionTag, 'section' );

	return (
		<SectionTag className="bpsc-nl-section bpsc-nl-style-5" aria-label={ ariaLabel || undefined }>
			<div className="bpsc-nl-container bpsc-nl-strip">
				<div className="bpsc-nl-copy">
					<NlIcon elements={ elements } />
					<div className="bpsc-nl-strip-text">
						<NlHeading content={ content } elements={ elements } renderHeading={ props.renderHeading } renderSubheading={ props.renderSubheading } />
						<SocialProof avatars={ avatars } content={ content } elements={ elements } />
					</div>
				</div>
				<div className="bpsc-nl-strip-form">
					<SubscribeForm { ...props } />
					<FinePrint content={ content } elements={ elements } />
				</div>
			</div>
		</SectionTag>
	);
};

export default Style5;
