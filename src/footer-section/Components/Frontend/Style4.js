// Style 4 — Split Two-Column
// Left: brand + short heading/CTA + social. Right: all link columns grouped
// together in one row.
import { safeTag } from '../../../utils/security';
import { FooterBrand, FooterHeadingCta, FooterColumns, FooterSocialRow, FooterBottomBar, FooterBackToTop } from '../Common/FooterParts';

const Style4 = ( { attributes, isEditor, renderHeading, renderSubheading } ) => {
	const { sectionTag, ariaLabel, content, elements, columns, social, legalLinks, backToTop, cta } = attributes;
	const SectionTag = safeTag( sectionTag, 'footer' );

	return (
		<SectionTag className="bpsc-footer-section bpsc-footer-style-4" aria-label={ ariaLabel || undefined }>
			<div className="bpsc-footer-container bpsc-footer-split">
				<div className="bpsc-footer-split-left">
					<FooterBrand content={ content } elements={ elements } isEditor={ isEditor } />
					<FooterHeadingCta
						content={ content }
						elements={ elements }
						cta={ cta }
						isEditor={ isEditor }
						renderHeading={ renderHeading }
						renderSubheading={ renderSubheading }
					/>
					{ elements.isSocial && (
						<FooterSocialRow social={ social } isEditor={ isEditor } />
					) }
				</div>
				<div className="bpsc-footer-split-right">
					{ elements.isColumns && (
						<FooterColumns columns={ columns } isEditor={ isEditor } />
					) }
				</div>
			</div>
			{ elements.isBottomBar && (
				<div className="bpsc-footer-container">
					<FooterBottomBar content={ content } elements={ elements } legalLinks={ legalLinks } isEditor={ isEditor } />
				</div>
			) }
			{ elements.isBackToTop && (
				<FooterBackToTop backToTop={ backToTop } isEditor={ isEditor } />
			) }
		</SectionTag>
	);
};

export default Style4;
