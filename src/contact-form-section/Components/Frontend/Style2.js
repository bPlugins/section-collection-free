// Style 2 - Centered
// Heading and text centred above one narrow form card; the contact details
// become a horizontal strip of icon chips underneath.
import { safeTag } from '../../../utils/security';
import { CfHeading, InfoList, SocialLinks, FormTitle, FinePrint, ContactForm } from '../Common/ContactParts';

const Style2 = ( props ) => {
	const { attributes } = props;
	const { sectionTag, ariaLabel, content, elements, info, hours, social } = attributes;
	const SectionTag = safeTag( sectionTag, 'section' );

	return (
		<SectionTag className="bpsc-cf-section bpsc-cf-style-2" aria-label={ ariaLabel || undefined }>
			<div className="bpsc-cf-wrap">
				<div className="bpsc-cf-head">
					<CfHeading content={ content } elements={ elements } renderHeading={ props.renderHeading } renderText={ props.renderText } />
				</div>
				<div className="bpsc-cf-card">
					<div className="bpsc-cf-formcol">
						<FormTitle content={ content } elements={ elements } />
						<ContactForm { ...props } />
						<FinePrint content={ content } elements={ elements } />
					</div>
				</div>
				{ elements.isInfoPanel && (
					<div className="bpsc-cf-strip">
						<InfoList info={ info } hours={ hours } elements={ elements } isEditor={ props.isEditor } />
						<SocialLinks social={ social } elements={ elements } isEditor={ props.isEditor } />
					</div>
				) }
			</div>
		</SectionTag>
	);
};

export default Style2;
