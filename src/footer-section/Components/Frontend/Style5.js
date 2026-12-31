// Style 5 — Boxed Card
// The whole footer sits inside a rounded, elevated card inset from the page
// edge (via sectionMargin + sectionRadius + sectionShadow), with a floating
// circular back-to-top button anchored to the card's corner.
import { safeTag } from '../../../utils/security';
import { FooterBrand, FooterColumns, FooterSocialRow, FooterBottomBar, FooterBackToTop } from '../Common/FooterParts';

const Style5 = ( { attributes, isEditor } ) => {
	const { sectionTag, ariaLabel, content, elements, columns, social, legalLinks, backToTop } = attributes;
	const SectionTag = safeTag( sectionTag, 'footer' );

	return (
		<SectionTag className="bpsc-footer-section bpsc-footer-style-5" aria-label={ ariaLabel || undefined }>
			<div className="bpsc-footer-container">
				<div className="bpsc-footer-top">
					<FooterBrand content={ content } elements={ elements } isEditor={ isEditor } />
					{ elements.isColumns && (
						<FooterColumns columns={ columns } isEditor={ isEditor } />
					) }
				</div>
				{ elements.isSocial && (
					<FooterSocialRow social={ social } isEditor={ isEditor } />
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

export default Style5;
