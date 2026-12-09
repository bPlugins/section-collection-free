import { getBackgroundCSS, getBoxCSS, getMultiShadowCSS, getTypoCSS } from '../../../../../bpl-tools/utils/getCSS';
import { cssAttributes } from "../../../utils/cssSafe";

/**
 * Section background defaults.
 *
 * `getBackgroundCSS()` leaves `background-size` unset when the user has not
 * picked one, which means the browser default `auto` — a small image would sit
 * at its natural size instead of filling the section. Default to `cover` /
 * centred / non-repeating while letting an explicit choice pass through.
 * Copied from `pro/page-flip-lookbook-section/Components/Common/Style.js`.
 */
function withBackgroundDefaults( bg ) {
	if ( ! bg || 'image' !== bg.type ) return bg;
	return {
		...bg,
		size: bg.size || 'cover',
		position: bg.position || 'center center',
		repeat: bg.repeat || 'no-repeat',
	};
}

const Style = ( { attributes: rawAttributes, id } ) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
	const {
		background,
		sectionPadding,
		sectionMargin,
		sectionRadius,
		sectionShadow,
		contentMaxWidth,
		logoStyle,
		brandNameStyle,
		taglineStyle,
		headingStyle,
		subheadingStyle,
		ctaStyle,
		columnHeadingStyle,
		linkStyle,
		socialIconStyle,
		legalLinkStyle,
		bottomBarStyle,
		backToTopStyle,
	} = attributes;

	const mainSl          = `#${ id }`;
	// Section background / padding / margin / radius / shadow live on the
	// FULL-WIDTH band (.bpsc-footer-section) — never on the constrained
	// container below — or the background shrinks to the container width
	// instead of spanning the section.
	const sectionSl       = `${ mainSl } .bpsc-footer-section`;
	const containerSl     = `${ sectionSl } .bpsc-footer-container`;
	const logoSl          = `${ sectionSl } .bpsc-footer-logo img`;
	const brandNameSl     = `${ sectionSl } .bpsc-footer-brand-name`;
	const taglineSl       = `${ sectionSl } .bpsc-footer-tagline`;
	const headingSl       = `${ sectionSl } .bpsc-footer-heading`;
	const subheadingSl    = `${ sectionSl } .bpsc-footer-subheading`;
	const ctaBtnSl        = `${ sectionSl } .bpsc-footer-cta-btn`;
	const columnHeadingSl = `${ sectionSl } .bpsc-footer-column-heading`;
	const linkSl          = `${ sectionSl } .bpsc-footer-link, ${ sectionSl } .bpsc-footer-links-flat a`;
	const socialBtnSl     = `${ sectionSl } .bpsc-footer-social-btn`;
	const legalLinkSl     = `${ sectionSl } .bpsc-footer-legal-link`;
	const bottomBarSl     = `${ sectionSl } .bpsc-footer-bottom-bar`;
	const copyrightSl     = `${ sectionSl } .bpsc-footer-copyright`;
	const backToTopSl     = `${ sectionSl } .bpsc-footer-back-to-top`;

	const socialSize = socialIconStyle?.size || '18px';

	return (
		<style
			dangerouslySetInnerHTML={ {
				__html: `
				${ getTypoCSS( '', brandNameStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', taglineStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', headingStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', subheadingStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', ctaStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', columnHeadingStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', linkStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', legalLinkStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', bottomBarStyle?.typo )?.googleFontLink || '' }

				${ getTypoCSS( brandNameSl, brandNameStyle?.typo )?.styles || '' }
				${ getTypoCSS( taglineSl, taglineStyle?.typo )?.styles || '' }
				${ getTypoCSS( headingSl, headingStyle?.typo )?.styles || '' }
				${ getTypoCSS( subheadingSl, subheadingStyle?.typo )?.styles || '' }
				${ getTypoCSS( ctaBtnSl, ctaStyle?.typo )?.styles || '' }
				${ getTypoCSS( columnHeadingSl, columnHeadingStyle?.typo )?.styles || '' }
				${ getTypoCSS( linkSl, linkStyle?.typo )?.styles || '' }
				${ getTypoCSS( legalLinkSl, legalLinkStyle?.typo )?.styles || '' }
				${ getTypoCSS( bottomBarSl, bottomBarStyle?.typo )?.styles || '' }

				${ sectionSl } {
					position: relative;
					${ getBackgroundCSS( withBackgroundDefaults( background ) ) }
					padding: ${ getBoxCSS( sectionPadding?.desktop ) };
					margin: ${ getBoxCSS( sectionMargin?.desktop ) };
					border-radius: ${ sectionRadius || 0 }px;
					box-shadow: ${ getMultiShadowCSS( sectionShadow ) };
				}

				${ containerSl } {
					max-width: ${ contentMaxWidth?.desktop || '1200px' };
					margin: 0;
					margin-inline: auto;
					position: relative;
				}

				${ logoSl } {
					display: block;
					max-width: ${ logoStyle?.maxWidth || '140px' };
					max-height: ${ logoStyle?.maxHeight || '48px' };
					width: auto;
					height: auto;
				}

				${ brandNameSl } { color: ${ brandNameStyle?.color }; }
				${ taglineSl }   { color: ${ taglineStyle?.color }; }
				${ headingSl }   { color: ${ headingStyle?.color }; }
				${ subheadingSl } { color: ${ subheadingStyle?.color }; }

				${ ctaBtnSl } {
					background-color: ${ ctaStyle?.backgroundColor };
					color: ${ ctaStyle?.textColor };
					border-radius: ${ getBoxCSS( ctaStyle?.borderRadius ) };
					padding: ${ getBoxCSS( ctaStyle?.padding?.desktop ) };
				}
				${ ctaBtnSl }:hover {
					background-color: ${ ctaStyle?.hoverBackgroundColor };
					color: ${ ctaStyle?.hoverTextColor };
				}

				${ columnHeadingSl } { color: ${ columnHeadingStyle?.color }; }

				${ linkSl } { color: ${ linkStyle?.color }; }
				${ sectionSl } .bpsc-footer-link:hover, ${ sectionSl } .bpsc-footer-links-flat a:hover { color: ${ linkStyle?.hoverColor }; }

				${ socialBtnSl } {
					color: ${ socialIconStyle?.color };
					background-color: ${ socialIconStyle?.bg };
					border-radius: ${ getBoxCSS( socialIconStyle?.borderRadius ) };
					width: calc( ${ socialSize } * 2 );
					height: calc( ${ socialSize } * 2 );
				}
				${ socialBtnSl } svg {
					width: ${ socialSize };
					height: ${ socialSize };
				}
				${ socialBtnSl }:hover {
					color: ${ socialIconStyle?.hoverColor };
					background-color: ${ socialIconStyle?.hoverBg };
				}

				${ legalLinkSl } { color: ${ legalLinkStyle?.color }; }
				${ legalLinkSl }:hover { color: ${ legalLinkStyle?.hoverColor }; }

				${ bottomBarSl } {
					background-color: ${ bottomBarStyle?.bg };
					border-top: 1px solid ${ bottomBarStyle?.borderColor };
				}
				${ copyrightSl } { color: ${ bottomBarStyle?.textColor }; }

				${ backToTopSl } {
					background-color: ${ backToTopStyle?.bg };
					color: ${ backToTopStyle?.iconColor };
					width: ${ backToTopStyle?.size || '44px' };
					height: ${ backToTopStyle?.size || '44px' };
					border-radius: ${ getBoxCSS( backToTopStyle?.borderRadius ) };
				}
				${ backToTopSl }:hover {
					background-color: ${ backToTopStyle?.hoverBg };
					color: ${ backToTopStyle?.hoverIconColor };
				}

				@media (min-width: 641px) and (max-width: 1024px) {
					${ sectionSl } {
						padding: ${ getBoxCSS( sectionPadding?.tablet ) };
						margin: ${ getBoxCSS( sectionMargin?.tablet ) };
					}
					${ containerSl } {
						max-width: ${ contentMaxWidth?.tablet || contentMaxWidth?.desktop || '100%' };
					}
					${ ctaBtnSl } {
						padding: ${ getBoxCSS( ctaStyle?.padding?.tablet ) };
					}
				}

				@media (max-width: 640px) {
					${ sectionSl } {
						padding: ${ getBoxCSS( sectionPadding?.mobile ) };
						margin: ${ getBoxCSS( sectionMargin?.mobile ) };
					}
					${ containerSl } {
						max-width: ${ contentMaxWidth?.mobile || '100%' };
					}
					${ ctaBtnSl } {
						padding: ${ getBoxCSS( ctaStyle?.padding?.mobile ) };
					}
				}
			` } }
		/>
	);
};

export default Style;
