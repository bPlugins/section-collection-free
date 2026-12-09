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
		cardStyle,
		quoteStyle,
		pubNameStyle,
		sectionHeaderStyle,
		ctaStyle,
	} = attributes;

	const theme  = themeStyle?.theme || 'style-1';
	const isDark = theme === 'style-3';
	const accent = accentColor?.color || '#6366f1';

	const mainSl      = `#${ id }`;
	const sectionSl   = `${ mainSl } .bpsc-pm-section`;
	const containerSl = `${ sectionSl } .bpsc-pm-container`;
	const badgeSl     = `${ sectionSl } .bpsc-pm-badge`;
	const titleSl     = `${ sectionSl } .bpsc-pm-title`;
	const subtitleSl  = `${ sectionSl } .bpsc-pm-subtitle`;
	const cardSl      = `${ sectionSl } .bpsc-pm-card`;
	const quoteSl     = `${ sectionSl } .bpsc-pm-quote-text`;
	const pubNameSl   = `${ sectionSl } .bpsc-pm-pub-name`;
	const btnOneSl    = `${ sectionSl } .bpsc-pm-btn--primary`;

	const maxW = layout?.maxWidth     || '1200px';
	const colD = layout?.columns?.desktop || 3;
	const colT = layout?.columns?.tablet  || 2;
	const gapD = layout?.gap?.desktop     || '28px';
	const gapT = layout?.gap?.tablet      || '20px';
	const gapM = layout?.gap?.mobile      || '16px';

	return (
		<style
			dangerouslySetInnerHTML={ {
				__html: `
			${ getTypoCSS( '', sectionHeaderStyle?.titleTypo )?.googleFontLink   || '' }
			${ getTypoCSS( '', sectionHeaderStyle?.subtitleTypo )?.googleFontLink || '' }
			${ getTypoCSS( '', quoteStyle?.typo )?.googleFontLink                 || '' }
			${ getTypoCSS( '', pubNameStyle?.typo )?.googleFontLink               || '' }
			${ getTypoCSS( '', ctaStyle?.typo )?.googleFontLink                   || '' }

			${ getTypoCSS( titleSl,    sectionHeaderStyle?.titleTypo    )?.styles || '' }
			${ getTypoCSS( subtitleSl, sectionHeaderStyle?.subtitleTypo )?.styles || '' }
			${ getTypoCSS( quoteSl,    quoteStyle?.typo                 )?.styles || '' }
			${ getTypoCSS( pubNameSl,  pubNameStyle?.typo               )?.styles || '' }
			${ getTypoCSS( btnOneSl,   ctaStyle?.typo                   )?.styles || '' }

			/* CSS variables */
			${ mainSl } {
				--bpsc-pm-accent: ${ accent };
			}

			/* Section wrapper */
			${ isDark ? `
			${ sectionSl } {
				padding: ${ getBoxCSS( wrapper?.padding?.desktop ) };
			}
			` : `
			${ sectionSl } {
				${ getBackgroundCSS( wrapper?.bg ) }
				padding: ${ getBoxCSS( wrapper?.padding?.desktop ) };
			}
			` }

			/* Container */
			${ containerSl } { max-width: ${ maxW }; }

			/* Section header */
			${ isDark ? '' : `
			${ badgeSl } {
				background-color: ${ sectionHeaderStyle?.badgeBg || '#eef2ff' };
				color: ${ sectionHeaderStyle?.badgeColor || '#4f46e5' };
			}
			${ titleSl }    { color: ${ sectionHeaderStyle?.titleColor    || '#0f172a' }; }
			${ subtitleSl } { color: ${ sectionHeaderStyle?.subtitleColor || '#64748b' }; }
			` }

			/* Cards */
			${ isDark ? '' : `
			${ cardSl } {
				background-color: ${ cardStyle?.backgroundColor || '#ffffff' };
				border: ${ cardStyle?.borderWidth || '1px' } solid ${ cardStyle?.borderColor || '#e2e8f0' };
				border-radius: ${ getBoxCSS( cardStyle?.borderRadius ) || '12px' };
				box-shadow: ${ cardStyle?.shadow || '0 2px 12px rgba(0,0,0,0.07)' };
			}
			${ cardSl }:hover {
				box-shadow: ${ cardStyle?.hoverShadow || '0 8px 32px rgba(0,0,0,0.12)' };
				${ cardStyle?.hoverAccentBorder !== false ? `border-left-color: ${ accent };` : '' }
			}
			/* Style 2 logo tiles and the quote panel follow the card settings.
			   They were fixed white, so on a dark design the opened quote was
			   light text on a white panel. */
			${ sectionSl } .bpsc-pm-s2-logo-btn {
				background-color: ${ cardStyle?.backgroundColor || '#ffffff' };
			}
			${ sectionSl } .bpsc-pm-s2-logo-btn.bpsc-pm-s2-logo-btn--active {
				border-color: ${ accent };
			}
			${ sectionSl } .bpsc-pm-s2-panel-inner {
				background-color: ${ cardStyle?.backgroundColor || '#ffffff' };
				border-color: ${ cardStyle?.borderColor || '#e2e8f0' };
			}
			${ sectionSl } .bpsc-pm-s2-pub-label { color: ${ pubNameStyle?.color || '#64748b' }; }
			` }

			/* Quote text */
			${ isDark ? '' : `
			${ quoteSl } { color: ${ quoteStyle?.color || '#1e293b' }; }
			${ sectionSl } .bpsc-pm-quote-mark { color: ${ quoteStyle?.markColor || accent }; }
			` }

			/* Publication name */
			${ isDark ? '' : `
			${ pubNameSl } { color: ${ pubNameStyle?.color || '#64748b' }; }
			/* Reviewer, date and Style 5 strip names follow the publication-name
			   colour. They were a fixed light grey (#94a3b8), too faint to read. */
			${ sectionSl } .bpsc-pm-journalist,
			${ sectionSl } .bpsc-pm-date,
			${ sectionSl } .bpsc-pm-s5-strip-name { color: ${ pubNameStyle?.color || '#64748b' }; }
			` }

			/* Grid */
			${ sectionSl } .bpsc-pm-grid {
				grid-template-columns: repeat( ${ colD }, 1fr );
				gap: ${ gapD };
			}

			/* Style 4 — marquee speed */
			${ theme === 'style-4' ? `
			${ sectionSl } .bpsc-pm-s4-track {
				animation-duration: ${ layout?.marqueeSpeed || 40 }s;
			}
			@media ( prefers-reduced-motion: reduce ) {
				${ sectionSl } .bpsc-pm-s4-track {
					animation: none !important;
				}
			}
			` : '' }

			/* CTA button */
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
			` }

			/* Tablet */
			@media ( min-width: 641px ) and ( max-width: 1024px ) {
				${ sectionSl } { padding: ${ getBoxCSS( wrapper?.padding?.tablet ) }; }
				${ sectionSl } .bpsc-pm-grid {
					grid-template-columns: repeat( ${ colT }, 1fr );
					gap: ${ gapT };
				}
				${ isDark ? '' : `
				${ btnOneSl } { padding: ${ getBoxCSS( ctaStyle?.padding?.tablet ) }; }
				` }
			}

			/* Mobile */
			@media ( max-width: 640px ) {
				${ sectionSl } { padding: ${ getBoxCSS( wrapper?.padding?.mobile ) }; }
				${ sectionSl } .bpsc-pm-grid {
					grid-template-columns: 1fr;
					gap: ${ gapM };
				}
				${ isDark ? '' : `
				${ btnOneSl } { padding: ${ getBoxCSS( ctaStyle?.padding?.mobile ) }; }
				` }
			}
		` } }
		/>
	);
};

export default Style;
