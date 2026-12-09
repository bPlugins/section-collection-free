import { getBoxCSS } from "../../../../../bpl-tools/utils/getCSS";
import { mobileBreakpoint, tabBreakpoint } from "../../../../../bpl-tools/utils/data";
import { cssAttributes } from "../../../utils/cssSafe";

// 2.0.15: tablet and phone values used their own breakpoints (641–1024px / up to 480px), so 481–640px screens got
// the desktop height and padding — now the plugin's standard breakpoints; the Text Align setting now works; new
// Image Overlay and Background Color settings.
const Style = ({ attributes: rawAttributes, id }) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
  const { layout, alignment, textAlign, overlay, bgColor } = attributes;
  const s = layout?.section || {};

  const mainSl = `#${id}`;
  const sectionSl = `${mainSl} .bpsc-fis-parallax-container`;
  const textSl = `${sectionSl} .text-layer`;

  const block = ( d ) => `
    ${sectionSl}{
      min-height:${s?.minHeight?.[ d ]};
      margin:${getBoxCSS(s?.margin?.[ d ])};
    }
    ${textSl}{
      padding:${getBoxCSS(s?.padding?.[ d ])};
    }`;

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
        ${block( "desktop" )}
        ${textSl}{
          justify-content: ${alignment || "center"};
          text-align: ${textAlign || "center"};
        }
        ${bgColor ? `${sectionSl}{ background: ${bgColor}; }` : ""}
        ${overlay ? `${sectionSl} .bpsc-fis-overlay{ background: ${overlay}; }` : ""}
        ${tabBreakpoint}{ ${block( "tablet" )} }
        ${mobileBreakpoint}{ ${block( "mobile" )} }
	`,
      }}
    />
  );
};
export default Style;
