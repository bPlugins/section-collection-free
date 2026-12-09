import { getBackgroundCSS, getBoxCSS, getColorsCSS, getTypoCSS } from '../../../../../bpl-tools/utils/getCSS';
import { cssAttributes } from "../../../utils/cssSafe";

const Style = ( { attributes: rawAttributes, id } ) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
	const {
		barStyle,
		badgeStyle,
		messageStyle,
		btnStyle,
		countdownStyle,
		dismissStyle,
		layout,
	} = attributes;

	const mainSl      = `#${ id }`;
	const sectionSl   = `${ mainSl } .bpsc-ab-section`;
	const innerSl     = `${ sectionSl } .bpsc-ab-inner`;
	const badgeSl     = `${ sectionSl } .bpsc-ab-badge`;
	const messageSl   = `${ sectionSl } .bpsc-ab-message`;
	const btnSl       = `${ sectionSl } .bpsc-ab-btn`;
	const cdDigitsSl  = `${ sectionSl } .bpsc-ab-cd-digits`;
	const cdSepSl     = `${ sectionSl } .bpsc-ab-cd-sep`;
	const dismissSl   = `${ sectionSl } .bpsc-ab-dismiss`;

	return (
		<style
			dangerouslySetInnerHTML={ {
				__html: `
			${ getTypoCSS( '', badgeStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', messageStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', btnStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', countdownStyle?.typo )?.googleFontLink }

			${ getTypoCSS( badgeSl, badgeStyle?.typo )?.styles }
			${ getTypoCSS( messageSl, messageStyle?.typo )?.styles }
			${ getTypoCSS( btnSl, btnStyle?.typo )?.styles }
			${ getTypoCSS( cdDigitsSl, countdownStyle?.typo )?.styles }

			${ sectionSl } {
				${ getBackgroundCSS( barStyle?.bg ) }
				padding: ${ getBoxCSS( barStyle?.padding?.desktop ) };
			}

			${ innerSl } {
				max-width: ${ layout?.maxWidth || '1200px' };
				gap: ${ layout?.gap || '12px' };
				justify-content: ${ layout?.contentAlign === 'left' ? 'flex-start' : layout?.contentAlign === 'right' ? 'flex-end' : 'center' };
			}

			${ badgeSl } {
				${ getColorsCSS( badgeStyle?.colors ) }
				border-radius: ${ getBoxCSS( badgeStyle?.borderRadius ) };
			}

			${ messageSl } {
				color: ${ messageStyle?.color };
			}

			${ sectionSl } .bpsc-ab-icon-wrap {
				color: ${ messageStyle?.color };
			}

			${ btnSl } {
				${ getColorsCSS( btnStyle?.colors ) }
				border-radius: ${ getBoxCSS( btnStyle?.borderRadius ) };
				padding: ${ getBoxCSS( btnStyle?.padding?.desktop ) };
			}

			${ btnSl }:hover {
				${ getColorsCSS( btnStyle?.hoverColors ) }
			}

			${ cdDigitsSl } {
				color: ${ countdownStyle?.digitColor };
			}

			${ cdSepSl } {
				color: ${ countdownStyle?.separatorColor };
			}

			${ dismissSl } {
				color: ${ dismissStyle?.color };
				background: ${ dismissStyle?.bg || 'transparent' };
				border-radius: ${ dismissStyle?.radius || '50%' };
				padding: ${ dismissStyle?.padding || '6px' };
			}

			/* Size applies to the icon itself. It used to size the whole button,
			   so the icon inside shrank to a few pixels whatever value was set. */
			${ dismissSl } svg {
				width: ${ dismissStyle?.size || '18px' };
				height: ${ dismissStyle?.size || '18px' };
			}

			${ dismissSl }:hover {
				color: ${ dismissStyle?.hoverColor };
				background: ${ dismissStyle?.hoverBg || dismissStyle?.bg || 'transparent' };
			}

			@media ( min-width: 641px ) and ( max-width: 1024px ) {
				${ sectionSl } {
					padding: ${ getBoxCSS( barStyle?.padding?.tablet ) };
				}
				${ btnSl } {
					padding: ${ getBoxCSS( btnStyle?.padding?.tablet ) };
				}
			}

			@media ( max-width: 640px ) {
				${ sectionSl } {
					padding: ${ getBoxCSS( barStyle?.padding?.mobile ) };
				}
				${ btnSl } {
					padding: ${ getBoxCSS( btnStyle?.padding?.mobile ) };
				}
			}
		` } }
		/>
	);
};

export default Style;
