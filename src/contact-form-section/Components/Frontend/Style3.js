// Style 3 - Dark Panel
// A full dark section: the info panel is a raised dark card beside a form
// with dark inputs, light labels and an accent glow on focus.
import { safeTag } from '../../../utils/security';
import { CfHeading, InfoList, SocialLinks, FormTitle, FinePrint, ContactForm } from '../Common/ContactParts';

const Style3 = ( props ) => {
	const { attributes } = props;
	const { sectionTag, ariaLabel, content, elements, info, hours, social, layout } = attributes;
	const SectionTag = safeTag( sectionTag, 'section' );
	const hasPanel = !! elements.isInfoPanel;

	return (
		<SectionTag className="bpsc-cf-section bpsc-cf-style-3" aria-label={ ariaLabel || undefined }>
			<div className="bpsc-cf-wrap">
				<div className={ `bpsc-cf-split bpsc-cf-pos-${ 'right' === layout?.panelPosition ? 'right' : 'left' }${ hasPanel ? '' : ' bpsc-cf-solo' }` }>
					{ hasPanel && (
						<aside className="bpsc-cf-panel">
							<span className="bpsc-cf-glow" aria-hidden="true" />
							<CfHeading content={ content } elements={ elements } renderHeading={ props.renderHeading } renderText={ props.renderText } />
							<InfoList info={ info } hours={ hours } elements={ elements } isEditor={ props.isEditor } />
							<SocialLinks social={ social } elements={ elements } isEditor={ props.isEditor } />
						</aside>
					) }
					<div className="bpsc-cf-formcol">
						<FormTitle content={ content } elements={ elements } />
						<ContactForm { ...props } />
						<FinePrint content={ content } elements={ elements } />
					</div>
				</div>
			</div>
		</SectionTag>
	);
};

export default Style3;
