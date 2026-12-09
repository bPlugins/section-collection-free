import { getBackgroundCSS, getBoxCSS, getColorsCSS, getTypoCSS } from '../../../../../bpl-tools/utils/getCSS';
import { cssAttributes } from "../../../utils/cssSafe";

const Style = ({ attributes: rawAttributes, id }) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
	const { layout, styles } = attributes;

	const mainSl = `#${id}`;
	const staticBlockSl = `${mainSl} .floating-cta-static`;
	const staticContSl = `${staticBlockSl} .cta-banner-static`;
	const blockSl = `${mainSl} .floating-cta-wrapper`;
	const contSl = `${blockSl} .cta-banner`;
	const textContSl = `${mainSl} .cta-text`;
	const titleSl = `${textContSl} h3`;
	const desSl = `${textContSl} p`;
	const badgeSl = `${textContSl} .badge-discount`;
	const claimBtnSl = `${mainSl} .cta-button`;
	const closeBtnSl = `${mainSl} .cta-minimize`;

	return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
				
		${getTypoCSS("", styles?.title?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.description?.typo)?.googleFontLink}
		
   	${getTypoCSS(titleSl, styles?.title?.typo)?.styles}
   	${getTypoCSS(desSl, styles?.description?.typo)?.styles}
		
		${blockSl}, ${staticBlockSl}{
		}

		${contSl}, ${staticContSl}{
			${getBackgroundCSS(styles?.bg)}
  		margin:${getBoxCSS(layout?.margin?.desktop)};
  		padding:${getBoxCSS(layout?.padding?.desktop)};
 		  width: ${layout?.maxWidth};
		  border-radius: ${getBoxCSS(layout?.borderRadius)}
		}

		${titleSl}{
			color:${styles?.title?.color};
		}
		${desSl}{
			color:${styles?.description?.color};
		}
		${badgeSl}{
			${getColorsCSS(styles?.discountText)}
		}
		${claimBtnSl}{
			${getColorsCSS(styles?.claimBtn?.colors)}
			&:hover{
			${getColorsCSS(styles?.claimBtn?.hovColors)}
			}
		}
		${closeBtnSl}{
			${getColorsCSS(styles?.closeBtn?.colors)}
			&:hover{
			${getColorsCSS(styles?.closeBtn?.hovColors)}
			}
		}

		

		
		@media  (min-width:641px) and (max-width: 1024px){
			${contSl}, ${staticContSl}{
				margin:${getBoxCSS(layout?.margin?.tablet)};
				padding:${getBoxCSS(layout?.padding?.tablet)};
			}
		} 
 
		@media (max-width: 480px){
			${contSl}, ${staticContSl}{
				margin:${getBoxCSS(layout?.margin?.mobile)};
				padding:${getBoxCSS(layout?.padding?.mobile)};
			}
		}

	`,
      }}
    />
  );
}
export default Style;