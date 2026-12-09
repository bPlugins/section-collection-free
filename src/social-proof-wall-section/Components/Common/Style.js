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
		cardStyle,
		ctaStyle,
		reviewBadgeStyle,
		counterStyle,
	} = attributes;

	const theme   = themeStyle?.theme || 'style-1';
	const isDark  = theme === 'style-3';
	const accent  = accentColor?.color || '#6366f1';

	const mainSl      = `#${ id }`;
	const sectionSl   = `${ mainSl } .bpsc-spw-section`;
	const containerSl = `${ sectionSl } .bpsc-spw-container`;
	const badgeSl     = `${ sectionSl } .bpsc-spw-badge`;
	const titleSl     = `${ sectionSl } .bpsc-spw-title`;
	const subtitleSl  = `${ sectionSl } .bpsc-spw-subtitle`;
	const cardSl      = `${ sectionSl } .bpsc-spw-card`;
	const quoteSl     = `${ sectionSl } .bpsc-spw-quote`;
	const authorNameSl = `${ sectionSl } .bpsc-spw-author-name`;
	const authorRoleSl = `${ sectionSl } .bpsc-spw-author-role`;
	const starSl       = `${ sectionSl } .bpsc-spw-star`;
	const chipSl       = `${ sectionSl } .bpsc-spw-chip`;
	const ctaSl        = `${ sectionSl } .bpsc-spw-cta`;
	const rbSl         = `${ sectionSl } .bpsc-spw-rb-card`;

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

			/* Card grid columns */
			${ sectionSl } .bpsc-spw-grid {
				column-count: ${ cols.desktop };
				column-gap: ${ gapD };
			}

			${ sectionSl } .bpsc-spw-flex-grid {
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
			${ quoteSl } { color: ${ cardStyle?.quoteColor }; font-size: ${ cardStyle?.quoteFontSize?.desktop || 15 }px; }
			${ authorNameSl } { color: ${ cardStyle?.authorNameColor }; }
			${ authorRoleSl } { color: ${ cardStyle?.authorRoleColor }; }
			${ starSl } { color: ${ cardStyle?.starColor }; }
			${ chipSl } {
				background-color: ${ cardStyle?.chipBackgroundColor };
				color: ${ cardStyle?.chipTextColor };
			}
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

			/* Review badge bar */
			${ isDark ? '' : `
			${ rbSl } {
				background-color: ${ reviewBadgeStyle?.backgroundColor };
				border: 1px solid ${ reviewBadgeStyle?.borderColor };
				border-radius: ${ getBoxCSS( reviewBadgeStyle?.borderRadius ) };
			}
			${ sectionSl } .bpsc-spw-rb-platform { color: ${ reviewBadgeStyle?.platformColor }; }
			${ sectionSl } .bpsc-spw-rb-score { color: ${ reviewBadgeStyle?.scoreColor }; }
			${ sectionSl } .bpsc-spw-rb-count { color: ${ reviewBadgeStyle?.countColor }; }
			${ sectionSl } .bpsc-spw-rb-star { color: ${ reviewBadgeStyle?.starColor }; }
			${ sectionSl } .bpsc-spw-s4-hub-card {
				background-color: ${ reviewBadgeStyle?.backgroundColor };
				border-color: ${ reviewBadgeStyle?.borderColor };
			}
			${ sectionSl } .bpsc-spw-s4-hub-platform,
			${ sectionSl } .bpsc-spw-s4-hub-out-of,
			${ sectionSl } .bpsc-spw-s4-hub-count { color: ${ reviewBadgeStyle?.countColor }; }
			${ sectionSl } .bpsc-spw-s4-hub-score { color: ${ reviewBadgeStyle?.scoreColor }; }
			${ sectionSl } .bpsc-spw-s4-hub-stars .bpsc-spw-star.is-filled { color: ${ reviewBadgeStyle?.starColor }; }
			` }

			/* Social proof counters */
			${ isDark ? '' : `
			${ sectionSl } .bpsc-spw-counter-value {
				color: ${ counterStyle?.valueColor };
				font-size: ${ counterStyle?.valueFontSize?.desktop || 32 }px;
			}
			${ sectionSl } .bpsc-spw-counter-label {
				color: ${ counterStyle?.labelColor };
				font-size: ${ counterStyle?.labelFontSize?.desktop || 14 }px;
			}
			${ sectionSl } .bpsc-spw-counter-sep { background-color: ${ counterStyle?.separatorColor }; }
			` }

			/* Accent */
			${ mainSl } { --bpsc-spw-accent: ${ accent }; }
			/* Avatar initials: dark or white, whichever reads on the accent (was always white). */
			${ isDark ? '' : `${ sectionSl } .bpsc-spw-avatar-placeholder { color: ${ readableTextOn( accent ) }; }` }

			/* Marquee (Style 5) */
			${ sectionSl } .bpsc-spw-marquee-row--left  { animation-duration: ${ layout?.marqueeSpeed || 40 }s; }
			${ sectionSl } .bpsc-spw-marquee-row--right { animation-duration: ${ layout?.marqueeSpeed || 40 }s; }

			@media ( min-width: 641px ) and ( max-width: 1024px ) {
				${ sectionSl } { padding: ${ getBoxCSS( wrapper?.padding?.tablet ) }; }
				${ sectionSl } .bpsc-spw-grid { column-count: ${ cols.tablet }; column-gap: ${ gapT }; }
				${ sectionSl } .bpsc-spw-flex-grid { grid-template-columns: repeat( ${ cols.tablet }, 1fr ); gap: ${ gapT }; }
				${ isDark ? '' : `
				${ cardSl } { padding: ${ getBoxCSS( cardStyle?.padding?.tablet ) }; }
				${ quoteSl } { font-size: ${ cardStyle?.quoteFontSize?.tablet || 15 }px; }
				${ ctaSl } { padding: ${ getBoxCSS( ctaStyle?.padding?.tablet ) }; }
				${ sectionSl } .bpsc-spw-counter-value { font-size: ${ counterStyle?.valueFontSize?.tablet || 28 }px; }
				${ sectionSl } .bpsc-spw-counter-label { font-size: ${ counterStyle?.labelFontSize?.tablet || 14 }px; }
				` }
			}

			@media ( max-width: 640px ) {
				${ sectionSl } { padding: ${ getBoxCSS( wrapper?.padding?.mobile ) }; }
				${ sectionSl } .bpsc-spw-grid { column-count: ${ cols.mobile }; column-gap: ${ gapM }; }
				${ sectionSl } .bpsc-spw-flex-grid { grid-template-columns: repeat( ${ cols.mobile }, 1fr ); gap: ${ gapM }; }
				${ isDark ? '' : `
				${ cardSl } { padding: ${ getBoxCSS( cardStyle?.padding?.mobile ) }; }
				${ quoteSl } { font-size: ${ cardStyle?.quoteFontSize?.mobile || 14 }px; }
				${ ctaSl } { padding: ${ getBoxCSS( ctaStyle?.padding?.mobile ) }; }
				${ sectionSl } .bpsc-spw-counter-value { font-size: ${ counterStyle?.valueFontSize?.mobile || 24 }px; }
				${ sectionSl } .bpsc-spw-counter-label { font-size: ${ counterStyle?.labelFontSize?.mobile || 13 }px; }
				` }
			}
		` } }
		/>
	);
};

export default Style;
