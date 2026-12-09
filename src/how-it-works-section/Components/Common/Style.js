import { getBackgroundCSS, getBoxCSS, getTypoCSS } from '../../../../../bpl-tools/utils/getCSS';
import { readableTextOn } from '../../utils/functions';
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
		stepCardStyle,
		stepNumberStyle,
		stepTitleStyle,
		stepDescStyle,
		connectorStyle,
		accentColor,
		ctaStyle,
		ctaSecondaryStyle,
	} = attributes;

	const isStyle3 = themeStyle?.theme === 'style-3';

	const mainSl          = `#${ id }`;
	const sectionSl       = `${ mainSl } .bpsc-hiw-section`;
	const containerSl     = `${ sectionSl } .bpsc-hiw-container`;
	const badgeSl         = `${ sectionSl } .bpsc-hiw-badge`;
	const titleSl         = `${ sectionSl } .bpsc-hiw-title`;
	const subtitleSl      = `${ sectionSl } .bpsc-hiw-subtitle`;
	const cardSl          = `${ sectionSl } .bpsc-hiw-card`;
	const numberSl        = `${ sectionSl } .bpsc-hiw-number-badge`;
	const stepTitleSl     = `${ sectionSl } .bpsc-hiw-step-title`;
	const stepDescSl      = `${ sectionSl } .bpsc-hiw-step-desc`;
	const connectorLineSl = `${ sectionSl } .bpsc-hiw-connector-line`;
	const ctaPrimarySl    = `${ sectionSl } .bpsc-hiw-cta-primary`;
	const ctaSecondarySl  = `${ sectionSl } .bpsc-hiw-cta-secondary`;

	const accent = accentColor?.color || '#6366f1';

	return (
		<style
			dangerouslySetInnerHTML={ {
				__html: `
			${ getTypoCSS( '', titleStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', subtitleStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', badgeStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', stepNumberStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', stepTitleStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', stepDescStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', ctaStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', ctaSecondaryStyle?.typo )?.googleFontLink }

			${ getTypoCSS( titleSl, titleStyle?.typo )?.styles }
			${ getTypoCSS( subtitleSl, subtitleStyle?.typo )?.styles }
			${ getTypoCSS( badgeSl, badgeStyle?.typo )?.styles }
			${ getTypoCSS( numberSl, stepNumberStyle?.typo )?.styles }
			${ getTypoCSS( stepTitleSl, stepTitleStyle?.typo )?.styles }
			${ getTypoCSS( stepDescSl, stepDescStyle?.typo )?.styles }
			${ getTypoCSS( ctaPrimarySl, ctaStyle?.typo )?.styles }
			${ getTypoCSS( ctaSecondarySl, ctaSecondaryStyle?.typo )?.styles }

			${ sectionSl } {
				${ isStyle3 ? '' : getBackgroundCSS( wrapper?.bg ) }
				padding: ${ getBoxCSS( wrapper?.padding?.desktop ) };
				margin: ${ getBoxCSS( wrapper?.margin?.desktop ) };
			}

			${ containerSl } {
				max-width: ${ layout?.maxWidth || '1200px' };
				margin: 0 auto;
			}

			/* Header alignment applies to the section header only — not the cards. */
			${ sectionSl } .bpsc-hiw-header {
				text-align: ${ layout?.contentAlign || 'center' };
			}
			/* The subtitle has a max-width: centre or left-align its box with the header
			   (with Left alignment it stayed centred under a left title). */
			${ sectionSl } .bpsc-hiw-header .bpsc-hiw-subtitle {
				margin-left: ${ ( layout?.contentAlign || 'center' ) === 'center' ? 'auto' : '0' };
				margin-right: ${ ( layout?.contentAlign || 'center' ) === 'center' ? 'auto' : '0' };
			}
			/* Without connectors the cards touched: the arrows were the only spacing */
			${ attributes?.content?.showConnectors === false ? `${ sectionSl } .bpsc-hiw-s1-steps, ${ sectionSl } .bpsc-hiw-s3-steps { gap: 24px; }` : '' }

			${ isStyle3 ? '' : `
			${ badgeSl } {
				background-color: ${ badgeStyle?.backgroundColor };
				color: ${ badgeStyle?.textColor };
				border-radius: ${ getBoxCSS( badgeStyle?.borderRadius ) };
			}
			` }

			${ isStyle3 ? '' : `
			${ titleSl } { color: ${ titleStyle?.color }; }
			${ subtitleSl } { color: ${ subtitleStyle?.color }; }
			` }

			${ isStyle3 ? '' : `
			${ cardSl } {
				background-color: ${ stepCardStyle?.backgroundColor };
				border-color: ${ stepCardStyle?.borderColor };
				border-radius: ${ getBoxCSS( stepCardStyle?.borderRadius ) };
				padding: ${ getBoxCSS( stepCardStyle?.padding?.desktop ) };
			}
			${ cardSl }:hover {
				box-shadow: ${ stepCardStyle?.hoverShadow };
			}
			` }

			${ isStyle3 ? '' : `
			${ numberSl } {
				background-color: ${ stepNumberStyle?.backgroundColor };
				color: ${ stepNumberStyle?.color };
			}
			` }

			${ isStyle3 ? '' : `
			${ stepTitleSl } { color: ${ stepTitleStyle?.color }; }
			${ stepDescSl }  { color: ${ stepDescStyle?.color }; }
			` }

			${ connectorLineSl } {
				border-color: ${ connectorStyle?.color };
				border-width: ${ connectorStyle?.thickness };
				border-style: ${ connectorStyle?.style === 'solid' ? 'solid' : connectorStyle?.style === 'dashed' ? 'dashed' : connectorStyle?.style === 'dotted' ? 'dotted' : 'solid' };
			}

			${ isStyle3 ? '' : `
			${ ctaPrimarySl } {
				background-color: ${ ctaStyle?.backgroundColor };
				color: ${ ctaStyle?.textColor };
				border-radius: ${ getBoxCSS( ctaStyle?.borderRadius ) };
				padding: ${ getBoxCSS( ctaStyle?.padding?.desktop ) };
			}
			${ ctaPrimarySl }:hover {
				background-color: ${ ctaStyle?.hoverBackgroundColor };
				color: ${ ctaStyle?.hoverTextColor };
			}
			${ ctaSecondarySl } {
				background-color: ${ ctaSecondaryStyle?.backgroundColor };
				color: ${ ctaSecondaryStyle?.textColor };
				border-color: ${ ctaSecondaryStyle?.borderColor };
				border-radius: ${ getBoxCSS( ctaSecondaryStyle?.borderRadius ) };
				padding: ${ getBoxCSS( ctaSecondaryStyle?.padding?.desktop ) };
			}
			${ ctaSecondarySl }:hover {
				background-color: ${ ctaSecondaryStyle?.hoverBackgroundColor };
				color: ${ ctaSecondaryStyle?.hoverTextColor };
				border-color: ${ ctaSecondaryStyle?.hoverBorderColor };
			}
			` }

			/* Accent variable (the dark preset's glow, numbers and highlights use it) */
			${ mainSl } { --bpsc-hiw-accent: ${ accent }; }
			/* Text that sits on the accent: dark or white, whichever reads */
			${ mainSl } { --bpsc-hiw-on-accent: ${ readableTextOn( accent ) }; }

			/* Style 2 — vertical timeline line uses accent colour */
			${ mainSl } .bpsc-hiw-s2-timeline-line {
				background-color: ${ accent }40;
			}
			${ mainSl } .bpsc-hiw-s2-node {
				background-color: ${ accent };
				border-color: ${ accent };
			}

			/* Style 5 — timeline node uses accent colour */
			${ mainSl } .bpsc-hiw-s5-node {
				background-color: ${ accent };
				border-color: ${ accent };
			}

			@media ( min-width: 641px ) and ( max-width: 1024px ) {
				${ sectionSl } {
					padding: ${ getBoxCSS( wrapper?.padding?.tablet ) };
					margin: ${ getBoxCSS( wrapper?.margin?.tablet ) };
				}
				${ isStyle3 ? '' : `
				${ cardSl } {
					padding: ${ getBoxCSS( stepCardStyle?.padding?.tablet ) };
				}
				${ ctaPrimarySl } {
					padding: ${ getBoxCSS( ctaStyle?.padding?.tablet ) };
				}
				${ ctaSecondarySl } {
					padding: ${ getBoxCSS( ctaSecondaryStyle?.padding?.tablet ) };
				}
				` }
			}

			@media ( max-width: 640px ) {
				${ sectionSl } {
					padding: ${ getBoxCSS( wrapper?.padding?.mobile ) };
					margin: ${ getBoxCSS( wrapper?.margin?.mobile ) };
				}
				${ isStyle3 ? '' : `
				${ cardSl } {
					padding: ${ getBoxCSS( stepCardStyle?.padding?.mobile ) };
				}
				${ ctaPrimarySl } {
					padding: ${ getBoxCSS( ctaStyle?.padding?.mobile ) };
				}
				${ ctaSecondarySl } {
					padding: ${ getBoxCSS( ctaSecondaryStyle?.padding?.mobile ) };
				}
				` }
			}
		` } }
		/>
	);
};

export default Style;
