import { getBackgroundCSS, getBoxCSS, getColorsCSS, getTypoCSS } from '../../../../../bpl-tools/utils/getCSS';
import { cssAttributes } from "../../../utils/cssSafe";

const Style = ({ attributes: rawAttributes, id }) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
	const { layout, styles } = attributes;

	const mainSl = `#${id}`;
	const blockSl = `${mainSl} .bp-sc-video-section`;
	const sectionHeaderSl = `${mainSl} .section-header`;
	const titleSl = `${sectionHeaderSl} h2`;
	const descriptionSl = `${sectionHeaderSl} p`;
	const videoContSl = `${blockSl} .video-container`;
	const playBtnSl = `${blockSl} .play-button`;
	const modalSl = `${mainSl} .video-modal`;


	return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
				
		${getTypoCSS("", styles?.section?.title?.typo)?.googleFontLink}
		${getTypoCSS("", styles?.section?.description?.typo)?.googleFontLink}
				
   	${getTypoCSS(titleSl, styles?.section?.title?.typo)?.styles}
   	${getTypoCSS(descriptionSl, styles?.section?.description?.typo)?.styles}
		
		${blockSl} {
			${getBackgroundCSS(styles?.section?.bg)}
			margin:${getBoxCSS(layout?.section?.margin?.desktop)};
			padding:${getBoxCSS(layout?.section?.padding?.desktop)};
		}
		${titleSl} {
			color:${styles?.section?.title?.color};
		}
		${descriptionSl} {
			color:${styles?.section?.description?.color};
		}
		${videoContSl} {
			box-shadow: ${styles?.videoCont?.shadow?.normal[0]?.vOffset} ${
        styles?.videoCont?.shadow?.normal[0]?.hOffset
      }  ${styles?.videoCont?.shadow?.normal[0]?.blur} ${
        styles?.videoCont?.shadow?.normal[0]?.spreed
      } ${styles?.videoCont?.shadow?.normal[0]?.color};
			max-width: ${layout?.videoCont?.maxWidth?.desktop};
			height: ${layout?.videoCont?.minHeight?.desktop};
			border-radius: ${getBoxCSS(layout?.videoCont?.borderRadius)};
				&:hover{
						box-shadow: ${styles?.videoCont?.shadow?.hover[0]?.vOffset} ${
              styles?.videoCont?.shadow?.hover[0]?.hOffset
            }  ${styles?.videoCont?.shadow?.hover[0]?.blur} ${
              styles?.videoCont?.shadow?.hover[0]?.spreed
            } ${styles?.videoCont?.shadow?.hover[0]?.color};
						}
		}

		${playBtnSl} {
			${getColorsCSS(styles?.videoCont?.playBtn)}
		}
		${playBtnSl}::before  {
			border-color: transparent transparent transparent ${
        styles?.videoCont?.playBtn?.color
      };
		}

		${modalSl} {
		 background: ${styles?.videoCont?.modalBg};
		}

		@media  (min-width:641px) and (max-width: 1024px){
			${blockSl} {
				margin:${getBoxCSS(layout?.section?.margin?.tablet)};
				padding:${getBoxCSS(layout?.section?.padding?.tablet)};
			}
			${videoContSl} {
				max-width: ${layout?.videoCont?.maxWidth?.tablet};
				height: ${layout?.videoCont?.minHeight?.tablet};
			}
		} 

		@media (max-width: 480px){
			${blockSl} {
				margin:${getBoxCSS(layout?.section?.margin?.mobile)};
				padding:${getBoxCSS(layout?.section?.padding?.mobile)};
			}
			${videoContSl} {
				max-width: ${layout?.videoCont?.maxWidth?.mobile};
				height: ${layout?.videoCont?.minHeight?.mobile};
			}
		}

	`,
      }}
    />
  );
}
export default Style;