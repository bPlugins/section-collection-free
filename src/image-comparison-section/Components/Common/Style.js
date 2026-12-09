import { getBackgroundCSS, getBoxCSS, getColorsCSS, getTypoCSS } from '../../../../../bpl-tools/utils/getCSS';
import { cssAttributes } from "../../../utils/cssSafe";

const Style = ({ attributes: rawAttributes, id }) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
	const { layout, styles } = attributes;

	const mainSl = `#${id}`;
	const blockSl = `${mainSl} .sjib-compare-section`;
	const containerSl = `${blockSl} .sjib-compare-container`;
	const sectionTitleSl = `${blockSl} .sjib-compare-title`;
	const sectionSubTitleSl = `${blockSl} .sjib-compare-subtitle`;
	const gridContSl = `${blockSl} .sjib-compare-grid `;
	const cardSl = `${blockSl} .sjib-compare-card `;
	const cardTitleSl = `${blockSl} .sjib-compare-caption-title `;
	const cardDescriptionSl = `${blockSl} .sjib-compare-caption-text `;
	const imageConSl = `${blockSl} .sjib-compare-frame`;
	const labelSl = `${blockSl} .sjib-compare-label`;
	const handleSl = `${blockSl} .sjib-compare-handle-line`;
	const knobSl = `${blockSl} .sjib-compare-handle-knob`;

	return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
				
			${getTypoCSS("", styles?.section?.title?.typo)?.googleFontLink}
			${getTypoCSS("", styles?.section?.description?.typo)?.googleFontLink}
			${getTypoCSS("", styles?.card?.title?.typo)?.googleFontLink}
			${getTypoCSS("", styles?.card?.description?.typo)?.googleFontLink}
			${getTypoCSS("", styles?.others?.label?.typo)?.googleFontLink}
				
    	${getTypoCSS(sectionTitleSl, styles?.section?.title?.typo)?.styles}
    	${getTypoCSS(sectionSubTitleSl, styles?.section?.description?.typo)?.styles}
    	${getTypoCSS(cardTitleSl, styles?.card?.title?.typo)?.styles}
    	${getTypoCSS(cardDescriptionSl, styles?.card?.description?.typo)?.styles}
    	${getTypoCSS(labelSl, styles?.others?.label?.typo)?.styles}
		
			${blockSl} {
        ${getBackgroundCSS(styles?.section?.bg)}
        margin:${getBoxCSS(layout?.section?.margin?.desktop)};
        padding:${getBoxCSS(layout?.section?.padding?.desktop)};
        min-height:${layout?.section?.minHeight?.desktop};
			}
			${containerSl} {
        width: 100%;
        max-width: ${layout?.section?.maxWidth?.desktop};
			}
			${sectionTitleSl} {
        color: ${styles?.section?.title?.color};
			}
			${sectionSubTitleSl} {
        color: ${styles?.section?.description?.color};
			}

			${gridContSl} {
        grid-template-columns: repeat(${layout?.cards?.gridCols?.desktop}, 1fr);
				gap:${layout?.cards?.colGap};
			}
			${cardSl} {
        ${getBackgroundCSS(styles?.card?.bg)}
  			border-radius: ${getBoxCSS(layout?.cards?.borderRadius)};
			}
			${cardTitleSl} {
        color: ${styles?.card?.title?.color};
			}
			${cardDescriptionSl} {
        color: ${styles?.card?.description?.color};
			}
			${imageConSl} {
  			height: ${layout?.cards?.cardsMinHeight};
			}
			${labelSl} {
  			${getColorsCSS(styles?.others?.label?.colors)}
			}
			${handleSl} {	
  			background: ${styles?.others?.handle?.color};
			}
			${knobSl} {
  			${getColorsCSS(styles?.others?.handle?.knob)}
			}



		@media  (min-width:641px) and (max-width: 1024px){
			${blockSl} {
        margin:${getBoxCSS(layout?.section?.margin?.tablet)};
        padding:${getBoxCSS(layout?.section?.padding?.tablet)};
        min-height:${layout?.section?.minHeight?.tablet};
			}

			${containerSl} {
        width: 100%;
        max-width: ${layout?.section?.maxWidth?.tablet};
			}

			${gridContSl} {
        grid-template-columns: repeat(${layout?.cards?.gridCols?.tablet}, 1fr);
			}
		} 

    @media (max-width: 640px){
			${blockSl} {
        margin:${getBoxCSS(layout?.section?.margin?.mobile)};
        padding:${getBoxCSS(layout?.section?.padding?.mobile)};
        min-height:${layout?.section?.minHeight?.mobile};
			}

			${containerSl} {
        width: 100%;
        max-width: ${layout?.section?.maxWidth?.mobile};
			}

			${gridContSl} {
        grid-template-columns: repeat(${layout?.cards?.gridCols?.mobile}, 1fr);
			}
    }

	`,
      }}
    />
  );
}
export default Style;