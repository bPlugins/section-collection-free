import { getBackgroundCSS, getBoxCSS, getColorsCSS, getTypoCSS } from '../../../../../bpl-tools/utils/getCSS';
import { cssAttributes } from "../../../utils/cssSafe";

const Style = ( { attributes: rawAttributes, id } ) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
	const {
		themeStyle,
		wrapper,
		layout,
		titleStyle,
		subtitleStyle,
		badgeStyle,
		questionStyle,
		choiceStyle,
		progressBarStyle,
		resultCardStyle,
		quizPanelStyle,
		ctaBtnStyle,
		retakeBtnStyle,
		accentColor,
	} = attributes;

	const isStyle4 = themeStyle?.theme === 'style-4';
	const accent   = accentColor?.color || '#6366f1';

	const mainSl         = `#${ id }`;
	const sectionSl      = `${ mainSl } .bpsc-lqs-section`;
	const containerSl    = `${ sectionSl } .bpsc-lqs-container`;
	const badgeSl        = `${ sectionSl } .bpsc-lqs-badge`;
	const titleSl        = `${ sectionSl } .bpsc-lqs-title`;
	const subtitleSl     = `${ sectionSl } .bpsc-lqs-subtitle`;
	const panelSl        = `${ sectionSl } .bpsc-lqs-panel`;
	const questionSl     = `${ sectionSl } .bpsc-lqs-question-text`;
	const choiceSl       = `${ sectionSl } .bpsc-lqs-choice`;
	const progressTrackSl = `${ sectionSl } .bpsc-lqs-progress-track`;
	const progressFillSl  = `${ sectionSl } .bpsc-lqs-progress-fill`;
	const resultCardSl   = `${ sectionSl } .bpsc-lqs-result-card`;
	const resultIconSl   = `${ sectionSl } .bpsc-lqs-result-icon-wrap`;
	const ctaBtnSl       = `${ sectionSl } .bpsc-lqs-cta-btn`;
	const retakeBtnSl    = `${ sectionSl } .bpsc-lqs-retake-btn`;

	return (
		<style
			dangerouslySetInnerHTML={ {
				__html: `
			${ getTypoCSS( '', titleStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', subtitleStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', badgeStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', questionStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', choiceStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', ctaBtnStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', retakeBtnStyle?.typo )?.googleFontLink }

			${ getTypoCSS( titleSl, titleStyle?.typo )?.styles }
			${ getTypoCSS( subtitleSl, subtitleStyle?.typo )?.styles }
			${ getTypoCSS( badgeSl, badgeStyle?.typo )?.styles }
			${ getTypoCSS( questionSl, questionStyle?.typo )?.styles }
			${ getTypoCSS( choiceSl, choiceStyle?.typo )?.styles }
			${ getTypoCSS( ctaBtnSl, ctaBtnStyle?.typo )?.styles }
			${ getTypoCSS( retakeBtnSl, retakeBtnStyle?.typo )?.styles }

			${ sectionSl } {
				${ isStyle4 ? '' : getBackgroundCSS( wrapper?.bg ) }
				padding: ${ getBoxCSS( wrapper?.padding?.desktop ) };
			}

			${ containerSl } {
				max-width: ${ layout?.maxWidth || '720px' };
				margin: 0 auto;
				text-align: ${ layout?.contentAlign || 'center' };
			}

			${ sectionSl } .bpsc-lqs-panel-wrap {
				max-width: ${ layout?.quizPanelMaxWidth || '640px' };
				margin: 0 auto;
			}

			${ isStyle4 ? '' : `
			${ badgeSl } {
				${ getColorsCSS( badgeStyle?.colors ) }
				border-radius: ${ getBoxCSS( badgeStyle?.borderRadius ) };
			}
			` }

			${ isStyle4 ? '' : `
			${ titleSl } { color: ${ titleStyle?.color }; }
			${ subtitleSl } { color: ${ subtitleStyle?.color }; }
			` }

			${ isStyle4 ? '' : `
			${ panelSl } {
				background-color: ${ quizPanelStyle?.bg };
				border-radius: ${ getBoxCSS( quizPanelStyle?.borderRadius ) };
				box-shadow: ${ quizPanelStyle?.shadow };
				padding: ${ getBoxCSS( quizPanelStyle?.padding?.desktop ) };
			}
			` }

			${ isStyle4 ? '' : `
			${ questionSl } { color: ${ questionStyle?.color }; }
			` }

			${ isStyle4 ? '' : `
			${ choiceSl } {
				background-color: ${ choiceStyle?.bg };
				border-color: ${ choiceStyle?.borderColor };
				border-radius: ${ getBoxCSS( choiceStyle?.borderRadius ) };
				color: ${ choiceStyle?.textColor };
			}
			${ choiceSl }:hover {
				background-color: ${ choiceStyle?.bgHover };
				border-color: ${ choiceStyle?.borderColorActive };
			}
			${ choiceSl }.is-selected {
				background-color: ${ choiceStyle?.bgActive };
				border-color: ${ choiceStyle?.borderColorActive };
				color: ${ choiceStyle?.textColorActive };
			}
			` }

			${ isStyle4 ? '' : `
			${ progressTrackSl } {
				background-color: ${ progressBarStyle?.trackColor };
				border-radius: ${ progressBarStyle?.borderRadius };
				height: ${ progressBarStyle?.height };
			}
			${ progressFillSl } {
				background-color: ${ progressBarStyle?.fillColor };
				border-radius: ${ progressBarStyle?.borderRadius };
			}
			` }

			${ isStyle4 ? '' : `
			${ resultCardSl } {
				background-color: ${ resultCardStyle?.bg };
				border-color: ${ resultCardStyle?.borderColor };
				border-radius: ${ getBoxCSS( resultCardStyle?.borderRadius ) };
			}
			${ sectionSl } .bpsc-lqs-result-heading {
				color: ${ resultCardStyle?.headingColor };
			}
			${ sectionSl } .bpsc-lqs-result-desc {
				color: ${ resultCardStyle?.descColor };
			}
			${ resultIconSl } {
				background-color: ${ resultCardStyle?.iconBg };
			}
			${ sectionSl } .bpsc-lqs-result-icon {
				color: ${ resultCardStyle?.iconColor };
			}
			` }

			${ isStyle4 ? '' : `
			${ ctaBtnSl } {
				${ getColorsCSS( ctaBtnStyle?.bgColor?.normal ) }
				border-radius: ${ getBoxCSS( ctaBtnStyle?.borderRadius ) };
				padding: ${ getBoxCSS( ctaBtnStyle?.padding?.desktop ) };
			}
			${ ctaBtnSl }:hover {
				${ getColorsCSS( ctaBtnStyle?.bgColor?.hover ) }
			}
			` }

			${ isStyle4 ? '' : `
			${ retakeBtnSl } {
				${ getColorsCSS( retakeBtnStyle?.bgColor?.normal ) }
			}
			${ retakeBtnSl }:hover {
				${ getColorsCSS( retakeBtnStyle?.bgColor?.hover ) }
			}
			` }

			/* Accent inheritance */
			${ mainSl } .bpsc-lqs-progress-fill {
				background-color: ${ accent };
			}
			${ mainSl } .bpsc-lqs-choice.is-selected {
				border-color: ${ accent };
			}
			${ mainSl } .bpsc-lqs-start-btn {
				background-color: ${ accent };
			}
			${ mainSl } .bpsc-lqs-start-btn:hover {
				filter: brightness(0.9);
			}
			/* Style 5 uses an outline start button. The solid accent fill above
			   made its accent-coloured label invisible (blank button). */
			${ mainSl } .bpsc-lqs-s5-start-btn {
				background-color: transparent;
				color: ${ accent };
				border-color: ${ accent };
			}
			${ mainSl } .bpsc-lqs-s5-start-btn:hover {
				background-color: ${ accent };
				color: #ffffff;
				filter: none;
			}
			/* Style 5 result button: same outline pattern. The CTA colour setting
			   filled it with the accent while its label was also the accent. */
			${ mainSl } .bpsc-lqs-cta-btn.bpsc-lqs-s5-cta-btn {
				background-color: transparent;
				color: ${ accent };
				border-color: ${ accent };
			}
			${ mainSl } .bpsc-lqs-cta-btn.bpsc-lqs-s5-cta-btn:hover {
				background-color: ${ accent };
				color: #ffffff;
			}

			@media ( min-width: 641px ) and ( max-width: 1024px ) {
				${ sectionSl } {
					padding: ${ getBoxCSS( wrapper?.padding?.tablet ) };
				}
				${ isStyle4 ? '' : `
				${ panelSl } {
					padding: ${ getBoxCSS( quizPanelStyle?.padding?.tablet ) };
				}
				${ ctaBtnSl } {
					padding: ${ getBoxCSS( ctaBtnStyle?.padding?.tablet ) };
				}
				` }
			}

			@media ( max-width: 640px ) {
				${ sectionSl } {
					padding: ${ getBoxCSS( wrapper?.padding?.mobile ) };
				}
				${ isStyle4 ? '' : `
				${ panelSl } {
					padding: ${ getBoxCSS( quizPanelStyle?.padding?.mobile ) };
				}
				${ ctaBtnSl } {
					padding: ${ getBoxCSS( ctaBtnStyle?.padding?.mobile ) };
				}
				` }
			}
		` } }
		/>
	);
};

export default Style;
