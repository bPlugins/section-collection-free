import { getBackgroundCSS, getBoxCSS, getTypoCSS } from '../../../../../bpl-tools/utils/getCSS';
import { mobileBreakpoint, tabBreakpoint } from '../../../../../bpl-tools/utils/data';
import { cssAttributes } from "../../../utils/cssSafe";

// 2.0.15: tablet and phone values used their own breakpoints (641–1024px / up to 480px), so screens from 481 to
// 640px got the desktop padding and card width while the text already used phone sizes — now the same breakpoints
// as the typography.

const Style = ({ attributes: rawAttributes, id }) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
	const { styles, layout, alignment } = attributes;
	const { section, card} = styles || {};

	const mainSl = `#${id}`;
	const sectionSl = `${mainSl} .mv-section`;
	const cardContSl = `${sectionSl} .mv-grid`;
	const cardSl = `${sectionSl} .mv-card`;
	const sectionTitleSl = `${sectionSl} .mv-header h2`;
	const sectionDescription = `${sectionSl} .mv-header p`;
	const cardTitleSl = `${sectionSl} .mv-card h3`;
	const cardDescription = `${sectionSl} .mv-card p`;

	return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
		${getTypoCSS("", section?.title?.typo)?.googleFontLink}
		${getTypoCSS("", section?.description?.typo)?.googleFontLink}
		${getTypoCSS("", card?.title?.typo)?.googleFontLink}
		${getTypoCSS("", card?.description?.typo)?.googleFontLink}
				
    ${getTypoCSS(sectionTitleSl, section?.title?.typo)?.styles}
    ${getTypoCSS(sectionDescription, section?.description?.typo)?.styles}
    ${getTypoCSS(cardTitleSl, card?.title?.typo)?.styles}
    ${getTypoCSS(cardDescription, card?.description?.typo)?.styles}

		${sectionSl}{
			${getBackgroundCSS(section?.bg)}
			margin:${getBoxCSS(layout?.section?.margin.desktop)};
			padding:${getBoxCSS(layout?.section?.padding.desktop)};
		}

		${sectionTitleSl}{
			color:${section?.title?.color};
		}
		${sectionDescription}{
			color:${section?.description?.color};
		}

		${cardContSl}{
			gap:${layout?.section?.gap};
			justify-content:${alignment};
		}

		${cardSl}{
			${getBackgroundCSS(card?.bg)}
			border-radius:${getBoxCSS(layout?.cards?.borderRadius)};
			width:${getBoxCSS(layout?.cards?.width?.desktop)};
		}

		${cardTitleSl}{
			color:${card?.title?.color};
		}

		${cardDescription}{
			color:${card?.description?.color};
		}

		${tabBreakpoint}{
			${sectionSl}{
				margin:${getBoxCSS(layout?.section?.margin.tablet)};
				padding:${getBoxCSS(layout?.section?.padding.tablet)};
			}
			${cardSl}{
				width:${getBoxCSS(layout?.cards?.width?.tablet)};
			}
		} 

    ${mobileBreakpoint}{
			${sectionSl}{
				margin:${getBoxCSS(layout?.section?.margin.mobile)};
				padding:${getBoxCSS(layout?.section?.padding.mobile)};
			}
			${cardSl}{
				width:${getBoxCSS(layout?.cards?.width?.mobile)};
			}
    }
		

	`,
      }}
    />
  );
}
export default Style;