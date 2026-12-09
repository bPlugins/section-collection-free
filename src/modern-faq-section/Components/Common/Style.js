import {
  getBackgroundCSS,
  getBorderCSS,
  getBoxCSS,
  getColorsCSS,
  getTypoCSS,
} from "../../../../../bpl-tools/utils/getCSS";
import { cssAttributes } from "../../../utils/cssSafe";

const Style = ({ attributes: rawAttributes, id }) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
  const { styles, layout, alignment } = attributes;

  const mainSl = `#${id}`;
  const sectionSl = `${mainSl} .bpl-sc-mfaq-section`;
  const containerSl = `${mainSl} .faq-container`;
  const upperPartSl = `${containerSl} .faq-header`;
  const titleSl = `${containerSl} .faq-header .faq-title`;
  const subTitleSl = `${containerSl} .faq-header .faq-subtitle`;
  const searchBarSl = `${containerSl} .search-box`;
  const searchIconSl = `${containerSl} .search-icon`;
  const searchClearBtnSl = `${containerSl} .clear-search`;
  const catBtnsSl = `${containerSl} .category-btn`;
  const catTitleSl = `${containerSl} .faq-category .faq-cat-title`;
  const questionContSl = `${containerSl} .faq-item`;
  const questionSl = `${containerSl} .faq-question`;
  const quesTSl = `${containerSl} .faq-question .faq-q-title`;
  const plusIconSl = `${containerSl} .faq-icon`;
  const answerContSl = `${containerSl} .faq-answer`;
  const answerSl = `${containerSl} .faq-answer p`;

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
				
		${getTypoCSS("", styles?.container?.title?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.container?.subTitle?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.container?.catBtn?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.container?.catTitle?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.container?.question?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.container?.answer?.typo)?.googleFontLink}
		
    ${getTypoCSS(titleSl, styles?.container?.title?.typo)?.styles}
    ${getTypoCSS(subTitleSl, styles?.container?.subTitle?.typo)?.styles}
    ${getTypoCSS(catBtnsSl, styles?.container?.catBtn?.typo)?.styles}
    ${getTypoCSS(catTitleSl, styles?.container?.catTitle?.typo)?.styles}
    ${getTypoCSS(quesTSl, styles?.container?.question?.typo)?.styles}
    ${getTypoCSS(answerSl, styles?.container?.answer?.typo)?.styles}

		
		${sectionSl}{
			${getBackgroundCSS(styles?.section?.background)}
			margin:${getBoxCSS(layout?.section?.margin?.desktop)};
			padding:${getBoxCSS(layout?.section?.padding?.desktop)};
			justify-content:${alignment};
		}
		${upperPartSl}{
			${getBackgroundCSS(styles?.container?.upperBg)}
		}
		${titleSl}{
			color:${styles?.container?.title?.color};
		}
		${subTitleSl}{
			color:${styles?.container?.subTitle?.color};
		}
		${searchBarSl}{
			background:${styles?.container?.searchBar?.background};
		}
		${searchBarSl} input{
			color:${styles?.container?.searchBar?.color};
		}
		${searchBarSl} input::placeholder{
			color:${styles?.container?.searchBar?.color};
		}
		${searchIconSl}{
			color:${styles?.container?.searchBar?.iconColor};
		}
		${searchClearBtnSl}{
			color:${styles?.container?.searchBar?.btnColor};
		}
		${catBtnsSl}{
			${getBorderCSS(styles?.container?.catBtn?.border)}
			${getColorsCSS(styles?.container?.catBtn?.colors)}
			&:hover {
				${getColorsCSS(styles?.container?.catBtn?.hoverColors)}
				}
				&.active{
					${getColorsCSS(styles?.container?.catBtn?.activeColors)}
  			}
		}

		${containerSl}{
			${getBackgroundCSS(styles?.container?.lowerBg)}
			margin:${getBoxCSS(layout?.container?.margin?.desktop)};
			padding:${getBoxCSS(layout?.container?.padding?.desktop)};
			border-radius:${getBoxCSS(layout?.container?.borderRadius)};
		}
		${catTitleSl}{
			color:${styles?.container?.catTitle?.color};
		}
		${questionContSl}{
			${getBorderCSS(styles?.container?.question?.border)}
			}
			${questionSl}{
				${getColorsCSS(styles?.container?.question?.colors)}
			}
			${questionSl}:hover, ${questionSl}:focus-visible{
				${getColorsCSS(styles?.container?.question?.hoverColors)}
			}
			${quesTSl}{
				color:${styles?.container?.question?.colors?.color};
			}
			${questionSl}:hover .faq-q-title, ${questionSl}:focus-visible .faq-q-title{
				color:${styles?.container?.question?.hoverColors?.color};
			}
		${plusIconSl}{
     	color:${styles?.container?.plusIcon?.color};
		 	font-size: ${styles?.container?.plusIcon?.size};
		}
			${answerContSl}{
				${getColorsCSS(styles?.container?.answer?.colors)}
			}
			${answerSl}{
				color:${styles?.container?.answer?.colors?.color};
			}

			@media  (min-width:641px) and (max-width: 1024px){
				${sectionSl}{
					margin:${getBoxCSS(layout?.section?.margin?.tablet)};
					padding:${getBoxCSS(layout?.section?.padding?.tablet)};
				}

				${containerSl}{
					margin:${getBoxCSS(layout?.container?.margin?.tablet)};
					padding:${getBoxCSS(layout?.container?.padding?.tablet)};
				}
			} 

			@media (max-width: 480px){
				${sectionSl}{
					margin:${getBoxCSS(layout?.section?.margin?.mobile)};
					padding:${getBoxCSS(layout?.section?.padding?.mobile)};
				}
				${containerSl}{
					margin:${getBoxCSS(layout?.container?.margin?.mobile)};
					padding:${getBoxCSS(layout?.container?.padding?.mobile)};
				}
			}
	`,
      }}
    />
  );
};
export default Style;
