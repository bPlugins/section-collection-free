// Style 1 — Classic 4-Column
// Brand block (logo, tagline, social) on the left, link columns on the right,
// full-width bottom bar with copyright + legal links.
import { safeTag } from '../../../utils/security';
import { FooterBrand, FooterColumns, FooterSocialRow, FooterBottomBar, FooterBackToTop } from '../Common/FooterParts';

const Style1 = ( { attributes, isEditor } ) => {
	const { sectionTag, ariaLabel, content, elements, columns, social, legalLinks, backToTop } = attributes;
	const SectionTag = safeTag( sectionTag, 'footer' );

	return (
		<SectionTag className="bpsc-footer-section bpsc-footer-style-1" aria-label={ ariaLabel || undefined }>
			<div className="bpsc-footer-container">
				<div className="bpsc-footer-top bpsc-footer-top-classic">
					<div className="bpsc-footer-brand-col">
						<FooterBrand content={ content } elements={ elements } isEditor={ isEditor } />
						{ elements.isSocial && (
							<FooterSocialRow social={ social } isEditor={ isEditor } />
						) }
					</div>
					{ elements.isColumns && (
						<FooterColumns columns={ columns } isEditor={ isEditor } />
					) }
				</div>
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

export default Style1;
