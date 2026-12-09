import { getBackgroundCSS, getBoxCSS, getTypoCSS } from '../../../../../bpl-tools/utils/getCSS';
import { cssAttributes } from "../../../utils/cssSafe";

const Style = ( { attributes: rawAttributes, id } ) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
	const {
		themeStyle,
		wrapper,
		grid,
		accentColor,
		cardStyle,
		projectTitleStyle,
		metaStyle,
		tagStyle,
		sectionHeaderStyle,
		ctaStyle,
		elements,
	} = attributes;

	const theme  = themeStyle?.theme || 'style-1';
	const isDark = theme === 'style-3';
	const accent = accentColor?.color || '#6366f1';

	const mainSl        = `#${ id }`;
	const sectionSl     = `${ mainSl } .bpsc-pp-section`;
	const containerSl   = `${ sectionSl } .bpsc-pp-container`;
	const badgeSl       = `${ sectionSl } .bpsc-pp-badge`;
	const titleSl       = `${ sectionSl } .bpsc-pp-title`;
	const subtitleSl    = `${ sectionSl } .bpsc-pp-subtitle`;
	const cardSl        = `${ sectionSl } .bpsc-pp-card`;
	const projTitleSl   = `${ sectionSl } .bpsc-pp-card-title`;
	const descSl        = `${ sectionSl } .bpsc-pp-card-description`;
	const btnOneSl      = `${ sectionSl } .bpsc-pp-btn--primary`;
	const btnTwoSl      = `${ sectionSl } .bpsc-pp-btn--secondary`;
	const tagChipSl     = `${ sectionSl } .bpsc-pp-tag-chip`;

	const maxW = wrapper?.maxWidth  || '1280px';
	const colD = grid?.columns?.desktop || 3;
	const colT = grid?.columns?.tablet  || 2;
	const gapD = grid?.gap?.desktop     || '24px';
	const gapT = grid?.gap?.tablet      || '20px';
	const gapM = grid?.gap?.mobile      || '16px';
	const aspect = grid?.imageAspect    || '4/3';

	return (
		<style
			dangerouslySetInnerHTML={ {
				__html: `
			${ getTypoCSS( '', sectionHeaderStyle?.titleTypo )?.googleFontLink    || '' }
			${ getTypoCSS( '', sectionHeaderStyle?.subtitleTypo )?.googleFontLink  || '' }
			${ getTypoCSS( '', projectTitleStyle?.typo )?.googleFontLink           || '' }
			${ getTypoCSS( '', metaStyle?.descriptionTypo )?.googleFontLink        || '' }
			${ getTypoCSS( '', ctaStyle?.typo )?.googleFontLink                    || '' }

			${ getTypoCSS( titleSl,     sectionHeaderStyle?.titleTypo    )?.styles || '' }
			${ getTypoCSS( subtitleSl,  sectionHeaderStyle?.subtitleTypo )?.styles || '' }
			${ getTypoCSS( projTitleSl, projectTitleStyle?.typo           )?.styles || '' }
			${ getTypoCSS( descSl,      metaStyle?.descriptionTypo        )?.styles || '' }
			${ getTypoCSS( btnOneSl,    ctaStyle?.typo                    )?.styles || '' }

			/* CSS variables */
			${ mainSl } {
				--bpsc-pp-accent: ${ accent };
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
				background-color: ${ sectionHeaderStyle?.badgeBg    || '#eef2ff' };
				color:            ${ sectionHeaderStyle?.badgeColor  || '#4f46e5' };
			}
			${ titleSl }    { color: ${ sectionHeaderStyle?.titleColor    || '#111827' }; }
			${ subtitleSl } { color: ${ sectionHeaderStyle?.subtitleColor || '#6b7280' }; }
			` }

			/* Cards */
			${ isDark ? '' : `
			${ cardSl } {
				background-color: ${ cardStyle?.backgroundColor || '#ffffff' };
				border: ${ cardStyle?.borderWidth || '1px' } solid ${ cardStyle?.borderColor || '#e5e7eb' };
				border-radius: ${ getBoxCSS( cardStyle?.borderRadius ) || '12px' };
				box-shadow: ${ cardStyle?.shadow || '0 4px 12px -2px rgba(0,0,0,0.08)' };
			}
			${ cardSl }:hover {
				box-shadow: ${ cardStyle?.hoverShadow || '0 12px 32px -4px rgba(0,0,0,0.14)' };
				${ cardStyle?.hoverAccentBorder !== false ? `border-top-color: var( --bpsc-pp-item-accent, ${ accent } );` : '' }
			}
			` }

			/* Project title */
			${ isDark ? '' : `
			${ projTitleSl } { color: ${ projectTitleStyle?.color || '#111827' }; }
			` }

			/* Style 5 featured card: follow the same colour settings as the other
			   cards. Its text was hard-coded dark, so a dark Card Background made
			   the featured title and description unreadable. */
			${ isDark ? '' : `
			${ sectionSl } .bpsc-pp-s5-hero-title       { color: ${ projectTitleStyle?.color   || '#111827' }; }
			${ sectionSl } .bpsc-pp-s5-hero-client      { color: ${ metaStyle?.clientColor      || '#6b7280' }; }
			${ sectionSl } .bpsc-pp-s5-hero-description { color: ${ metaStyle?.descriptionColor || '#374151' }; }
			${ sectionSl } .bpsc-pp-s5-hero-link--secondary {
				color: ${ projectTitleStyle?.color || '#374151' };
				border-color: ${ cardStyle?.borderColor || '#d1d5db' };
			}
			${ sectionSl } .bpsc-pp-s5-hero-link--secondary:hover {
				background-color: ${ tagStyle?.chipBg || '#f3f4f6' };
			}
			/* Text on the accent fill follows the primary-button text colour, so a
			   light accent (gold, sand) can use dark text instead of fixed white. */
			${ sectionSl } .bpsc-pp-s5-featured-chip,
			${ sectionSl } .bpsc-pp-s5-hero-link--primary {
				color: ${ ctaStyle?.btnOneColor || '#ffffff' };
			}
			` }

			/* Meta colours */
			${ isDark ? '' : `
			${ sectionSl } .bpsc-pp-card-client { color: ${ metaStyle?.clientColor      || '#6b7280' }; }
			${ sectionSl } .bpsc-pp-card-year   { color: ${ metaStyle?.yearColor        || '#9ca3af' }; }
			${ descSl }                          { color: ${ metaStyle?.descriptionColor || '#374151' }; }
			` }

			/* Tag chips */
			${ isDark ? '' : `
			${ tagChipSl } {
				background-color: ${ tagStyle?.chipBg    || 'rgba(99,102,241,0.1)' };
				color:            ${ tagStyle?.chipColor || '#4f46e5' };
				border-radius:    ${ getBoxCSS( tagStyle?.chipRadius ) || '6px' };
			}
			` }

			/* Grid */
			${ sectionSl } .bpsc-pp-grid {
				grid-template-columns: repeat( ${ colD }, 1fr );
				gap: ${ gapD };
			}

			/* Image aspect ratio */
			${ sectionSl } .bpsc-pp-card-img-wrap {
				aspect-ratio: ${ aspect };
			}

			/* CTA buttons */
			${ elements?.isCta ? `
			${ isDark ? '' : `
			${ btnOneSl } {
				background-color: ${ ctaStyle?.btnOneBg    || accent };
				color:            ${ ctaStyle?.btnOneColor || '#ffffff' };
				border-radius:    ${ getBoxCSS( ctaStyle?.borderRadius ) || '8px' };
				padding:          ${ getBoxCSS( ctaStyle?.padding?.desktop ) };
			}
			${ btnOneSl }:hover {
				background-color: ${ ctaStyle?.btnOneHoverBg    || '#4f46e5' };
				color:            ${ ctaStyle?.btnOneHoverColor || '#ffffff' };
			}
			${ btnTwoSl } {
				background-color: ${ ctaStyle?.btnTwoBg    || 'transparent' };
				color:            ${ ctaStyle?.btnTwoColor || '#374151' };
				border-radius:    ${ getBoxCSS( ctaStyle?.borderRadius ) || '8px' };
				padding:          ${ getBoxCSS( ctaStyle?.padding?.desktop ) };
			}
			${ btnTwoSl }:hover {
				background-color: ${ ctaStyle?.btnTwoHoverBg || '#f3f4f6' };
			}
			` }
			` : '' }

			/* Tablet */
			@media ( min-width: 641px ) and ( max-width: 1024px ) {
				${ sectionSl } { padding: ${ getBoxCSS( wrapper?.padding?.tablet ) }; }
				${ sectionSl } .bpsc-pp-grid {
					grid-template-columns: repeat( ${ colT }, 1fr );
					gap: ${ gapT };
				}
				${ elements?.isCta && ! isDark ? `
				${ btnOneSl } { padding: ${ getBoxCSS( ctaStyle?.padding?.tablet ) }; }
				${ btnTwoSl } { padding: ${ getBoxCSS( ctaStyle?.padding?.tablet ) }; }
				` : '' }
			}

			/* Mobile */
			@media ( max-width: 640px ) {
				${ sectionSl } { padding: ${ getBoxCSS( wrapper?.padding?.mobile ) }; }
				${ sectionSl } .bpsc-pp-grid {
					grid-template-columns: 1fr;
					gap: ${ gapM };
				}
				${ elements?.isCta && ! isDark ? `
				${ btnOneSl } { padding: ${ getBoxCSS( ctaStyle?.padding?.mobile ) }; }
				${ btnTwoSl } { padding: ${ getBoxCSS( ctaStyle?.padding?.mobile ) }; }
				` : '' }
			}
		` } }
		/>
	);
};

export default Style;
