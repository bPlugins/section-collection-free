// Style 2 — Centered Minimal
// Centered logo, one wrapping row of inline links (columns are flattened —
// this style is for small sites/portfolios that don't need grouped columns),
// centered social row, centered copyright.
import { safeTag } from '../../../utils/security';
import { FooterBrand, FooterColumns, FooterSocialRow, FooterBottomBar, FooterBackToTop } from '../Common/FooterParts';

const Style2 = ( { attributes, isEditor } ) => {
	const { sectionTag, ariaLabel, content, elements, columns, social, legalLinks, backToTop } = attributes;
	const SectionTag = safeTag( sectionTag, 'footer' );

	return (
		<SectionTag className="bpsc-footer-section bpsc-footer-style-2" aria-label={ ariaLabel || undefined }>
			<div className="bpsc-footer-container bpsc-footer-centered">
				<FooterBrand content={ content } elements={ elements } isEditor={ isEditor } className="bpsc-footer-brand-centered" />
				{ elements.isColumns && (
					<FooterColumns columns={ columns } isEditor={ isEditor } flatten />
				) }
				{ elements.isSocial && (
					<FooterSocialRow social={ social } isEditor={ isEditor } className="bpsc-footer-social-centered" />
				) }
				{ elements.isBottomBar && (
					<FooterBottomBar content={ content } elements={ elements } legalLinks={ legalLinks } isEditor={ isEditor } />
				) }
			</div>
			{ elements.isBackToTop && (
				<FooterBackToTop backToTop={ backToTop } isEditor={ isEditor } />
			) }
		</SectionTag>
	);
};

export default Style2;
