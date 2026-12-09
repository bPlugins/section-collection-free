import {
  getBackgroundCSS,
  getBoxCSS,
  getColorsCSS,
  getTypoCSS,
} from "../../../../../bpl-tools/utils/getCSS";
import { mobileBreakpoint, tabBreakpoint } from "../../../../../bpl-tools/utils/data";
import { cssAttributes } from "../../../utils/cssSafe";

// 2.0.15: tablet and phone values used their own breakpoints (481–640px got desktop values) — now the standard
// ones; the hover rules used CSS nesting; missing style values no longer stop the block from rendering; new Image Fit setting (fill the box for photos).

const Style = ({ attributes: rawAttributes, id }) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
  const { styles, layout, alignment } = attributes;
  const { section, featureItems } = layout || {};
  const {
    sectionBg,
    featureItemsBg,
    featureItemsHovShadow,
    title,
    description,
    list,
    overviewBg,
    overviewFeature,
    overviewTitle,
    btnStyle,
  } = styles || {};

  const mainSl = `#${id}`;
  const sectionSl = `${mainSl} .bp-sc-feature-overview-section`;
  const featureItemsSl = `${mainSl} .product-card`;
  const titleSl = `${mainSl} .product-title `;
  const descriptionSl = `${mainSl} .product-description `;
  const featuresSl = `${mainSl} .product-features `;
  const overviewSl = `${mainSl} .product-overview `;
  const overviewTitleSl = `${mainSl} .overview-title`;
  const overviewFeaturesSl = `${mainSl} .overview-stats`;
  const BtnSl = `${mainSl} .cta-button`;

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
				
		${getTypoCSS("", title?.typo)?.googleFontLink}
		${getTypoCSS("", description?.typo)?.googleFontLink}
		${getTypoCSS("", list?.typo)?.googleFontLink}
		${getTypoCSS("", overviewTitle?.typo)?.googleFontLink}
		${getTypoCSS("", overviewFeature?.typo)?.googleFontLink}
		${getTypoCSS("", btnStyle?.typo)?.googleFontLink}
		
    ${getTypoCSS(titleSl, title?.typo)?.styles}
    ${getTypoCSS(descriptionSl, description?.typo)?.styles}
    ${getTypoCSS(featureItemsSl, list?.typo)?.styles}
    ${getTypoCSS(overviewTitleSl, overviewTitle?.typo)?.styles}
    ${getTypoCSS(overviewFeaturesSl, overviewFeature?.typo)?.styles}
    ${getTypoCSS(BtnSl, btnStyle?.typo)?.styles}
		
		${sectionSl} {
			${getBackgroundCSS(sectionBg)}
			margin:${getBoxCSS(section?.margin?.desktop)};
			padding:${getBoxCSS(section?.padding?.desktop)};
			min-height: ${section?.minHeight?.desktop};
			align-items: ${alignment};
		}
		${featureItemsSl} {
			${getBackgroundCSS(featureItemsBg)}
			margin:${getBoxCSS(featureItems?.margin?.desktop)};
			padding:${getBoxCSS(featureItems?.padding?.desktop)};
			width: ${featureItems?.width?.desktop};
		}
		${featureItemsSl}:hover {
			box-shadow: 0 10px 60px ${featureItemsHovShadow};
		}
		${attributes?.featureItem?.imageFit === "cover" ? `${mainSl} .product-image{ object-fit: cover; } ${mainSl} .product-image-container{ min-height: 260px; }` : ""}
		${titleSl}{
			color:${title?.color};
		}
		${descriptionSl}{
			color:${description?.color};
		}
		${featuresSl}{
			color:${list?.color};
		}
		${overviewSl}{
			background-color:${overviewBg};
		}
		${overviewTitleSl}{
			color:${overviewTitle?.color};
		}
		${overviewFeaturesSl}{
			color:${overviewFeature?.color};
		}
		${BtnSl}{
			${getColorsCSS(btnStyle?.colors)}
		}
		${BtnSl}:hover, ${BtnSl}:focus-visible{
			${getColorsCSS(btnStyle?.hovColors)}
		}

		${tabBreakpoint}{
							${sectionSl} {
								margin:${getBoxCSS(section?.margin?.tablet)};
								padding:${getBoxCSS(section?.padding?.tablet)};
								min-height: ${section?.minHeight?.tablet};
							}

							${featureItemsSl} {
								margin:${getBoxCSS(featureItems?.margin?.tablet)};
								padding:${getBoxCSS(featureItems?.padding?.tablet)};
								width: ${featureItems?.width?.tablet};
							}
				} 
		
	
	
		${mobileBreakpoint}{
						${sectionSl} {
							margin:${getBoxCSS(section?.margin?.mobile)};
							padding:${getBoxCSS(section?.padding?.mobile)};
							min-height: ${section?.minHeight?.mobile};
						}

						${featureItemsSl} {
							margin:${getBoxCSS(featureItems?.margin?.mobile)};
							padding:${getBoxCSS(featureItems?.padding?.mobile)};
							width: ${featureItems?.width?.mobile};
						}
		}

	`,
      }}
    />
  );
};
export default Style;
