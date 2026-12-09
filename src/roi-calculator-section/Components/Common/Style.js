import { getBackgroundCSS, getBoxCSS, getTypoCSS } from '../../../../../bpl-tools/utils/getCSS';
import { cssAttributes } from "../../../utils/cssSafe";

const Style = ( { attributes: rawAttributes, id } ) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
	const {
		themeStyle,
		wrapper,
		layout,
		accentColor,
		sectionHeaderStyle,
		inputLabelStyle,
		primaryOutputStyle,
		secondaryOutputStyle,
		outputLabelStyle,
		inputPanelStyle,
		outputPanelStyle,
		sliderStyle,
		ctaStyle,
	} = attributes;

	const theme  = themeStyle?.theme || 'style-1';
	const isDark = theme === 'style-2';
	const accent = accentColor?.color || '#6366f1';

	const mainSl    = `#${ id }`;
	const sectionSl = `${ mainSl } .bpsc-roi-section`;
	const contSl    = `${ sectionSl } .bpsc-roi-container`;

	const badgeSl       = `${ sectionSl } .bpsc-roi-badge`;
	const titleSl       = `${ sectionSl } .bpsc-roi-title`;
	const subtitleSl    = `${ sectionSl } .bpsc-roi-subtitle`;
	const inputLabelSl  = `${ sectionSl } .bpsc-roi-input-label`;
	const primaryValSl  = `${ sectionSl } .bpsc-roi-output--hero .bpsc-roi-output-value`;
	const secondaryValSl = `${ sectionSl } .bpsc-roi-output--normal .bpsc-roi-output-value`;
	const outputLabelSl = `${ sectionSl } .bpsc-roi-output-label`;
	const inputPanelSl  = `${ sectionSl } .bpsc-roi-input-panel`;
	const outputPanelSl = `${ sectionSl } .bpsc-roi-output-panel`;
	const btnOneSl      = `${ sectionSl } .bpsc-roi-btn--primary`;
	const btnTwoSl      = `${ sectionSl } .bpsc-roi-btn--secondary`;

	const maxW = layout?.maxWidth || '1100px';

	return (
		<style
			dangerouslySetInnerHTML={ {
				__html: `
			${ getTypoCSS( '', sectionHeaderStyle?.titleTypo )?.googleFontLink    || '' }
			${ getTypoCSS( '', sectionHeaderStyle?.subtitleTypo )?.googleFontLink  || '' }
			${ getTypoCSS( '', inputLabelStyle?.typo )?.googleFontLink             || '' }
			${ getTypoCSS( '', primaryOutputStyle?.typo )?.googleFontLink          || '' }
			${ getTypoCSS( '', secondaryOutputStyle?.typo )?.googleFontLink        || '' }
			${ getTypoCSS( '', outputLabelStyle?.typo )?.googleFontLink            || '' }
			${ getTypoCSS( '', ctaStyle?.typo )?.googleFontLink                    || '' }

			${ getTypoCSS( titleSl,        sectionHeaderStyle?.titleTypo    )?.styles || '' }
			${ getTypoCSS( subtitleSl,     sectionHeaderStyle?.subtitleTypo )?.styles || '' }
			${ getTypoCSS( inputLabelSl,   inputLabelStyle?.typo            )?.styles || '' }
			${ getTypoCSS( primaryValSl,   primaryOutputStyle?.typo         )?.styles || '' }
			${ getTypoCSS( secondaryValSl, secondaryOutputStyle?.typo       )?.styles || '' }
			${ getTypoCSS( outputLabelSl,  outputLabelStyle?.typo           )?.styles || '' }
			${ getTypoCSS( btnOneSl,       ctaStyle?.typo                   )?.styles || '' }
			${ getTypoCSS( btnTwoSl,       ctaStyle?.typo                   )?.styles || '' }

			/* CSS custom properties */
			${ mainSl } {
				--bpsc-roi-accent: ${ accent };
			}

			/* Section wrapper */
			${ isDark ? '' : `
			${ sectionSl } {
				${ getBackgroundCSS( wrapper?.bg ) }
				padding: ${ getBoxCSS( wrapper?.padding?.desktop ) };
			}
			` }
			${ isDark ? `
			${ sectionSl } {
				padding: ${ getBoxCSS( wrapper?.padding?.desktop ) };
			}
			` : '' }

			/* Container */
			${ contSl } { max-width: ${ maxW }; }

			/* Section header */
			${ isDark ? '' : `
			${ badgeSl } {
				background-color: ${ sectionHeaderStyle?.badgeBg || '#eef2ff' };
				color: ${ sectionHeaderStyle?.badgeColor || '#4f46e5' };
			}
			${ titleSl } { color: ${ sectionHeaderStyle?.titleColor || '#0f172a' }; }
			${ subtitleSl } { color: ${ sectionHeaderStyle?.subtitleColor || '#475569' }; }
			` }

			/* Input label */
			${ isDark ? '' : `
			${ inputLabelSl } { color: ${ inputLabelStyle?.color || '#1e293b' }; }
			` }

			/* Output values */
			${ isDark ? '' : `
			${ primaryValSl }   { color: ${ primaryOutputStyle?.color || accent }; }
			${ secondaryValSl } { color: ${ secondaryOutputStyle?.color || '#0f172a' }; }
			${ outputLabelSl }  { color: ${ outputLabelStyle?.color || '#64748b' }; }
			/* Helper text, result descriptions, disclaimer and wizard step labels
			   follow the output-label colour. They were a fixed light grey
			   (#94a3b8), too faint to read on light panels. */
			${ sectionSl } .bpsc-roi-input-helper,
			${ sectionSl } .bpsc-roi-output-description,
			${ sectionSl } .bpsc-roi-disclaimer,
			${ sectionSl } .bpsc-roi-wizard-step-label { color: ${ outputLabelStyle?.color || '#64748b' }; }
			` }

			/* Panels */
			${ isDark ? '' : `
			${ inputPanelSl } {
				background-color: ${ inputPanelStyle?.backgroundColor || '#ffffff' };
				border-color: ${ inputPanelStyle?.borderColor || '#e2e8f0' };
				border-width: ${ inputPanelStyle?.borderWidth || '1px' };
				border-radius: ${ getBoxCSS( inputPanelStyle?.borderRadius ) || '16px' };
				box-shadow: ${ inputPanelStyle?.shadow || '0 4px 24px rgba(0,0,0,0.07)' };
				padding: ${ getBoxCSS( inputPanelStyle?.padding?.desktop ) };
			}
			${ outputPanelSl } {
				background-color: ${ outputPanelStyle?.backgroundColor || '#f8fafc' };
				border-color: ${ outputPanelStyle?.borderColor || '#e2e8f0' };
				border-width: ${ outputPanelStyle?.borderWidth || '1px' };
				border-radius: ${ getBoxCSS( outputPanelStyle?.borderRadius ) || '16px' };
				box-shadow: ${ outputPanelStyle?.shadow || '0 4px 24px rgba(0,0,0,0.07)' };
				padding: ${ getBoxCSS( outputPanelStyle?.padding?.desktop ) };
			}
			` }

			/* Slider thumb & fill */
			${ isDark ? '' : `
			${ sectionSl } .bpsc-roi-slider {
				--slider-track: ${ sliderStyle?.trackColor || '#e2e8f0' };
				--slider-fill: ${ sliderStyle?.fillColor || accent };
				--slider-thumb: ${ sliderStyle?.thumbColor || accent };
				--slider-track-h: ${ sliderStyle?.trackHeight || '6px' };
				--slider-thumb-sz: ${ sliderStyle?.thumbSize || '20px' };
			}
			` }

			/* CTA buttons */
			${ isDark ? '' : `
			${ btnOneSl } {
				background-color: ${ ctaStyle?.btnOneBg || accent };
				color: ${ ctaStyle?.btnOneColor || '#ffffff' };
				border-radius: ${ getBoxCSS( ctaStyle?.borderRadius ) || '8px' };
				padding: ${ getBoxCSS( ctaStyle?.padding?.desktop ) };
			}
			${ btnOneSl }:hover {
				background-color: ${ ctaStyle?.btnOneHoverBg || '#4f46e5' };
				color: ${ ctaStyle?.btnOneHoverColor || '#ffffff' };
			}
			${ btnTwoSl } {
				background-color: ${ ctaStyle?.btnTwoBg || 'transparent' };
				color: ${ ctaStyle?.btnTwoColor || accent };
				border-color: ${ ctaStyle?.btnTwoBorder || accent };
				border-radius: ${ getBoxCSS( ctaStyle?.borderRadius ) || '8px' };
				padding: ${ getBoxCSS( ctaStyle?.padding?.desktop ) };
			}
			${ btnTwoSl }:hover {
				background-color: ${ ctaStyle?.btnTwoHoverBg || '#eef2ff' };
				color: ${ ctaStyle?.btnTwoHoverColor || '#4f46e5' };
			}
			` }

			/* Tablet */
			@media ( min-width: 641px ) and ( max-width: 1024px ) {
				${ sectionSl } { padding: ${ getBoxCSS( wrapper?.padding?.tablet ) }; }
				${ isDark ? '' : `
				${ inputPanelSl } { padding: ${ getBoxCSS( inputPanelStyle?.padding?.tablet ) }; }
				${ outputPanelSl } { padding: ${ getBoxCSS( outputPanelStyle?.padding?.tablet ) }; }
				${ btnOneSl } { padding: ${ getBoxCSS( ctaStyle?.padding?.tablet ) }; }
				${ btnTwoSl } { padding: ${ getBoxCSS( ctaStyle?.padding?.tablet ) }; }
				` }
			}

			/* Mobile */
			@media ( max-width: 640px ) {
				${ sectionSl } { padding: ${ getBoxCSS( wrapper?.padding?.mobile ) }; }
				${ isDark ? '' : `
				${ inputPanelSl } { padding: ${ getBoxCSS( inputPanelStyle?.padding?.mobile ) }; }
				${ outputPanelSl } { padding: ${ getBoxCSS( outputPanelStyle?.padding?.mobile ) }; }
				${ btnOneSl } { padding: ${ getBoxCSS( ctaStyle?.padding?.mobile ) }; }
				${ btnTwoSl } { padding: ${ getBoxCSS( ctaStyle?.padding?.mobile ) }; }
				` }
			}
		` } }
		/>
	);
};

export default Style;
