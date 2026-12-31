// Style 3 — Dark Mega Footer
// A large CTA heading/sub-heading strip up top, link columns below, brand +
// social row, then the bottom bar. Dark background throughout.
import { safeTag } from '../../../utils/security';
import { FooterBrand, FooterHeadingCta, FooterColumns, FooterSocialRow, FooterBottomBar, FooterBackToTop } from '../Common/FooterParts';

const Style3 = ( { attributes, isEditor, renderHeading, renderSubheading } ) => {
	const { sectionTag, ariaLabel, content, elements, columns, social, legalLinks, backToTop, cta } = attributes;
	const SectionTag = safeTag( sectionTag, 'footer' );

	return (
		<SectionTag className="bpsc-footer-section bpsc-footer-style-3" aria-label={ ariaLabel || undefined }>
			<div className="bpsc-footer-container">
				<FooterHeadingCta
					content={ content }
					elements={ elements }
					cta={ cta }
					isEditor={ isEditor }
					renderHeading={ renderHeading }
					renderSubheading={ renderSubheading }
				/>
				{ elements.isColumns && (
					<FooterColumns columns={ columns } isEditor={ isEditor } />
				) }
				<div className="bpsc-footer-brand-row">
					<FooterBrand content={ content } elements={ elements } isEditor={ isEditor } />
					{ elements.isSocial && (
						<FooterSocialRow social={ social } isEditor={ isEditor } />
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

export default Style3;
