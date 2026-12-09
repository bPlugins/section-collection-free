import {
  getBackgroundCSS,
  getBoxCSS,
  getTypoCSS,
} from "../../../../../bpl-tools/utils/getCSS";
import { mobileBreakpoint, tabBreakpoint } from "../../../../../bpl-tools/utils/data";
import { cssAttributes } from "../../../utils/cssSafe";

// 2.0.15: four rules (icon hover, button colours) were not scoped to the block, so with two Service sections on a
// page the last one's colours won for both, and other ".card__data a" links on the page were restyled — all rules
// are now scoped; tablet and phone padding, height and card width were never used — now they are; the hover colour
// flood is large enough to fill tall cards; the gap in the icon ring was always dark grey — it now takes the card colour; keyboard focus shows the hover look; new Icon Corner Radius setting.
const Style = ({ attributes: rawAttributes, id }) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
  const { layout, styles } = attributes;
  const { section, cards } = layout || {};

  const mainSl = `#${id}`;
  const blockSl = `${mainSl} .card__container`;
  const cardBxSl = `${blockSl} .card__bx`;
  const cardShadowSl = `${blockSl} .shadow__div`;
  const iconSl = `${blockSl} .card__icon`;
  const titleSl = `${blockSl} .card__data h3`;
  const descriptionSl = `${blockSl} .card__data p`;
  const buttonSl = `${blockSl} .card__data a`;
  const on = ( sel ) => `${cardBxSl}:hover ${sel}, ${cardBxSl}:focus-within ${sel}`;

  const device = ( d ) => `
    ${blockSl}{
      min-height:${section?.minHeight?.[ d ]};
      padding:${getBoxCSS(section?.padding?.[ d ])};
      margin:${getBoxCSS(section?.margin?.[ d ])};
    }
    ${cardBxSl}, ${cardShadowSl}{
      min-height:${cards?.minHeight?.[ d ]};
      width:${cards?.width?.[ d ]};
    }`;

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

        ${blockSl}{
          ${getBackgroundCSS(styles?.sectionBg)}
          gap:${section?.gap};
        }
        ${device( "desktop" )}
        ${cardBxSl}, ${cardShadowSl}{
          ${getBackgroundCSS(styles?.cardBg)}
          border-radius:${getBoxCSS(cards?.borderRadius)};
        }
        ${cards?.iconRadius ? `${iconSl}{ border-radius: ${cards.iconRadius}; }` : ""}
        ${styles?.cardBg?.type === "solid" && styles?.cardBg?.color ? `${iconSl}{ box-shadow: 0 0 0 4px ${styles.cardBg.color}, 0 0 0 6px var(--clr); }` : ""}
        ${on( ".card__icon" )}{
          color:${styles?.iconHovColor};
          box-shadow: 0 0 0 4px ${styles?.iconHovColor}, 0 0 0 1200px var(--clr);
        }
        ${titleSl}{
          color:${styles?.title?.color};
        }
        ${on( "h3" )}{
          color:${styles?.title?.hovColor};
        }
        ${descriptionSl}{
          color:${styles?.description?.color};
        }
        ${on( "p" )}{
          color:${styles?.description?.hovColor};
        }
        ${buttonSl}{
          padding: 8px 15px;
          border: 2px solid var(--clr);
          width: fit-content;
          background-color: var(--clr);
          color: ${styles?.button?.color};
          text-decoration: none;
          font-weight: 500;
          transition: 0.5s ease-in-out;
        }
        ${on( "a" )}{
          background-color:${styles?.button?.hovBgColor};
          color: var(--clr);
        }
        ${buttonSl}:hover, ${buttonSl}:focus-visible{
          background-color: var(--clr);
          color: ${styles?.button?.color};
        }
        ${tabBreakpoint}{ ${device( "tablet" )} }
        ${mobileBreakpoint}{ ${device( "mobile" )} }
	`,
      }}
    />
  );
};
export default Style;
