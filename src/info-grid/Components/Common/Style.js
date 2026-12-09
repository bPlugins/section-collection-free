import {
  mobileBreakpoint,
  tabBreakpoint,
} from "../../../../../bpl-tools/utils/data";
import {
  getBackgroundCSS,
  getBoxCSS,
  getTypoCSS,
} from "../../../../../bpl-tools/utils/getCSS";
import { cssAttributes } from "../../../utils/cssSafe";

const Style = ({ attributes: rawAttributes, id }) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
  const { styles } = attributes;

  const mainSl = `#${id}`;
  const infoGridWrapSl = `${mainSl} .infoGridWrapper`;
  const infoGridSl = `${infoGridWrapSl} .infoGridGrid`;
  const infoGridCardSl = `${infoGridWrapSl} .infoGridCard`;
  const infoGridCardTitleSl = `${infoGridWrapSl} .infoGridTitle`;
  const infoGridCardImageWrapperSl = `${infoGridWrapSl} .infoGridMedia`;

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
		${getTypoCSS("", styles?.column?.title?.typo)?.googleFontLink}

			${getTypoCSS(infoGridCardTitleSl, styles?.column?.title?.typo)?.styles}

		
		${infoGridWrapSl} {
		${getBackgroundCSS(styles?.bg)}
		padding:${getBoxCSS(styles?.padding?.desktop)};
		margin:${getBoxCSS(styles?.margin?.desktop)};
		border-radius:${getBoxCSS(styles?.radius)};


		${tabBreakpoint}{
		padding:${getBoxCSS(styles?.padding?.tablet)};
		margin:${getBoxCSS(styles?.margin?.tablet)};
		}
		
		${mobileBreakpoint}{
		padding:${getBoxCSS(styles?.padding?.mobile)};
		margin:${getBoxCSS(styles?.margin?.mobile)};
		
		}

			
		}


		${infoGridSl}{
		 column-gap:${styles?.gap?.column}; 
         row-gap: ${styles?.gap?.row};
		}

		${infoGridCardSl}{
		${getBackgroundCSS(styles?.column?.bg)}
		padding:${getBoxCSS(styles?.column?.padding)};
		border-radius:${getBoxCSS(styles?.column?.radius)};
		border:${styles?.column?.border?.width} ${styles?.column?.border?.style} ${
      styles?.column?.border?.color
    };
	    border-bottom: none;
		}

		${infoGridCardTitleSl}{
		color:${styles?.column?.title?.color};
		}
			${infoGridWrapSl} .titleLink:hover .infoGridTitle, ${infoGridWrapSl} .titleLink:focus-visible .infoGridTitle{
		color:${styles?.column?.title?.hoverColor};
		}

		${infoGridCardImageWrapperSl}{
		border-radius:${getBoxCSS(styles?.column?.image?.radius)};
		max-height:${styles?.column?.image?.height};

		}
		${infoGridCardImageWrapperSl} img{
		max-height:${styles?.column?.image?.height};
		}


	`,
      }}
    />
  );
};
export default Style;
