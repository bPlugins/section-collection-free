import { getBackgroundCSS, getBoxCSS, getColorsCSS, getTypoCSS } from '../../../../../bpl-tools/utils/getCSS';
import { mobileBreakpoint, tabBreakpoint } from '../../../../../bpl-tools/utils/data';
import { cssAttributes } from "../../../utils/cssSafe";

// 2.0.15: tablet and phone values used their own breakpoints (641–1024px / up to 480px), so 481–640px screens got
// desktop sizes — now the plugin's standard breakpoints; "card min-height" was set from the card width (no effect)
// — removed; new Image Shape and Content Max Width settings.
const RATIOS = { landscape: '80%', square: '100%', portrait: '125%', wide: '56.25%', tall: '150%' };

const Style = ({ attributes: rawAttributes, id }) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
	const { layout, options, styles, alignment } = attributes;
	const s = layout?.section || {};
	const c = layout?.cards || {};

	const mainSl = `#${id}`;
	const blockSl = `${mainSl} .fancy-section`;
	const contSl = `${blockSl} .container`;
	const gridSl = `${blockSl} .fancy-grid`;
	const cardSl = `${blockSl} .fancy-card`;
	const figureSl = `${blockSl} .fancy-card-figure`;
	const tagSl = `${blockSl} .fancy-card-tag`;
	const titleSl = `${blockSl} .fancy-card-title`;

	const device = ( d ) => `
		${blockSl} {
			margin:${getBoxCSS(s?.margin?.[ d ])};
			padding:${getBoxCSS(s?.padding?.[ d ])};
			min-height:${s?.minHeight?.[ d ]};
		}
		${cardSl} {
			max-width:${c?.width?.[ d ]};
		}`;

	return (
		<style
			dangerouslySetInnerHTML={{
				__html: `
		${getTypoCSS("", styles?.tag?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.title?.typo)?.googleFontLink}

		${getTypoCSS(tagSl, styles?.tag?.typo)?.styles}
		${getTypoCSS(titleSl, styles?.title?.typo)?.styles}

		${blockSl} {
			${getBackgroundCSS(styles?.sectionBg)}
		}
		${device( "desktop" )}
		${s?.maxWidth ? `${contSl}{ max-width: ${s.maxWidth}; }` : ""}

		${gridSl} {
			gap:${s?.gap};
			justify-content: ${alignment};
		}
		${figureSl} {
			transition: transform ${options?.animationDuration}s ease;
		}
		${cardSl} {
			border-radius:${getBoxCSS(c?.borderRadius)};
		}
		${c?.ratio && RATIOS[ c.ratio ] ? `${blockSl} .fancy-card-imgWrapper{ padding-top: ${RATIOS[ c.ratio ]}; }` : ""}

		${titleSl}{
			color:${styles?.title?.color};
		}
		${tagSl}{
			${getColorsCSS(styles?.tag?.colors)}
		}

		${tabBreakpoint}{ ${device( "tablet" )} }
		${mobileBreakpoint}{ ${device( "mobile" )} }
	`,
			}}
		/>
	);
};
export default Style;
