import { getBackgroundCSS, getBoxCSS } from '../../../../../bpl-tools/utils/getCSS';
import { cssAttributes } from "../../../utils/cssSafe";

const Style = ({ attributes: rawAttributes, id }) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
	const { styles, layout } = attributes;

	const mainSl = `#${id}`;
	const blockSl = `${mainSl} .bpsc-chartBlock`;
	const chartSectionSl = `${mainSl} .chart-section `;
	const chartContSl = `${chartSectionSl} .chart-container `;
	const canvashSl = `${chartContSl} .bpsc-chart-canvas`;
	const dataPanelSl = `${chartSectionSl} .data-panel`;
	const dataLabelSl = `${dataPanelSl} .item-label`;
	const dataValueSl = `${dataPanelSl} .item-value`;
	

	return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
		
		${blockSl}{
			${getBackgroundCSS(styles?.sectionBg)}
      margin:${getBoxCSS(layout?.section?.margin?.desktop)};
      padding:${getBoxCSS(layout?.section?.padding?.desktop)};
      min-height:${layout?.section?.minHeight?.desktop};
		}
		${chartSectionSl}{
			max-width: ${layout?.chartCont?.maxWidth?.desktop || layout?.chartCont?.maxWidth || "1400px"};
			margin: 0 auto;
		}
		${canvashSl}{
			${getBackgroundCSS(styles?.chart?.bg)}
		}
		${canvashSl}{
			border-radius:${getBoxCSS(layout?.chartCont?.borderRadius)};
		}
		${dataPanelSl}{
			border-radius:${getBoxCSS(layout?.chartCont?.borderRadius)};
		}
		${dataPanelSl}{
			${getBackgroundCSS(styles?.dataPanel?.bg)}
			h4{
				color:${styles?.dataPanel?.headerColor};
			}
		}
		${dataLabelSl}{
			color:${styles?.dataPanel?.labelColor}
		}
		${dataValueSl}{
			color:${styles?.dataPanel?.valueColor}
		}
		${dataPanelSl}{
			color:${styles?.dataPanel?.labelColor};
		}
		@media (max-width: 1024px) {
			${blockSl}{
				margin:${getBoxCSS(layout?.section?.margin?.tablet)};
				padding:${getBoxCSS(layout?.section?.padding?.tablet)};
				min-height:${layout?.section?.minHeight?.tablet};
			}
			${chartSectionSl}{ max-width: ${layout?.chartCont?.maxWidth?.tablet || "100%"}; }
		}
		@media (max-width: 640px) {
			${blockSl}{
				margin:${getBoxCSS(layout?.section?.margin?.mobile)};
				padding:${getBoxCSS(layout?.section?.padding?.mobile)};
				min-height:${layout?.section?.minHeight?.mobile};
			}
			${chartSectionSl}{ max-width: ${layout?.chartCont?.maxWidth?.mobile || "100%"}; }
		}

	`,
      }}
    />
  );
}
export default Style;