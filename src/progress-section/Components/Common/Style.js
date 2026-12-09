import { getBackgroundCSS, getBorderCSS, getBoxCSS, getColorsCSS, getTypoCSS } from '../../../../../bpl-tools/utils/getCSS';
import { cssAttributes } from "../../../utils/cssSafe";

const Style = ({ attributes: rawAttributes, id }) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
	const { layout, styles } = attributes;

	const mainSl = `#${id}`;
	const blockSl = `${mainSl} .progress-dashboard-wrapper`;
	const contSl = `${blockSl} .progress-dashboard`;
	const gridSl = `${contSl} .progress-grid`;
	const statPanelSl = `${gridSl} .stats-panel`;
	const statPanelTitleSl = `${statPanelSl} h2`;
	const statPanelSubSl = `${statPanelSl} .section-sub`;
	const statValueSl = `${statPanelSl} .circle-percent`;
	const statLabelSl = `${statPanelSl} .circle-label`;
	const statCardSl = `${statPanelSl} .stat-item`;
	const statCardValueSl = `${statCardSl} .stat-number`;
	const statCardlabelSl = `${statCardSl} .stat-label`;
	const statNoticSl = `${statPanelSl} .motivation`;
	const tasksPanelSl = `${gridSl} .tasks-panel`;
	const taskPanelTitleSl = `${gridSl} h2`;
	const taskFieldSl = `${tasksPanelSl} .add-task-form `;
	const taskPanelAddBtnSl = `${tasksPanelSl} .bplsc-btn-primary `;
	const taskPanelCatBtnSl = `${tasksPanelSl} .filter-chip `;
	const taskPanelTaskSl = `${tasksPanelSl} .task-item `;
	const taskPanelTaskTextSl = `${tasksPanelSl} .task-text`;
	const taskPanelMarkIconSl = `${tasksPanelSl} .task-check`;

	return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
			${getTypoCSS("", styles?.statPanel?.title?.typo)?.googleFontLink}
			${getTypoCSS("", styles?.statPanel?.subTitle?.typo)?.googleFontLink}
			${getTypoCSS("", styles?.statPanel?.progress?.value?.typo)?.googleFontLink}
			${getTypoCSS("", styles?.statPanel?.progress?.label?.typo)?.googleFontLink}
			${getTypoCSS("", styles?.statPanel?.statCard?.text?.typo)?.googleFontLink}
			${getTypoCSS("", styles?.statPanel?.notice?.typo)?.googleFontLink}
			${getTypoCSS("", styles?.taskPanel?.title?.typo)?.googleFontLink}
			${getTypoCSS("", styles?.taskPanel?.title?.typo)?.googleFontLink}
			${getTypoCSS("", styles?.taskPanel?.addBtn?.typo)?.googleFontLink}
			${getTypoCSS("", styles?.taskPanel?.catBtn?.typo)?.googleFontLink}
				
   		${getTypoCSS(statPanelTitleSl, styles?.statPanel?.title?.typo)?.styles}
   		${getTypoCSS(statPanelSubSl, styles?.statPanel?.subTitle?.typo)?.styles}
   		${getTypoCSS(statValueSl, styles?.statPanel?.progress?.value?.typo)?.styles}
   		${getTypoCSS(statLabelSl, styles?.statPanel?.progress?.label?.typo)?.styles}
   		${
        getTypoCSS(statCardlabelSl, styles?.statPanel?.statCard?.text?.typo)
          ?.styles
      }
   		${getTypoCSS(statNoticSl, styles?.statPanel?.notice?.typo)?.styles}
   		${getTypoCSS(taskPanelTitleSl, styles?.taskPanel?.title?.typo)?.styles}
   		${getTypoCSS(taskPanelAddBtnSl, styles?.taskPanel?.addBtn?.typo)?.styles}
   		${getTypoCSS(taskPanelCatBtnSl, styles?.taskPanel?.catBtn?.typo)?.styles}
		
			${blockSl}{
				${getBackgroundCSS(styles?.sectionBg)}
  		  margin:${getBoxCSS(layout?.section?.margin?.desktop)};
  		  padding:${getBoxCSS(layout?.section?.padding?.desktop)};
  		  min-height:${layout?.section?.minHeight?.desktop};
			}

			${contSl}{
				width: ${layout?.container?.maxWidth?.desktop};
			}

			${statPanelSl}{
				${getBackgroundCSS(styles?.statPanel?.bg)}

				h2{
					color:${styles?.statPanel?.title?.color};
				}
			}

			${statPanelSubSl}{
				color:${styles?.statPanel?.subTitle?.color};
			}
			${statValueSl}{
				color:${styles?.statPanel?.progress?.value?.color};
			}
			${statLabelSl}{
				color:${styles?.statPanel?.progress?.label?.color};
			}
			${statCardSl}{
				background: ${styles?.statPanel?.statCard?.bgColor};
			}
			${statCardValueSl}{
				color: ${styles?.statPanel?.statCard?.value}
			}
			${statCardlabelSl}{
				color: ${styles?.statPanel?.statCard?.text?.color}
			}
			${statNoticSl}{
				${getColorsCSS(styles?.statPanel?.notice?.colors)}
			}

			${statPanelSl}, ${tasksPanelSl} {
				border-radius:${getBoxCSS(layout?.container?.borderRadius)};
			}

			${tasksPanelSl}{
				${getBackgroundCSS(styles?.taskPanel?.bg)}

				h2{
					color:${styles?.taskPanel?.title?.color};
				}
			}

			${taskFieldSl} input{
				${getBorderCSS(styles?.taskPanel?.taskField?.border)}
				 background: ${styles?.taskPanel?.taskField?.bg};
				 color:${styles?.taskPanel?.taskField?.color};
				 &::Placeholder{
				 color:${styles?.taskPanel?.taskField?.placeholderColor};
				 }
			}

			${taskPanelAddBtnSl}{
				${getColorsCSS(styles?.taskPanel?.addBtn?.colors)}
			}
			${taskPanelCatBtnSl}{
				${getColorsCSS(styles?.taskPanel?.catBtn?.normalColors)}
				&.active {
					${getColorsCSS(styles?.taskPanel?.catBtn?.activeColors)}
				}
			}

			${taskPanelTaskSl}{
				background: ${styles?.taskPanel?.task?.bg};
			}
			${taskPanelTaskTextSl}{
				color:${styles?.taskPanel?.task?.color};
				&.completed{
					color:${styles?.taskPanel?.task?.doneColor};
				}
			}

			${taskPanelMarkIconSl}{
				accent-color: ${styles?.taskPanel?.task?.mark};
			}
			${blockSl} .progress-circle-fill {
				stroke: ${styles?.statPanel?.progress?.indicator || "#8b5cf6"};
			}
			/* Borders, ring track, notice stripe and focus follow the chosen colours
			   (they were fixed light grey / white / blue and stood out on dark or warm designs) */
			${blockSl} .progress-circle-bg {
				stroke: color-mix(in srgb, ${styles?.statPanel?.progress?.indicator || "#8b5cf6"} 16%, transparent);
			}
			${blockSl} .stats-panel,
			${blockSl} .stat-item {
				border-color: color-mix(in srgb, ${styles?.statPanel?.title?.color || "#1f2a44"} 10%, transparent);
			}
			${blockSl} .tasks-panel,
			${blockSl} .task-item {
				border-color: color-mix(in srgb, ${styles?.taskPanel?.title?.color || "#1f2a44"} 10%, transparent);
			}
			${blockSl} .motivation {
				border-left-color: ${styles?.statPanel?.progress?.indicator || "#3b82f6"};
			}
			${blockSl} .add-task-form input:focus {
				border-color: ${styles?.statPanel?.progress?.indicator || "#3b82f6"};
			}

		@media  (min-width:641px) and (max-width: 1024px){
			${blockSl}{
  		  margin:${getBoxCSS(layout?.section?.margin?.tablet)};
  		  padding:${getBoxCSS(layout?.section?.padding?.tablet)};
  		  min-height:${layout?.section?.minHeight?.tablet};
			}

			${contSl}{
				width: ${layout?.container?.maxWidth?.tablet};
			}
		} 

		@media (max-width: 480px){
			${blockSl}{
  		  margin:${getBoxCSS(layout?.section?.margin?.mobile)};
  		  padding:${getBoxCSS(layout?.section?.padding?.mobile)};
  		  min-height:${layout?.section?.minHeight?.mobile};
			}

			${contSl}{
				width: ${layout?.container?.maxWidth?.mobile};
			}
		}
			
	
	`,
      }}
    />
  );
}
export default Style;