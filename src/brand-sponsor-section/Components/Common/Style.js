import { getBackgroundCSS, getBoxCSS, getTypoCSS } from '../../../../../bpl-tools/utils/getCSS';
import { mobileBreakpoint, tabBreakpoint } from '../../../../../bpl-tools/utils/data';
import { cssAttributes } from "../../../utils/cssSafe";

// 2.0.15: tablet and phone values used their own breakpoints (641–1024px / up to 480px), so screens from 481 to
// 640px got desktop sizes — now the same breakpoints as the typography; the float @keyframes moved to style.scss;
// the hover border used CSS nesting.
const Style = ({ attributes: rawAttributes, id }) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
	const { layout, styles, alignment } = attributes;

	const mainSl = `#${id}`;
	const sectionSl = `${mainSl} .bpsc-bs-section`;
	const cardGridSl = `${sectionSl} .bpsc-bs-grid`;
	const cardsSl = `${sectionSl} .bpsc-bs-card`;
	const titleSl = `${sectionSl} .bpsc-bs-title`;
	const descriptionSl = `${sectionSl} .bpsc-bs-subtitle`;
	const hov = styles?.cardBorder?.hover;
	const nrm = styles?.cardBorder?.normal;

	return (
		<style
			dangerouslySetInnerHTML={{
				__html: `
		${getTypoCSS("", styles?.title?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.description?.typo)?.googleFontLink}

		${getTypoCSS(titleSl, styles?.title?.typo)?.styles}
		${getTypoCSS(descriptionSl, styles?.description?.typo)?.styles}

		${sectionSl}{
			${getBackgroundCSS(styles?.sectionBg)}
			margin:${getBoxCSS(layout?.section?.margin?.desktop)};
			padding:${getBoxCSS(layout?.section?.padding?.desktop)};
		}

		${cardGridSl}{
			gap:${layout?.section?.gap};
			justify-content: ${alignment};
		}

		${cardsSl}{
			${getBackgroundCSS(styles?.cardBg)}
			border:${nrm?.width} ${nrm?.style} ${nrm?.color};
			min-height: ${layout?.cards?.minHeight?.desktop};
			width: ${layout?.cards?.width?.desktop};
			border-radius: ${getBoxCSS(layout?.cards?.borderRadius)};
		}
		${cardsSl}:hover, ${cardsSl}:focus-within{
			box-shadow: 0 16px 38px ${hov?.color}40;
			border:${hov?.width} ${hov?.style} ${hov?.color};
		}

		${cardsSl} img{
			${layout?.cards?.logoWidth ? `max-width: min(${layout.cards.logoWidth}, 100%);` : ""}
			${layout?.cards?.logoHeight ? `max-height: ${layout.cards.logoHeight};` : ""}
		}

		${titleSl}{
			color:${styles?.title?.color};
		}

		${descriptionSl}{
			color:${styles?.description?.color};
		}

		${tabBreakpoint}{
			${cardsSl}{
				min-height: ${layout?.cards?.minHeight?.tablet};
				width: ${layout?.cards?.width?.tablet};
			}
			${sectionSl}{
				margin:${getBoxCSS(layout?.section?.margin?.tablet)};
				padding:${getBoxCSS(layout?.section?.padding?.tablet)};
			}
		}

		${mobileBreakpoint}{
			${cardsSl}{
				min-height: ${layout?.cards?.minHeight?.mobile};
				width: ${layout?.cards?.width?.mobile};
			}
			${sectionSl}{
				margin:${getBoxCSS(layout?.section?.margin?.mobile)};
				padding:${getBoxCSS(layout?.section?.padding?.mobile)};
			}
		}
	`,
			}}
		/>
	);
};
export default Style;
