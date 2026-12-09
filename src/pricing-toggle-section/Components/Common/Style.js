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
		accentColor,
		titleStyle,
		subtitleStyle,
		badgeStyle,
		toggleStyle,
		cardStyle,
		highlightedCardStyle,
		planNameStyle,
		planDescStyle,
		priceStyle,
		featureStyle,
		ctaBtnStyle,
		compTableStyle,
		faqStyle,
	} = attributes;

	const theme  = themeStyle?.theme || 'style-1';
	const isDark = theme === 'style-2';
	const accent = accentColor?.color || '#6366f1';

	const mainSl      = `#${ id }`;
	const sectionSl   = `${ mainSl } .bpsc-pts-section`;
	const containerSl = `${ sectionSl } .bpsc-pts-container`;
	const badgeSl     = `${ sectionSl } .bpsc-pts-badge`;
	const titleSl     = `${ sectionSl } .bpsc-pts-title`;
	const subtitleSl  = `${ sectionSl } .bpsc-pts-subtitle`;
	const toggleSl    = `${ sectionSl } .bpsc-pts-toggle`;
	const cardSl      = `${ sectionSl } .bpsc-pts-card`;
	const hlCardSl    = `${ sectionSl } .bpsc-pts-card.is-highlighted`;
	const planNameSl  = `${ sectionSl } .bpsc-pts-plan-name`;
	const planDescSl  = `${ sectionSl } .bpsc-pts-plan-desc`;
	const priceSl     = `${ sectionSl } .bpsc-pts-price-amount`;
	const periodSl    = `${ sectionSl } .bpsc-pts-price-period`;
	const featureSl   = `${ sectionSl } .bpsc-pts-feature-text`;
	const ctaSl       = `${ sectionSl } .bpsc-pts-cta-btn`;
	const ctaHlSl     = `${ sectionSl } .bpsc-pts-card.is-highlighted .bpsc-pts-cta-btn`;
	const faqSl       = `${ sectionSl } .bpsc-pts-faq-item`;
	const faqQSl      = `${ sectionSl } .bpsc-pts-faq-question`;
	const faqASl      = `${ sectionSl } .bpsc-pts-faq-answer`;

	const cols      = layout?.columns || { desktop: 3, tablet: 2, mobile: 1 };
	const maxWidth  = layout?.maxWidth || '1180px';
	const colAlign  = layout?.contentAlign || 'center';

	return (
		<style
			dangerouslySetInnerHTML={ {
				__html: `
			${ getTypoCSS( '', titleStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', subtitleStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', badgeStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', toggleStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', planNameStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', planDescStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', priceStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', priceStyle?.periodTypo )?.googleFontLink }
			${ getTypoCSS( '', featureStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', ctaBtnStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', faqStyle?.questionTypo )?.googleFontLink }
			${ getTypoCSS( '', faqStyle?.answerTypo )?.googleFontLink }

			${ getTypoCSS( titleSl, titleStyle?.typo )?.styles }
			${ getTypoCSS( subtitleSl, subtitleStyle?.typo )?.styles }
			${ getTypoCSS( badgeSl, badgeStyle?.typo )?.styles }
			${ getTypoCSS( toggleSl, toggleStyle?.typo )?.styles }
			${ getTypoCSS( planNameSl, planNameStyle?.typo )?.styles }
			${ getTypoCSS( planDescSl, planDescStyle?.typo )?.styles }
			${ getTypoCSS( priceSl, priceStyle?.typo )?.styles }
			${ getTypoCSS( periodSl, priceStyle?.periodTypo )?.styles }
			${ getTypoCSS( featureSl, featureStyle?.typo )?.styles }
			${ getTypoCSS( ctaSl, ctaBtnStyle?.typo )?.styles }
			${ getTypoCSS( faqQSl, faqStyle?.questionTypo )?.styles }
			${ getTypoCSS( faqASl, faqStyle?.answerTypo )?.styles }

			${ sectionSl } {
				${ isDark ? '' : getBackgroundCSS( wrapper?.bg ) }
				padding: ${ getBoxCSS( wrapper?.padding?.desktop ) };
			}

			${ containerSl } {
				max-width: ${ maxWidth };
				margin: 0 auto;
				text-align: ${ colAlign };
			}

			${ isDark ? '' : `
			${ badgeSl } {
				background-color: ${ badgeStyle?.backgroundColor };
				color: ${ badgeStyle?.textColor };
				border-radius: ${ getBoxCSS( badgeStyle?.borderRadius ) };
			}
			${ titleSl } { color: ${ titleStyle?.color }; }
			${ subtitleSl } { color: ${ subtitleStyle?.color }; }
			` }

			${ sectionSl } .bpsc-pts-toggle-track {
				background-color: ${ isDark ? 'rgba(255,255,255,0.15)' : toggleStyle?.trackBg };
			}
			${ sectionSl } .bpsc-pts-toggle-input:checked + .bpsc-pts-toggle-track {
				background-color: ${ isDark ? accent : ( toggleStyle?.activeTrackBg || accent ) };
			}
			${ sectionSl } .bpsc-pts-toggle-thumb {
				background-color: ${ toggleStyle?.thumbColor };
			}
			${ sectionSl } .bpsc-pts-toggle-label {
				color: ${ isDark ? '#94a3b8' : toggleStyle?.labelColor };
			}
			${ sectionSl } .bpsc-pts-toggle-label.is-active {
				color: ${ isDark ? '#f1f5f9' : ( toggleStyle?.activeLabelColor || accent ) };
			}
			${ sectionSl } .bpsc-pts-savings-badge {
				background-color: ${ toggleStyle?.savingsBadgeBg };
				color: ${ toggleStyle?.savingsBadgeColor };
			}

			${ isDark ? '' : `
			${ cardSl } {
				background-color: ${ cardStyle?.backgroundColor };
				border-color: ${ cardStyle?.borderColor };
				border-radius: ${ getBoxCSS( cardStyle?.borderRadius ) };
				padding: ${ getBoxCSS( cardStyle?.padding?.desktop ) };
			}
			${ cardSl }:hover {
				box-shadow: ${ cardStyle?.hoverShadow };
			}
			${ hlCardSl } {
				background-color: ${ highlightedCardStyle?.backgroundColor };
				border-radius: ${ getBoxCSS( highlightedCardStyle?.borderRadius ) };
				border-color: transparent;
			}
			` }

			${ sectionSl } .bpsc-pts-plan-grid {
				grid-template-columns: repeat( ${ cols.desktop }, 1fr );
			}

			${ isDark ? '' : `
			${ planNameSl } { color: ${ planNameStyle?.color }; }
			${ hlCardSl } ${ sectionSl } .bpsc-pts-plan-name { color: ${ planNameStyle?.highlightedColor }; }
			${ sectionSl } .bpsc-pts-card.is-highlighted .bpsc-pts-plan-name { color: ${ planNameStyle?.highlightedColor }; }
			${ planDescSl } { color: ${ planDescStyle?.color }; }
			${ sectionSl } .bpsc-pts-card.is-highlighted .bpsc-pts-plan-desc { color: ${ planDescStyle?.highlightedColor }; }
			${ priceSl } { color: ${ priceStyle?.color }; }
			${ sectionSl } .bpsc-pts-card.is-highlighted .bpsc-pts-price-amount { color: ${ priceStyle?.highlightedColor }; }
			${ periodSl } { color: ${ priceStyle?.periodColor }; }
			${ sectionSl } .bpsc-pts-card.is-highlighted .bpsc-pts-price-period { color: ${ priceStyle?.highlightedPeriodColor }; }
			${ featureSl } { color: ${ featureStyle?.color }; }
			${ sectionSl } .bpsc-pts-card.is-highlighted .bpsc-pts-feature-text { color: ${ featureStyle?.highlightedColor }; }
			` }

			${ sectionSl } .bpsc-pts-feature-icon.is-included { color: ${ isDark ? '#34d399' : featureStyle?.includedIconColor }; }
			${ sectionSl } .bpsc-pts-feature-icon.is-excluded { color: ${ isDark ? 'rgba(255,255,255,0.25)' : featureStyle?.excludedIconColor }; }
			${ sectionSl } .bpsc-pts-card.is-highlighted .bpsc-pts-feature-icon.is-included { color: ${ isDark ? 'rgba(255,255,255,0.9)' : ( featureStyle?.highlightedColor || 'rgba(255,255,255,0.9)' ) }; }
			${ sectionSl } .bpsc-pts-card.is-highlighted .bpsc-pts-feature-icon.is-excluded { color: ${ isDark ? 'rgba(255,255,255,0.3)' : `color-mix( in srgb, ${ featureStyle?.highlightedColor || '#ffffff' } 35%, transparent )` }; }

			${ isDark ? '' : `
			${ ctaSl } {
				background-color: ${ ctaBtnStyle?.backgroundColor };
				color: ${ ctaBtnStyle?.textColor };
				border-radius: ${ getBoxCSS( ctaBtnStyle?.borderRadius ) };
				padding: ${ getBoxCSS( ctaBtnStyle?.padding?.desktop ) };
			}
			${ ctaSl }:hover {
				background-color: ${ ctaBtnStyle?.hoverBg };
				color: ${ ctaBtnStyle?.hoverColor };
			}
			${ ctaHlSl } {
				background-color: ${ ctaBtnStyle?.highlightedBg };
				color: ${ ctaBtnStyle?.highlightedTextColor };
			}
			${ ctaHlSl }:hover {
				background-color: ${ ctaBtnStyle?.highlightedHoverBg };
				color: ${ ctaBtnStyle?.highlightedHoverColor };
			}
			${ sectionSl } .bpsc-pts-s4-tab-badge {
				background-color: ${ toggleStyle?.savingsBadgeBg };
				color: ${ toggleStyle?.savingsBadgeColor };
			}
			/* Style 4: outline buttons in the button colour, the highlighted plan filled.
			   (Inline accent text on the accent background made the label invisible.) */
			${ sectionSl } .bpsc-pts-s4-cta {
				background-color: transparent;
				border-color: ${ ctaBtnStyle?.backgroundColor };
				color: ${ ctaBtnStyle?.backgroundColor };
			}
			${ sectionSl } .bpsc-pts-s4-cta:hover,
			${ sectionSl } .bpsc-pts-s4-cta.bpsc-pts-s4-cta--hl {
				background-color: ${ ctaBtnStyle?.backgroundColor };
				border-color: ${ ctaBtnStyle?.backgroundColor };
				color: ${ ctaBtnStyle?.textColor };
				opacity: 1;
			}
			${ sectionSl } .bpsc-pts-s4-cta.bpsc-pts-s4-cta--hl:hover {
				background-color: ${ ctaBtnStyle?.hoverBg };
				border-color: ${ ctaBtnStyle?.hoverBg };
				color: ${ ctaBtnStyle?.hoverColor };
			}
			` }

			/* Comparison table */
			${ isDark ? '' : `
			${ sectionSl } .bpsc-pts-comp-table th {
				background-color: ${ compTableStyle?.headerBg };
				color: ${ compTableStyle?.headerColor };
				border-color: ${ compTableStyle?.borderColor };
			}
			${ sectionSl } .bpsc-pts-comp-table tr:nth-child(even) td {
				background-color: ${ compTableStyle?.rowAltBg };
			}
			${ sectionSl } .bpsc-pts-comp-table td {
				background-color: ${ compTableStyle?.rowBg };
				color: ${ compTableStyle?.rowColor };
				border-color: ${ compTableStyle?.borderColor };
			}
			${ sectionSl } .bpsc-pts-comp-table .bpsc-pts-cell-check { color: ${ compTableStyle?.checkColor }; }
			${ sectionSl } .bpsc-pts-comp-table .bpsc-pts-cell-cross { color: ${ compTableStyle?.crossColor }; }
			` }

			/* FAQ */
			${ isDark ? '' : `
			${ faqSl } { border-color: ${ faqStyle?.borderColor }; }
			${ faqQSl } { color: ${ faqStyle?.questionColor }; }
			${ faqASl } { color: ${ faqStyle?.answerColor }; }
			${ sectionSl } .bpsc-pts-faq-icon { color: ${ faqStyle?.iconColor }; }
			${ sectionSl } .bpsc-pts-faq-title { color: ${ faqStyle?.titleColor }; }
			` }

			/* Accent variable (the dark preset's glow, ribbon and highlights use it) */
			${ mainSl } { --bpsc-pts-accent: ${ accent }; }
			/* Text that sits on the accent: dark or white, whichever reads */
			${ mainSl } { --bpsc-pts-on-accent: ${ readableTextOn( accent ) }; }

			/* Accent overrides for highlighted pill + ribbon */
			${ mainSl } .bpsc-pts-highlight-badge {
				background-color: ${ accent };
				color: ${ readableTextOn( accent ) };
			}
			${ mainSl } .bpsc-pts-card:not(.is-highlighted) .bpsc-pts-cta-btn {
				--pts-cta-accent: ${ accent };
			}

			@media ( min-width: 641px ) and ( max-width: 1024px ) {
				${ sectionSl } { padding: ${ getBoxCSS( wrapper?.padding?.tablet ) }; }
				${ sectionSl } .bpsc-pts-plan-grid {
					grid-template-columns: repeat( ${ cols.tablet }, 1fr );
				}
				${ isDark ? '' : `
				${ cardSl } { padding: ${ getBoxCSS( cardStyle?.padding?.tablet ) }; }
				${ ctaSl } { padding: ${ getBoxCSS( ctaBtnStyle?.padding?.tablet ) }; }
				` }
			}

			@media ( max-width: 640px ) {
				${ sectionSl } { padding: ${ getBoxCSS( wrapper?.padding?.mobile ) }; }
				${ sectionSl } .bpsc-pts-plan-grid {
					grid-template-columns: repeat( ${ cols.mobile }, 1fr );
				}
				${ isDark ? '' : `
				${ cardSl } { padding: ${ getBoxCSS( cardStyle?.padding?.mobile ) }; }
				${ ctaSl } { padding: ${ getBoxCSS( ctaBtnStyle?.padding?.mobile ) }; }
				` }
			}
		` } }
		/>
	);
};

export default Style;
