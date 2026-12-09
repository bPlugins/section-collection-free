import {
  getBackgroundCSS,
  getBorderCSS,
  getBoxCSS,
  getColorsCSS,
  getTypoCSS
} from "../../../../../bpl-tools/utils/getCSS";
import { mobileBreakpoint, tabBreakpoint } from "../../../../../bpl-tools/utils/data";
import { cssAttributes } from "../../../utils/cssSafe";

// 2.0.15: the card images were set with page-wide rules (.box-1 …), so with two Flip Box sections on a page the
// second one's images replaced the first one's — they are now scoped to the block; tablet and phone values used
// their own breakpoints (481–640px got desktop values) — now the standard ones; new Image Overlay setting (was a
// fixed 35% black) and a colour for the new back-side text; the button hover used CSS nesting.
const Style = ({ attributes: rawAttributes, id }) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
  const { boxes, layout, styles } = attributes;
  const mainSl = `#${id}`;
  const pluginSl = `${mainSl} .bpl-scfbs`;

  const ov = styles?.overlay || "rgba(0, 0, 0, 0.35)";
  const genarteBoxImageCSS = () => {
    if (!boxes || !Array.isArray(boxes)) return "";

    return boxes
      .map((box, index) => {
        const i = index + 1;
        const frontImg = box?.images?.front || "";
        const backImg = box?.images?.back || "";

        return `
                ${pluginSl} .box-${i} .flipbox-front {
                    ${frontImg ? `background-image: url(${ JSON.stringify( String( frontImg ) ) });` : ""}
                }
                ${pluginSl} .box-${i} .flipbox-back {
                    ${backImg ? `background-image: url(${ JSON.stringify( String( backImg ) ) });` : ""}
                }
            `;
      })
      .join("\n");
  };


  const boxesGridSl = `${pluginSl} .boxes-grid `;
  const flipBoxContSl = `${pluginSl} .flipbox-container `;
  const iconSl = `${pluginSl} .icon svg`;
  const titleSl = `${pluginSl} .title`;
  const descriptionSl = `${pluginSl} .description`;
  const buttonSl = `${pluginSl} .flipbox-button `;

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
        
		    ${getTypoCSS("", styles?.title?.typo)?.googleFontLink}
		    ${getTypoCSS("", styles?.description?.typo)?.googleFontLink}
		    ${getTypoCSS("", styles?.button?.typo)?.googleFontLink}
		
        ${getTypoCSS(titleSl, styles?.title?.typo)?.styles}
        ${getTypoCSS(descriptionSl, styles?.description?.typo)?.styles}
        ${getTypoCSS(buttonSl, styles?.button?.typo)?.styles}

        ${pluginSl}{
          ${getBackgroundCSS(styles?.sectionBg)}
          margin:${getBoxCSS(layout?.section?.margin?.desktop)};
          padding:${getBoxCSS(layout?.section?.padding?.desktop)};
          min-height:${layout?.section?.minHeight?.desktop};
        }
        ${boxesGridSl}{
			    grid-template-columns: repeat(${layout?.boxes?.gridCols?.desktop}, 1fr);
			    gap: ${layout?.boxes?.colGap};
        }
        ${flipBoxContSl}{
			    min-height: ${layout?.boxes?.boxesMinHeight};
        }

        ${iconSl}{
				  width: ${styles?.icon?.size};
				  height: ${styles?.icon?.size};
          color:${styles?.icon?.color};
        }
        ${titleSl}{
          color:${styles?.title?.color};
        }
        ${descriptionSl}{
          color:${styles?.description?.color};
        }

        ${buttonSl}{
          ${getBorderCSS(styles?.button?.border)}
          ${getColorsCSS(styles?.button?.colors?.normalColors)}
        }
        ${buttonSl}:hover, ${buttonSl}:focus-visible{
          ${getColorsCSS(styles?.button?.colors?.hovColors)}
        }
        ${pluginSl} .flipbox-overlay{ background: ${ov}; }
        ${pluginSl} .bpsc-fb-backtext{ color: ${styles?.backText?.color || styles?.description?.color || "#fff"}; }

        ${genarteBoxImageCSS()}

        ${tabBreakpoint}{
          ${pluginSl}{
            margin:${getBoxCSS(layout?.section?.margin?.tablet)};
            padding:${getBoxCSS(layout?.section?.padding?.tablet)};
            min-height:${layout?.section?.minHeight?.tablet};
          }
          ${boxesGridSl}{
            grid-template-columns: repeat(${
              layout?.boxes?.gridCols?.tablet
            }, 1fr);
          }
			  } 

        ${mobileBreakpoint}{
          ${pluginSl}{
            margin:${getBoxCSS(layout?.section?.margin?.mobile)};
            padding:${getBoxCSS(layout?.section?.padding?.mobile)};
            min-height:${layout?.section?.minHeight?.mobile};
          }
          ${boxesGridSl}{
            grid-template-columns: repeat(${
              layout?.boxes?.gridCols?.mobile
            }, 1fr);
          }
        }
	`,
      }}
    />
  );
};
export default Style;
