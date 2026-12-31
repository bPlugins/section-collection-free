// Style 5 - Minimal
// No cards or shadows: a big plain heading, a form with underline-only inputs,
// and the contact details in one quiet row beneath, set off by thin rules.
import { safeTag } from '../../../utils/security';
import { CfHeading, InfoList, SocialLinks, FormTitle, FinePrint, ContactForm } from '../Common/ContactParts';

const Style5 = ( props ) => {
	const { attributes } = props;
	const { sectionTag, ariaLabel, content, elements, info, hours, social } = attributes;
	const SectionTag = safeTag( sectionTag, 'section' );

	return (
		<SectionTag className="bpsc-cf-section bpsc-cf-style-5" aria-label={ ariaLabel || undefined }>
			<div className="bpsc-cf-wrap">
				<div className="bpsc-cf-head">
					<CfHeading content={ content } elements={ elements } renderHeading={ props.renderHeading } renderText={ props.renderText } />
				</div>
				<div className="bpsc-cf-formcol">
					<FormTitle content={ content } elements={ elements } />
					<ContactForm { ...props } />
					<FinePrint content={ content } elements={ elements } />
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

export default Style5;
