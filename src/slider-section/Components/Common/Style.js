import {
  getColorsCSS,
  getTypoCSS,
} from "../../../../../bpl-tools/utils/getCSS";
import { cssAttributes } from "../../../utils/cssSafe";

// 2.0.15: the slider height now applies to the slides too (each slide was 40px taller than the slider and its
// bottom was cut off); new Image Overlay and Arrows and Dots Color settings; the button hover used CSS nesting.
const Style = ({ attributes: rawAttributes, id }) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
  const { slides = [], borderRedius = {}, height, width, alignment, styles } = attributes;
  const mainSl = `#${id}`;
  const container = `${mainSl} .container`;
  const sliderPlugin = `${container} .sliderPlugin`;
  const mySwiper = `${sliderPlugin} .mySwiper`;
  const slideSl = `${mySwiper} .swiper-slide`;
  const titleSl = `${slideSl} .slideHeading`;
  const descriptionSl = `${slideSl} .slideText`;
  const buttonSl = `${slideSl} .button`;
  const nav = styles?.navColor;

  const sliderBg = slides
    .map((slider, index) =>
      slider?.bgImgOn
        ? `${mySwiper} .slide-${index} { background-image: url(${ JSON.stringify( String( slider.image || "" ) ) }); }`
        : `${mySwiper} .slide-${index} { background-color: ${slider.bgColor}; }`
    )
    .join("\n");

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
		    ${getTypoCSS("", styles?.heading?.typo)?.googleFontLink}
		    ${getTypoCSS("", styles?.content?.typo)?.googleFontLink}

        ${getTypoCSS(titleSl, styles?.heading?.typo)?.styles}
        ${getTypoCSS(descriptionSl, styles?.content?.typo)?.styles}

      ${sliderBg}

			${mySwiper} {
				border-top-left-radius: ${borderRedius.top};
				border-top-right-radius: ${borderRedius.right};
				border-bottom-right-radius: ${borderRedius.bottom};
				border-bottom-left-radius: ${borderRedius.left};
				height: ${height};
			  }

        ${sliderPlugin}{
          min-height: ${height};
          max-width: ${width};
        }

        ${container}{
        display: flex;
        justify-content: ${alignment};
        }

        ${styles?.overlay ? `${slideSl}::before{ background: ${styles.overlay}; }` : ""}

        ${nav ? `${mySwiper}{ --swiper-theme-color: ${nav}; --swiper-navigation-color: ${nav}; --swiper-pagination-color: ${nav}; --swiper-pagination-bullet-inactive-color: ${nav}; }` : ""}

        ${titleSl}{
          color:${styles?.heading?.color};
        }
        ${descriptionSl}{
          color:${styles?.content?.color};
        }
        ${buttonSl}{
          ${getColorsCSS(styles?.button?.colors)}
        }
        ${buttonSl}:hover, ${buttonSl}:focus-visible{
          ${getColorsCSS(styles?.button?.hovColors)}
        }

		  `,
      }}
    />
  );
};

export default Style;
