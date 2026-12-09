import {
  mobileBreakpoint,
  tabBreakpoint,
} from "../../../../../bpl-tools/utils/data";
import {
  getBackgroundCSS,
  getBoxCSS,
  getTypoCSS,
} from "../../../../../bpl-tools/utils/getCSS";
import maskImage from "../../assets/banner.png";
import { cssAttributes } from "../../../utils/cssSafe";

const Style = ({ attributes: rawAttributes, id }) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
  const { styles } = attributes;

  const mainSl = `#${id}`;
  const featureDetailsMainSl = `${mainSl} .featureDetailsMain`;
  const featureDetailsSectionWrapperSl = `${featureDetailsMainSl} .featureDetailsSectionWrapper`;
  const featureDetailsSectionSl = `${featureDetailsSectionWrapperSl} .featureDetailsSection`;

  const featureDetailsSectionContainerContentImageContainerSl = `${featureDetailsSectionSl} .featureDetailsSectionContainerContentImageContainer`;
  const featureDetailsHeadingSl = `${featureDetailsSectionSl} .featureDetailsHeading`;
  const featureDetailsDescriptionSl = `${featureDetailsSectionSl} .featureDetailsDescription`;
  const featureDetailsButtonSl = `${featureDetailsSectionSl} .featureDetailsButton`;

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
		${getTypoCSS("", styles?.content?.title?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.content?.description?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.content?.button?.typo)?.googleFontLink}


		${getTypoCSS(featureDetailsHeadingSl, styles?.content?.title?.typo)?.styles}
		${getTypoCSS(featureDetailsDescriptionSl, styles?.content?.description?.typo)?.styles}
		${getTypoCSS(featureDetailsButtonSl, styles?.content?.button?.typo)?.styles}


		${featureDetailsMainSl}{
		${getBackgroundCSS(styles?.bg)}
		color:white;
		padding: ${getBoxCSS(styles?.padding?.desktop)};
		margin: ${getBoxCSS(styles?.margin?.desktop)};
		border-radius: ${getBoxCSS(styles?.radius)};

		${tabBreakpoint}{
		padding:${getBoxCSS(styles?.padding?.tablet)};
		margin:${getBoxCSS(styles?.margin?.tablet)};
		}
		${mobileBreakpoint}{
		padding:${getBoxCSS(styles?.padding?.mobile)};
		margin:${getBoxCSS(styles?.margin?.mobile)};
		}


		
		}

		${featureDetailsSectionWrapperSl}{
		max-width:${styles?.content?.width?.desktop};

		${tabBreakpoint}{
		max-width:${styles?.content?.width?.tablet};
		}
		${mobileBreakpoint}{
		max-width:${styles?.content?.width?.mobile};

		}
		
		}

		${featureDetailsSectionSl}{
		padding:${getBoxCSS(styles?.content?.padding?.desktop)};

		 ${tabBreakpoint}{
		 padding:${getBoxCSS(styles?.content?.padding?.tablet)};
		 }
		 ${mobileBreakpoint}{
		 padding:${getBoxCSS(styles?.content?.padding?.mobile)};
		 }
		}

		${featureDetailsSectionSl}::after{
		
		${getBackgroundCSS(styles?.content?.bg)};
		border-radius:${getBoxCSS(styles?.content?.radius)};

		}

		${featureDetailsSectionContainerContentImageContainerSl}{
		height:${styles?.content?.image?.height?.desktop};
     


		}

		   ${mobileBreakpoint}{
		   ${featureDetailsSectionContainerContentImageContainerSl}{
		   margin-top:60px !important;
		  height:${styles?.content?.image?.height?.mobile} !important;
		   }
		
		}
		${tabBreakpoint}{
		  ${featureDetailsSectionContainerContentImageContainerSl}{
		  margin-top:60px;
		height:${styles?.content?.image?.height?.tablet};
		  }
		
		}
	



						@media (min-width: 768px) {
					${featureDetailsSectionSl}::after {
					-webkit-mask-image: url(${maskImage}) !important;
					mask-image: url(${maskImage}) !important;
					-webkit-mask-size: 100% 100%;
					mask-size: 100% 100%;
					-webkit-mask-position: center top;
					mask-position: center top;
					-webkit-mask-repeat: no-repeat;
					mask-repeat: no-repeat;
				}
					}

	 			${featureDetailsHeadingSl}{
				color:${styles?.content?.title?.color};
				}
			${featureDetailsDescriptionSl}{
			color:${styles?.content?.description?.color};
			}

			${featureDetailsButtonSl}{
			 color:${styles?.content?.button?.color};
			 background:${styles?.content?.button?.bg};
			  border-radius:${getBoxCSS(styles?.content?.button?.radius)};

			 svg{
			  fill:${styles?.content?.button?.color};
			 }
			 
			}
	`,
      }}
    />
  );
};
export default Style;
