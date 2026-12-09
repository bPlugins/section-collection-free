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
		cardStyle,
		jobTitleStyle,
		jobDescStyle,
		chipStyle,
		applyBtnStyle,
		benefitCardStyle,
		ctaStyle,
		ctaSecondaryStyle,
		filterPillStyle,
		accentColor,
	} = attributes;

	const isStyle3 = themeStyle?.theme === 'style-3';
	const accent   = accentColor?.color || '#6366f1';

	const mainSl        = `#${ id }`;
	const sectionSl     = `${ mainSl } .bpsc-ops-section`;
	const containerSl   = `${ sectionSl } .bpsc-ops-container`;
	const badgeSl       = `${ sectionSl } .bpsc-ops-badge`;
	const titleSl       = `${ sectionSl } .bpsc-ops-title`;
	const subtitleSl    = `${ sectionSl } .bpsc-ops-subtitle`;
	const cardSl        = `${ sectionSl } .bpsc-ops-card`;
	const jobTitleSl    = `${ sectionSl } .bpsc-ops-job-title`;
	const jobDescSl     = `${ sectionSl } .bpsc-ops-job-desc`;
	const applyBtnSl    = `${ sectionSl } .bpsc-ops-apply-btn`;
	const ctaPrimarySl  = `${ sectionSl } .bpsc-ops-cta-primary`;
	const ctaSecondarySl = `${ sectionSl } .bpsc-ops-cta-secondary`;
	const filterPillSl  = `${ sectionSl } .bpsc-ops-filter-pill`;
	const benefitCardSl = `${ sectionSl } .bpsc-ops-benefit-card`;

	return (
		<style
			dangerouslySetInnerHTML={ {
				__html: `
			${ getTypoCSS( '', titleStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', subtitleStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', badgeStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', jobTitleStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', jobDescStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', applyBtnStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', ctaStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', ctaSecondaryStyle?.typo )?.googleFontLink }

			${ getTypoCSS( titleSl, titleStyle?.typo )?.styles }
			${ getTypoCSS( subtitleSl, subtitleStyle?.typo )?.styles }
			${ getTypoCSS( badgeSl, badgeStyle?.typo )?.styles }
			${ getTypoCSS( jobTitleSl, jobTitleStyle?.typo )?.styles }
			${ getTypoCSS( jobDescSl, jobDescStyle?.typo )?.styles }
			${ getTypoCSS( applyBtnSl, applyBtnStyle?.typo )?.styles }
			${ getTypoCSS( ctaPrimarySl, ctaStyle?.typo )?.styles }
			${ getTypoCSS( ctaSecondarySl, ctaSecondaryStyle?.typo )?.styles }

			${ sectionSl } {
				${ isStyle3 ? '' : getBackgroundCSS( wrapper?.bg ) }
				padding: ${ getBoxCSS( wrapper?.padding?.desktop ) };
				margin: ${ getBoxCSS( wrapper?.margin?.desktop ) };
			}

			${ containerSl } {
				max-width: ${ layout?.maxWidth || '1100px' };
				margin: 0 auto;
			}

			/* Header alignment applies to the section header only — not the cards. */
			${ sectionSl } .bpsc-ops-header {
				text-align: ${ layout?.contentAlign || 'center' };
			}
			/* The subtitle has a max-width, so it needs auto margins to sit centred
			   (in Two-Column Groups it stayed on the left under a centred title). */
			${ ( layout?.contentAlign || 'center' ) === 'center'
				? `${ sectionSl } .bpsc-ops-header .bpsc-ops-subtitle { margin-left: auto; margin-right: auto; }`
				: `${ sectionSl } .bpsc-ops-header .bpsc-ops-subtitle { margin-left: 0; margin-right: 0; }` }

			/* Accent variable (the dark preset's glow, pills and highlights use it) */
			${ mainSl } { --bpsc-ops-accent: ${ accent }; }
			/* Text that sits on the accent: dark or white, whichever reads */
			${ mainSl } { --bpsc-ops-on-accent: ${ readableTextOn( accent ) }; }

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
				background-color: ${ cardStyle?.backgroundColor };
				border-color: ${ cardStyle?.borderColor };
				border-radius: ${ getBoxCSS( cardStyle?.borderRadius ) };
				padding: ${ getBoxCSS( cardStyle?.padding?.desktop ) };
			}
			${ cardSl }:hover {
				box-shadow: ${ cardStyle?.hoverShadow };
			}
			` }

			${ isStyle3 ? '' : `
			${ jobTitleSl } { color: ${ jobTitleStyle?.color }; }
			${ jobDescSl }  { color: ${ jobDescStyle?.color }; }
			/* Department counts and table headings were fixed light grey (#9ca3af, too faint) */
			${ sectionSl } .bpsc-ops-s2-dept-count,
			${ sectionSl } .bpsc-ops-s4-th { color: ${ jobDescStyle?.color || '#6b7280' }; }
			` }

			${ isStyle3 ? '' : `
			${ applyBtnSl } {
				background-color: ${ applyBtnStyle?.backgroundColor };
				color: ${ applyBtnStyle?.textColor };
				border-radius: ${ getBoxCSS( applyBtnStyle?.borderRadius ) };
				padding: ${ getBoxCSS( applyBtnStyle?.padding?.desktop ) };
			}
			${ applyBtnSl }:hover {
				background-color: ${ applyBtnStyle?.hoverBg };
				color: ${ applyBtnStyle?.hoverColor };
			}
			` }

			${ isStyle3 ? '' : `
			${ sectionSl } .bpsc-ops-chip-dept {
				background-color: ${ chipStyle?.deptBg };
				color: ${ chipStyle?.deptColor };
				border-radius: ${ chipStyle?.borderRadius };
			}
			${ sectionSl } .bpsc-ops-chip-location {
				background-color: ${ chipStyle?.locationBg };
				color: ${ chipStyle?.locationColor };
				border-radius: ${ chipStyle?.borderRadius };
			}
			${ sectionSl } .bpsc-ops-chip-type {
				background-color: ${ chipStyle?.typeBg };
				color: ${ chipStyle?.typeColor };
				border-radius: ${ chipStyle?.borderRadius };
			}
			` }

			${ isStyle3 ? '' : `
			${ benefitCardSl } {
				background-color: ${ benefitCardStyle?.backgroundColor };
				border-color: ${ benefitCardStyle?.borderColor };
				border-radius: ${ getBoxCSS( benefitCardStyle?.borderRadius ) };
			}
			${ sectionSl } .bpsc-ops-benefit-icon-wrap {
				background-color: ${ benefitCardStyle?.iconBg };
			}
			${ sectionSl } .bpsc-ops-benefit-icon {
				color: ${ benefitCardStyle?.iconColor };
			}
			${ sectionSl } .bpsc-ops-benefit-label {
				color: ${ benefitCardStyle?.labelColor };
			}
			${ sectionSl } .bpsc-ops-benefit-desc {
				color: ${ benefitCardStyle?.descColor };
			}
			` }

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

			${ isStyle3 ? '' : `
			${ filterPillSl } {
				background-color: ${ filterPillStyle?.inactiveBg };
				color: ${ filterPillStyle?.inactiveColor };
				border-radius: ${ filterPillStyle?.borderRadius };
			}
			${ filterPillSl }.is-active {
				background-color: ${ filterPillStyle?.activeBg };
				color: ${ filterPillStyle?.activeColor };
			}
			` }

			/* Accent inheritance for highlighted cards */
			${ mainSl } .bpsc-ops-card.is-highlighted {
				border-color: ${ accent };
				box-shadow: 0 0 0 1px ${ accent };
			}
			${ mainSl } .bpsc-ops-highlighted-badge {
				background-color: ${ accent };
				color: #ffffff;
			}

			@media ( min-width: 641px ) and ( max-width: 1024px ) {
				${ sectionSl } {
					padding: ${ getBoxCSS( wrapper?.padding?.tablet ) };
					margin: ${ getBoxCSS( wrapper?.margin?.tablet ) };
				}
				${ isStyle3 ? '' : `
				${ cardSl } {
					padding: ${ getBoxCSS( cardStyle?.padding?.tablet ) };
				}
				${ applyBtnSl } {
					padding: ${ getBoxCSS( applyBtnStyle?.padding?.tablet ) };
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
					padding: ${ getBoxCSS( cardStyle?.padding?.mobile ) };
				}
				${ applyBtnSl } {
					padding: ${ getBoxCSS( applyBtnStyle?.padding?.mobile ) };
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
