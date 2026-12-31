// Style 4 - Image Background
// Full-bleed photo (or a layered SVG landscape) under a deep overlay; the info
// text sits directly on the image, the form in a translucent white card.
import { safeTag } from '../../../utils/security';
import { CfHeading, InfoList, SocialLinks, FormTitle, FinePrint, ContactForm } from '../Common/ContactParts';
import Scene from '../Common/Scene';

const Style4 = ( props ) => {
	const { attributes } = props;
	const { sectionTag, ariaLabel, content, elements, info, hours, social, layout } = attributes;
	const SectionTag = safeTag( sectionTag, 'section' );
	const hasPanel = !! elements.isInfoPanel;
	const image = content.image;

	return (
		<SectionTag className="bpsc-cf-section bpsc-cf-style-4" aria-label={ ariaLabel || undefined }>
			<div className="bpsc-cf-bg" aria-hidden="true">
				{ image?.url
					? <img className="bpsc-cf-bg-img" src={ image.url } alt="" loading="lazy" />
					: <Scene /> }
				<span className="bpsc-cf-overlay" />
			</div>
			<div className="bpsc-cf-wrap">
				<div className={ `bpsc-cf-split bpsc-cf-pos-${ 'right' === layout?.panelPosition ? 'right' : 'left' }${ hasPanel ? '' : ' bpsc-cf-solo' }` }>
					{ hasPanel && (
						<aside className="bpsc-cf-panel">
							<CfHeading content={ content } elements={ elements } renderHeading={ props.renderHeading } renderText={ props.renderText } />
							<InfoList info={ info } hours={ hours } elements={ elements } isEditor={ props.isEditor } />
							<SocialLinks social={ social } elements={ elements } isEditor={ props.isEditor } />
						</aside>
					) }
					<div className="bpsc-cf-card">
						<div className="bpsc-cf-formcol">
							<FormTitle content={ content } elements={ elements } />
							<ContactForm { ...props } />
							<FinePrint content={ content } elements={ elements } />
						</div>
					</div>
				</div>
			</div>
		</SectionTag>
	);
};

export default Style4;
