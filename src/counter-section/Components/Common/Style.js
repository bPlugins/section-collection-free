import { getBackgroundCSS, getBorderCSS, getBoxCSS, getTypoCSS } from '../../../../../bpl-tools/utils/getCSS';
import { mobileBreakpoint, tabBreakpoint } from '../../../../../bpl-tools/utils/data';
import { cssAttributes } from "../../../utils/cssSafe";

// 2.0.15: tablet and phone values used their own breakpoints (641–1024px / up to 480px), so 481–640px screens got
// desktop sizes — now the plugin's standard breakpoints; the icon border and colour were applied to every <span>
// in a card (so also to text inside it) — now only to the icon.

const Style = ({ attributes: rawAttributes, id }) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
	const { layout, alignment, styles } = attributes;
	

	const mainSl = `#${id}`;
	const blockSl = `${mainSl} .bpl-sc-cs`;
	const cardCont = `${blockSl} .counter`;
	const cardSl = `${cardCont} .list-item`;
	const iconContSl = `${cardCont} .list-item .svg-icon`;
	const iconSl = `${iconContSl} svg`;
	const countSl = `${cardCont} .list-item .bpsc-cs-value`;
	const labelSl = `${cardCont} .list-item .bpsc-cs-label`;

	return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
				
		${getTypoCSS("", styles?.count?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.label?.typo)?.googleFontLink}
				
    ${getTypoCSS(countSl, styles?.count?.typo)?.styles}
    ${getTypoCSS(labelSl, styles?.label?.typo)?.styles}
		
		${blockSl} {
			${getBackgroundCSS(styles?.sectionBg)}
			margin:${getBoxCSS(layout?.section?.margin.desktop)};
			padding:${getBoxCSS(layout?.section?.padding.desktop)};
			min-height:${layout?.section?.minHeight?.desktop};
		}

		${cardCont}{
			gap:${layout?.section?.gap};
	    justify-content: ${alignment};
		}

		${cardSl}{
			${getBackgroundCSS(styles?.cardBg)}
			${getBorderCSS(styles?.cardBorder)}
			width:${layout?.cards?.width?.desktop};
			min-height:${layout?.cards?.minHeight?.desktop};
			border-radius:${getBoxCSS(layout?.cards?.borderRadius)};
		}

		${iconContSl}{
			${getBorderCSS(styles?.icon?.border)}
			color:${styles?.icon?.color};
		}

		${iconSl}{
			height:${layout?.cards?.iconSize};
			width:${layout?.cards?.iconSize};
		}

		${countSl}{
			color:${styles?.count?.color};
		}

		${labelSl}{
			color:${styles?.label?.color};
		}

		${tabBreakpoint}{
			${blockSl} {
				margin:${getBoxCSS(layout?.section?.margin.tablet)};
				padding:${getBoxCSS(layout?.section?.padding.tablet)};
				min-height:${layout?.section?.minHeight?.tablet};
			}

			${cardSl}{
				width:${layout?.cards?.width?.tablet};
				min-height:${layout?.cards?.minHeight?.tablet};
			}
		} 

    ${mobileBreakpoint}{
			${blockSl} {
				margin:${getBoxCSS(layout?.section?.margin.mobile)};
				padding:${getBoxCSS(layout?.section?.padding.mobile)};
				min-height:${layout?.section?.minHeight?.mobile};
			}

			${cardSl}{
				width:${layout?.cards?.width?.mobile};
				min-height:${layout?.cards?.minHeight?.mobile};
			}
    }

	`,
      }}
    />
  );
}
export default Style;