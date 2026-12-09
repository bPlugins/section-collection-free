import { getBackgroundCSS, getBoxCSS, getTypoCSS } from '../../../../../bpl-tools/utils/getCSS';
import { cssAttributes } from "../../../utils/cssSafe";

const Style = ({ attributes: rawAttributes, id }) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
	const { styles, layout } = attributes;

	const mainSl = `#${id}`;
	const blockSl = `${mainSl} .bpsc-storytelling-section`;
	const upperPartSl = `${blockSl} .hero`;
	const sectionTitleSl = `${blockSl} .hero h2`;
	const sectionDescriptionSl = `${blockSl} .hero p`;
	const lowerPartSl = `${blockSl} .story-container`;
	const storyTextContSl = `${lowerPartSl} .story-text`;
	const chapterMetaSl = `${storyTextContSl} .chapter-meta`;
	const storyTitleSl = `${storyTextContSl} h3`;
	const storyDescriptionSl = `${storyTextContSl} .story-description`;
	const storyQuoteSl = `${storyTextContSl} .quote`;
	const imageContSl = `${blockSl} .story-media`;
	const imageOverlaySl = `${imageContSl} .image-overlay`;

	return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
		
		${getTypoCSS("", styles?.section?.header?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.section?.description?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.story?.chapterMeta?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.story?.title?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.story?.description?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.story?.quote?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.story?.overlay?.typo)?.googleFontLink}
				
   	${getTypoCSS(sectionTitleSl, styles?.section?.header?.typo)?.styles}
   	${
      getTypoCSS(sectionDescriptionSl, styles?.section?.description?.typo)
        ?.styles
    }
   	${getTypoCSS(chapterMetaSl, styles?.story?.chapterMeta?.typo)?.styles}
   	${getTypoCSS(storyTitleSl, styles?.story?.title?.typo)?.styles}
   	${getTypoCSS(storyDescriptionSl, styles?.story?.description?.typo)?.styles}
   	${getTypoCSS(storyQuoteSl, styles?.story?.quote?.typo)?.styles}
   	${getTypoCSS(imageOverlaySl, styles?.story?.overlay?.typo)?.styles}


		${blockSl} {
  		margin:${getBoxCSS(layout?.section?.margin?.desktop)};
  		padding:${getBoxCSS(layout?.section?.padding?.desktop)};
		}

		${upperPartSl}{
			${getBackgroundCSS(styles?.section?.upperBg)}
		}

		${sectionTitleSl}{
			color:${styles?.section?.header?.color};
		}

		${sectionDescriptionSl}{
			color:${styles?.section?.description?.color};
		}

		${lowerPartSl}{
			${getBackgroundCSS(styles?.section?.lowerBg)}
		}

		${chapterMetaSl}{
			color:${styles?.story?.chapterMeta?.color};
		}
		${storyTitleSl}{
			color:${styles?.story?.title?.color};
		}
		${storyDescriptionSl}{
			color:${styles?.story?.description?.color};
		}
		${storyQuoteSl}{
			color:${styles?.story?.quote?.color};
			border-left: 4px solid ${styles?.story?.quoteBorderColor};
		}

		${imageContSl}{
			border-radius: ${getBoxCSS(layout?.imageContainer?.borderRadius)};
		}

		${imageOverlaySl}{
			color:${styles?.story?.overlay?.color};
		}

		@media  (min-width:641px) and (max-width: 1024px){
			${blockSl} {
				margin:${getBoxCSS(layout?.section?.margin?.tablet)};
				padding:${getBoxCSS(layout?.section?.padding?.tablet)};
			}
		} 

		@media (max-width: 480px){
			${blockSl} {
				margin:${getBoxCSS(layout?.section?.margin?.mobile)};
				padding:${getBoxCSS(layout?.section?.padding?.mobile)};
			}
		}

	`,
      }}
    />
  );
}
export default Style;