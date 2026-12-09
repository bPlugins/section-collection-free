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
		titleStyle,
		subtitleStyle,
		badgeStyle,
		cardStyle,
		ctaStyle,
		statStyle,
	} = attributes;

	const theme   = themeStyle?.theme || 'style-1';
	const isDark  = theme === 'style-3';
	const accent  = accentColor?.color || '#4f46e5';

	const mainSl      = `#${ id }`;
	const sectionSl   = `${ mainSl } .bpsc-ars-section`;
	const containerSl = `${ sectionSl } .bpsc-ars-container`;
	const badgeSl     = `${ sectionSl } .bpsc-ars-badge`;
	const titleSl     = `${ sectionSl } .bpsc-ars-title`;
	const subtitleSl  = `${ sectionSl } .bpsc-ars-subtitle`;
	const cardSl      = `${ sectionSl } .bpsc-ars-card`;
	const ctaSl       = `${ sectionSl } .bpsc-ars-cta`;

	const cols    = layout?.columns || { desktop: 3, tablet: 2, mobile: 1 };
	const gapD    = layout?.gap?.desktop || '24px';
	const gapT    = layout?.gap?.tablet  || '20px';
	const gapM    = layout?.gap?.mobile  || '16px';
	const maxW    = layout?.maxWidth     || '1200px';
	const colAlign = layout?.contentAlign || 'center';

	return (
		<style
			dangerouslySetInnerHTML={ {
				__html: `
			${ getTypoCSS( '', titleStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', subtitleStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', badgeStyle?.typo )?.googleFontLink }
			${ getTypoCSS( '', ctaStyle?.typo )?.googleFontLink }

			${ getTypoCSS( titleSl, titleStyle?.typo )?.styles }
			${ getTypoCSS( subtitleSl, subtitleStyle?.typo )?.styles }
			${ getTypoCSS( badgeSl, badgeStyle?.typo )?.styles }
			${ getTypoCSS( ctaSl, ctaStyle?.typo )?.styles }

			${ sectionSl } {
				${ isDark ? '' : getBackgroundCSS( wrapper?.bg ) }
				padding: ${ getBoxCSS( wrapper?.padding?.desktop ) };
			}

			${ containerSl } {
				max-width: ${ maxW };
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

			/* Card grid */
			${ sectionSl } .bpsc-ars-grid {
				grid-template-columns: repeat( ${ cols.desktop }, 1fr );
				gap: ${ gapD };
			}

			/* Card base */
			${ isDark ? '' : `
			${ cardSl } {
				background-color: ${ cardStyle?.backgroundColor };
				border: ${ cardStyle?.borderWidth } solid ${ cardStyle?.borderColor };
				border-radius: ${ getBoxCSS( cardStyle?.borderRadius ) };
				box-shadow: ${ cardStyle?.shadow };
				padding: ${ getBoxCSS( cardStyle?.padding?.desktop ) };
			}
			${ cardSl }:hover {
				box-shadow: ${ cardStyle?.hoverShadow };
			}
			${ sectionSl } .bpsc-ars-award-name { color: ${ cardStyle?.awardNameColor }; font-size: ${ cardStyle?.awardNameFontSize?.desktop || 16 }px; }
			${ sectionSl } .bpsc-ars-awarding-body { color: ${ cardStyle?.awardBodyColor }; font-size: ${ cardStyle?.awardBodyFontSize?.desktop || 13 }px; }
			${ sectionSl } .bpsc-ars-year-chip { color: ${ cardStyle?.yearColor }; font-size: ${ cardStyle?.awardBodyFontSize?.desktop || 13 }px; }
			${ sectionSl } .bpsc-ars-description { color: ${ cardStyle?.descriptionColor }; }
			/* Style 5 timeline text and the year chip use the same card colours
			   (they were fixed dark / light grey and vanished on dark cards). */
			${ sectionSl } .bpsc-ars-s2-badge-item {
				background-color: ${ cardStyle?.backgroundColor };
				border-color: ${ cardStyle?.borderColor };
			}
			${ sectionSl } .bpsc-ars-s2-badge-label { color: ${ cardStyle?.awardNameColor }; }
			${ sectionSl } .bpsc-ars-s5-card {
				background-color: ${ cardStyle?.backgroundColor };
				border-color: ${ cardStyle?.borderColor };
				border-radius: ${ getBoxCSS( cardStyle?.borderRadius ) };
			}
			${ sectionSl } .bpsc-ars-s5-timeline::before { background-color: ${ cardStyle?.borderColor }; }
			${ sectionSl } .bpsc-ars-s5-award-name { color: ${ cardStyle?.awardNameColor }; }
			${ sectionSl } .bpsc-ars-s5-awarding-body { color: ${ cardStyle?.awardBodyColor }; }
			${ sectionSl } .bpsc-ars-s5-description { color: ${ cardStyle?.descriptionColor }; }
			${ sectionSl } .bpsc-ars-year-chip { background-color: color-mix( in srgb, ${ cardStyle?.yearColor || '#6b7280' } 14%, transparent ); }
			` }

			/* CTA button */
			${ isDark ? '' : `
			${ ctaSl } {
				background-color: ${ ctaStyle?.backgroundColor };
				color: ${ ctaStyle?.textColor };
				border-radius: ${ getBoxCSS( ctaStyle?.borderRadius ) };
				padding: ${ getBoxCSS( ctaStyle?.padding?.desktop ) };
			}
			${ ctaSl }:hover {
				background-color: ${ ctaStyle?.hoverBg };
				color: ${ ctaStyle?.hoverColor };
			}
			` }

			/* Stat strip */
			${ isDark ? '' : `
			${ sectionSl } .bpsc-ars-stat-value {
				color: ${ statStyle?.valueColor };
				font-size: ${ statStyle?.valueFontSize?.desktop || 32 }px;
			}
			${ sectionSl } .bpsc-ars-stat-label {
				color: ${ statStyle?.labelColor };
				font-size: ${ statStyle?.labelFontSize?.desktop || 14 }px;
			}
			${ sectionSl } .bpsc-ars-stat-sep { background-color: ${ statStyle?.separatorColor }; }
			` }

			/* Accent CSS variable */
			${ mainSl } { --bpsc-ars-accent: ${ accent }; }

			/* Marquee speed (Style 2) */
			${ sectionSl } .bpsc-ars-s2-track { animation-duration: ${ layout?.marqueeSpeed || 40 }s; }

			@media ( min-width: 641px ) and ( max-width: 1024px ) {
				${ sectionSl } { padding: ${ getBoxCSS( wrapper?.padding?.tablet ) }; }
				${ sectionSl } .bpsc-ars-grid { grid-template-columns: repeat( ${ cols.tablet }, 1fr ); gap: ${ gapT }; }
				${ isDark ? '' : `
				${ cardSl } { padding: ${ getBoxCSS( cardStyle?.padding?.tablet ) }; }
				${ sectionSl } .bpsc-ars-award-name { font-size: ${ cardStyle?.awardNameFontSize?.tablet || 15 }px; }
				${ sectionSl } .bpsc-ars-awarding-body { font-size: ${ cardStyle?.awardBodyFontSize?.tablet || 13 }px; }
				${ sectionSl } .bpsc-ars-year-chip { font-size: ${ cardStyle?.awardBodyFontSize?.tablet || 13 }px; }
				${ ctaSl } { padding: ${ getBoxCSS( ctaStyle?.padding?.tablet ) }; }
				${ sectionSl } .bpsc-ars-stat-value { font-size: ${ statStyle?.valueFontSize?.tablet || 28 }px; }
				${ sectionSl } .bpsc-ars-stat-label { font-size: ${ statStyle?.labelFontSize?.tablet || 14 }px; }
				` }
			}

			@media ( max-width: 640px ) {
				${ sectionSl } { padding: ${ getBoxCSS( wrapper?.padding?.mobile ) }; }
				${ sectionSl } .bpsc-ars-grid { grid-template-columns: repeat( ${ cols.mobile }, 1fr ); gap: ${ gapM }; }
				${ isDark ? '' : `
				${ cardSl } { padding: ${ getBoxCSS( cardStyle?.padding?.mobile ) }; }
				${ sectionSl } .bpsc-ars-award-name { font-size: ${ cardStyle?.awardNameFontSize?.mobile || 14 }px; }
				${ sectionSl } .bpsc-ars-awarding-body { font-size: ${ cardStyle?.awardBodyFontSize?.mobile || 12 }px; }
				${ sectionSl } .bpsc-ars-year-chip { font-size: ${ cardStyle?.awardBodyFontSize?.mobile || 12 }px; }
				${ ctaSl } { padding: ${ getBoxCSS( ctaStyle?.padding?.mobile ) }; }
				${ sectionSl } .bpsc-ars-stat-value { font-size: ${ statStyle?.valueFontSize?.mobile || 24 }px; }
				${ sectionSl } .bpsc-ars-stat-label { font-size: ${ statStyle?.labelFontSize?.mobile || 13 }px; }
				` }
			}
		` } }
		/>
	);
};

export default Style;
