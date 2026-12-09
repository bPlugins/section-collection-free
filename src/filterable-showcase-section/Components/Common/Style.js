import {
  getBackgroundCSS,
  getBoxCSS,
  getColorsCSS,
  getTypoCSS,
} from "../../../../../bpl-tools/utils/getCSS";
import { cssAttributes } from "../../../utils/cssSafe";

const Style = ({ attributes: rawAttributes, id }) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
  const { layout, styles } = attributes;

  const mainSl = `#${id}`;
  const blockSl = `${mainSl} .bpl-fss`;
  const containerSl = `${blockSl} .section`;
  const sectionHeaderSl = `${blockSl} .section-header`;
  const sectionTitleSl = `${sectionHeaderSl} h2`;
  const sectionDescriptionSl = `${sectionHeaderSl} p`;
  const sectionCatBtnSl = `${blockSl} .filter-btn`;
  const sectionSearchFildSl = `${blockSl} .controls input`;
  const gridSl = `${blockSl} .grid`;
  const cardSl = `${blockSl} .card`;
  const cardTitleSl = `${blockSl} h3`;
  const cardDescriptionSl = `${blockSl} p`;
  const cardOverlayBtn = `${blockSl} .overlayBtn`;

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
				
		${getTypoCSS("", styles?.section?.title?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.section?.description?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.section?.catBtn?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.section?.searchFild?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.card?.title?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.card?.description?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.card?.btn?.typo)?.googleFontLink}
		
   	${getTypoCSS(sectionTitleSl, styles?.section?.title?.typo)?.styles}
   	${
      getTypoCSS(sectionDescriptionSl, styles?.section?.description?.typo)
        ?.styles
    }
   	${getTypoCSS(sectionCatBtnSl, styles?.section?.catBtn?.typo)?.styles}
   	${getTypoCSS(sectionSearchFildSl, styles?.section?.searchFild?.typo)?.styles}
   	${getTypoCSS(cardTitleSl, styles?.card?.title?.typo)?.styles}
   	${getTypoCSS(cardDescriptionSl, styles?.card?.description?.typo)?.styles}
   	${getTypoCSS(cardOverlayBtn, styles?.card?.btn?.typo)?.styles}
		
		${blockSl}{
			${getBackgroundCSS(styles?.section?.bg)}
  		margin:${getBoxCSS(layout?.section?.margin?.desktop)};
  		padding:${getBoxCSS(layout?.section?.padding?.desktop)};
		}

		${containerSl}{
			max-width:${layout?.container?.maxWidth};
		}
		${gridSl}{
  		grid-template-columns:repeat(${layout?.container?.columns?.desktop},1fr);
		}
		${sectionTitleSl}{
			color:${styles?.section?.title?.color};
		}
		${sectionDescriptionSl}{
			color:${styles?.section?.description?.color};
		}

		${sectionCatBtnSl}{
			${getColorsCSS(styles?.section?.catBtn?.norColors)}
			&:hover {
					${getColorsCSS(styles?.section?.catBtn?.hovColors)}
				}
			&.active {
					${getColorsCSS(styles?.section?.catBtn?.actColors)}
				}
			
		}
			
		${sectionSearchFildSl}{
			${getColorsCSS(styles?.section?.searchFild?.colors)}
			&::placeholder{
    		color: ${styles?.section?.searchFild?.placeholderColor};
  		}
		}
		${cardSl}{
			${getBackgroundCSS(styles?.card?.bg)}
			border-radius:${getBoxCSS(layout?.container?.borderRadius)};
			min-height: ${layout?.container.minHeight?.desktop}
		}
		${cardTitleSl}{
			color:${styles?.card?.title?.color};
		}
		${cardDescriptionSl}{
			color:${styles?.card?.description?.color};
		}
		${cardOverlayBtn}{
			${getColorsCSS(styles?.card?.btn?.colors)}
			&:hover {
					${getColorsCSS(styles?.card?.btn?.hovColors)}
				}
		}

		@media  (min-width:641px) and (max-width: 1024px){
			${blockSl}{
				margin:${getBoxCSS(layout?.section?.margin?.tablet)};
				padding:${getBoxCSS(layout?.section?.padding?.tablet)};
			}

			${gridSl}{
				grid-template-columns:repeat(${layout?.container?.columns?.tablet},1fr);
			}

			${cardSl}{
				min-height: ${layout?.container.minHeight?.tablet}
			}
		} 

		@media (max-width: 480px){
			${blockSl}{
				margin:${getBoxCSS(layout?.section?.margin?.mobile)};
				padding:${getBoxCSS(layout?.section?.padding?.mobile)};
			}

			${gridSl}{
				grid-template-columns:repeat(${layout?.container?.columns?.mobile},1fr);
			}

			${cardSl}{
				min-height: ${layout?.container.minHeight?.mobile}
			}
		}


	`,
      }}
    />
  );
};
export default Style;
