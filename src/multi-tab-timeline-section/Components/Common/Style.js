import { getBackgroundCSS, getBoxCSS, getColorsCSS, getTypoCSS } from '../../../../../bpl-tools/utils/getCSS';
import { cssAttributes } from "../../../utils/cssSafe";

const Style = ({ attributes: rawAttributes, id }) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
	const { layout, styles } = attributes;
	const mainSl = `#${id}`;
	const blockSl = `${mainSl} .multi-tab-timeline`;
	const containerSl = `${blockSl} .container`;
	const sectionTitleSl = `${blockSl} header h2`;
	const sectionSubTitleSl = `${blockSl} .subtitle`;
	const tabButtonsSl = `${blockSl} .tab`;
	const alltabButtonSl = `${blockSl} .all-tab.active`;
	const timelineContentSl = `${blockSl} .timeline-content`;
	const yearSl = `${blockSl} .year`;
	const tagSl = `${blockSl} .tab-badge`;
	const cardTitleSl = `${timelineContentSl} h3`;
	const cardDescriptionSl = `${timelineContentSl} p`;



	
	return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
			
			${getTypoCSS("", styles?.sectionHeader?.title?.typo)?.googleFontLink}
			${getTypoCSS("", styles?.sectionHeader?.description?.typo)?.googleFontLink}
			${getTypoCSS("", styles?.cards?.year?.typo)?.googleFontLink}
			${getTypoCSS("", styles?.cards?.tag?.typo)?.googleFontLink}
			${getTypoCSS("", styles?.cards?.title?.typo)?.googleFontLink}
			${getTypoCSS("", styles?.cards?.description?.typo)?.googleFontLink}
				
   	 	${getTypoCSS(sectionTitleSl, styles?.sectionHeader?.title?.typo)?.styles}
   	 	${getTypoCSS(sectionSubTitleSl, styles?.sectionHeader?.description?.typo)?.styles}
   	 	${getTypoCSS(yearSl, styles?.cards?.year?.typo)?.styles}
   	 	${getTypoCSS(tagSl, styles?.cards?.tag?.typo)?.styles}
   	 	${getTypoCSS(cardTitleSl, styles?.cards?.title?.typo)?.styles}
   	 	${getTypoCSS(cardDescriptionSl, styles?.cards?.description?.typo)?.styles}

			${blockSl}{
				--mtt-accent: ${styles?.theme?.even};
				${getBackgroundCSS(styles?.sectionBg)}
				margin:${getBoxCSS(layout?.section?.margin?.desktop)};
				padding:${getBoxCSS(layout?.section?.padding?.desktop)};
			}

			${containerSl}{
				max-width: ${layout?.section?.maxWidth?.desktop};
			}

			${sectionTitleSl}{
				color:${styles?.sectionHeader?.title?.color};
			}

			${sectionSubTitleSl}{
				color:${styles?.sectionHeader?.description?.color};
			}

			${tabButtonsSl}{
				${getColorsCSS(styles?.tabs?.colors)}
			}
			${tabButtonsSl}:hover{
				${getColorsCSS(styles?.tabs?.hovColors)}
			}

			${tabButtonsSl}.active {
				${getColorsCSS(styles?.tabs?.activeColors?.otherTabColors)}
			}
			${alltabButtonSl} {
				${getColorsCSS(styles?.tabs?.activeColors?.allTabColors)}
			}

			${timelineContentSl}{
				${getBackgroundCSS(styles?.cardBg)}
				border-left: 4px solid ${styles?.theme?.even};
			}

			${blockSl} .timeline-item:nth-child(odd) .timeline-content{
				border-right: 4px solid ${styles?.theme?.odd};
				border-left: none;
			}

			${blockSl} .timeline-item:nth-child(odd)::after {
				border-color: ${styles?.theme?.odd} !important;
			}

			${blockSl} .timeline-item:nth-child(even)::after {
				border-color: ${styles?.theme?.even} !important;
			}

			${yearSl}{
				color: ${styles?.cards?.year?.color}
			}

			${blockSl} .timeline-item:nth-child(odd) .year {
				background: ${styles?.theme?.odd};
			}

			${blockSl} .timeline-item:nth-child(even) .year {
				background: ${styles?.theme?.even};
			}

			${tagSl}{
				${getColorsCSS(styles?.cards?.tag?.colors)}
			}

			${cardTitleSl}{
				color:${styles?.cards?.title?.color};
			}

			${cardDescriptionSl}{
				color:${styles?.cards?.description?.color};
			}

			@media (max-width: 1024px) {
				${blockSl}{
					margin:${getBoxCSS(layout?.section?.margin?.tablet)};
					padding:${getBoxCSS(layout?.section?.padding?.tablet)};
				}
				${containerSl}{
					max-width: ${layout?.section?.maxWidth?.tablet};
				}
			}

			/* one column: every card gets its colour bar on the side facing the line */
			@media (max-width: 900px) {
				${blockSl} .timeline-item:nth-child(odd) .timeline-content{
					border-right: none;
					border-left: 4px solid ${styles?.theme?.odd};
				}
			}

			@media (max-width: 767px) {
				${blockSl}{
					margin:${getBoxCSS(layout?.section?.margin?.mobile)};
					padding:${getBoxCSS(layout?.section?.padding?.mobile)};
				}
				${containerSl}{
					max-width: ${layout?.section?.maxWidth?.mobile};
				}
			}

	`,
      }}
    />
  );
}
export default Style;