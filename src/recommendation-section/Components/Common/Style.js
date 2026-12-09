import { getBackgroundCSS, getBoxCSS, getColorsCSS, getTypoCSS } from '../../../../../bpl-tools/utils/getCSS';
import { cssAttributes } from "../../../utils/cssSafe";

const Style = ({ attributes: rawAttributes, id }) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
	const { layout, styles } = attributes;

	const mainSl = `#${id}`;
	const blockSl = `${mainSl} .bpsc-recommendation-section`;
	const sectionTitleSl = `${blockSl} h2`;
	const sectionDescriptionSl = `${blockSl} p`;
	const sectionCatBtnSl = `${blockSl} .filters button`;
	const sliderContSl = `${blockSl} .slider`;
	const sliderNavSl = `${sliderContSl} .bpsc-rec-nav`;
	const sliderCardContSl = `${sliderContSl} .card`;
	const cardCatSl = `${sliderContSl} .category`;
	const cardTitleSl = `${sliderContSl} h3`;
	const cardDescriptionSl = `${sliderContSl} p`;
	const cardRatingSl = `${sliderContSl} .rating `;
	const cardBtnSl = `${sliderContSl} .btn `;

	return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
		
		${getTypoCSS("", styles?.section?.title?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.section?.description?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.section?.catBtn?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.card?.category?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.card?.category?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.card?.title?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.card?.description?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.card?.btn?.typo)?.googleFontLink}
				
   	${getTypoCSS(sectionTitleSl, styles?.section?.title?.typo)?.styles}
   	${
      getTypoCSS(sectionDescriptionSl, styles?.section?.description?.typo)
        ?.styles
    }
		${getTypoCSS(sectionCatBtnSl, styles?.section?.catBtn?.typo)?.styles}
		${getTypoCSS(sliderCardContSl, styles?.card?.category?.typo)?.styles}
		${getTypoCSS(cardCatSl, styles?.card?.category?.typo)?.styles}
		${getTypoCSS(cardTitleSl, styles?.card?.title?.typo)?.styles}
		${getTypoCSS(cardDescriptionSl, styles?.card?.description?.typo)?.styles}
		${getTypoCSS(cardRatingSl, styles?.card?.description?.typo)?.styles}
		${getTypoCSS(cardBtnSl, styles?.card?.btn?.typo)?.styles}

		${blockSl}{
			${getBackgroundCSS(styles?.section?.bg)}
  		margin:${getBoxCSS(layout?.section?.margin?.desktop)};
  		padding:${getBoxCSS(layout?.section?.padding?.desktop)};
		}

		${sectionTitleSl}{
			color:${styles?.section?.title?.color}
		}
		${sectionDescriptionSl}{
			color:${styles?.section?.description?.color}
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

		${sliderContSl}{
			max-width: ${layout?.container?.maxWidth};
		}

		${sliderCardContSl}{
			${getBackgroundCSS(styles?.card?.bg)}
			flex: 0 0 ${layout?.container?.cardWidth?.desktop};
			border-radius: ${getBoxCSS(layout?.container?.borderRadius)};
		}
		${cardCatSl}{
			color:${styles?.card?.category?.color};
		}
		${cardTitleSl}{
			color:${styles?.card?.title?.color};
		}
		${cardDescriptionSl}{
			color:${styles?.card?.description?.color};
		}
		${cardRatingSl}{
			color:${styles?.card?.rating?.color};
		}
		${cardBtnSl}{
			${getColorsCSS(styles?.card?.btn?.colors)}
			&:hover{
				${getColorsCSS(styles?.card?.btn?.hovColors)}
			}
		}
		${sliderNavSl}{
			${getColorsCSS(styles?.card?.navBtn?.colors)}
			&:hover{
				${getColorsCSS(styles?.card?.navBtn?.hovColors)}
			}
		}

		@media  (min-width:641px) and (max-width: 1024px){
			${blockSl}{
				margin:${getBoxCSS(layout?.section?.margin?.tablet)};
				padding:${getBoxCSS(layout?.section?.padding?.tablet)};
			}

			${sliderCardContSl}{
				flex: 0 0 ${layout?.container?.cardWidth?.tablet};
			}
		} 

		@media (max-width: 480px){
			${blockSl}{
				margin:${getBoxCSS(layout?.section?.margin?.mobile)};
				padding:${getBoxCSS(layout?.section?.padding?.mobile)};
			}

			${sliderCardContSl}{
				flex: 0 0 ${layout?.container?.cardWidth?.mobile};
			}
		}

		

	`,
      }}
    />
  );
}
export default Style;