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
		nameStyle,
		descriptionStyle,
		priceStyle,
		sectionHeaderStyle,
		filterStyle,
		ctaStyle,
	} = attributes;

	const theme  = themeStyle?.theme || 'style-1';
	const isDark = theme === 'style-4';
	const accent = accentColor?.color || '#f59e0b';

	const mainSl      = `#${ id }`;
	const sectionSl   = `${ mainSl } .bpsc-fm-section`;
	const containerSl = `${ sectionSl } .bpsc-fm-container`;
	const badgeSl     = `${ sectionSl } .bpsc-fm-badge`;
	const titleSl     = `${ sectionSl } .bpsc-fm-title`;
	const subtitleSl  = `${ sectionSl } .bpsc-fm-subtitle`;
	const filterSl    = `${ sectionSl } .bpsc-fm-filter-btn`;
	const filterActiveSl = `${ sectionSl } .bpsc-fm-filter-btn[aria-pressed="true"]`;
	const cardSl      = `${ sectionSl } .bpsc-fm-card`;
	const nameSl      = `${ sectionSl } .bpsc-fm-item-name`;
	const descSl      = `${ sectionSl } .bpsc-fm-item-description`;
	const priceSl     = `${ sectionSl } .bpsc-fm-price`;
	const btnOneSl    = `${ sectionSl } .bpsc-fm-btn--primary`;
	const btnTwoSl    = `${ sectionSl } .bpsc-fm-btn--secondary`;

	const maxW     = layout?.maxWidth        || '1200px';
	const colD     = layout?.columns?.desktop  || 3;
	const colT     = layout?.columns?.tablet   || 2;
	const gapD     = layout?.gap?.desktop      || '24px';
	const gapT     = layout?.gap?.tablet       || '20px';
	const gapM     = layout?.gap?.mobile       || '16px';

	return (
		<style
			dangerouslySetInnerHTML={ {
				__html: `
			${ getTypoCSS( '', sectionHeaderStyle?.titleTypo )?.googleFontLink    || '' }
			${ getTypoCSS( '', sectionHeaderStyle?.subtitleTypo )?.googleFontLink  || '' }
			${ getTypoCSS( '', nameStyle?.typo )?.googleFontLink                   || '' }
			${ getTypoCSS( '', descriptionStyle?.typo )?.googleFontLink            || '' }
			${ getTypoCSS( '', priceStyle?.typo )?.googleFontLink                  || '' }
			${ getTypoCSS( '', filterStyle?.typo )?.googleFontLink                 || '' }
			${ getTypoCSS( '', ctaStyle?.typo )?.googleFontLink                    || '' }

			${ getTypoCSS( titleSl,    sectionHeaderStyle?.titleTypo    )?.styles || '' }
			${ getTypoCSS( subtitleSl, sectionHeaderStyle?.subtitleTypo )?.styles || '' }
			${ getTypoCSS( nameSl,     nameStyle?.typo                  )?.styles || '' }
			${ getTypoCSS( descSl,     descriptionStyle?.typo           )?.styles || '' }
			${ getTypoCSS( priceSl,    priceStyle?.typo                 )?.styles || '' }
			${ getTypoCSS( filterSl,   filterStyle?.typo                )?.styles || '' }
			${ getTypoCSS( btnOneSl,   ctaStyle?.typo                   )?.styles || '' }
			${ getTypoCSS( btnTwoSl,   ctaStyle?.typo                   )?.styles || '' }

			/* CSS variables */
			${ mainSl } {
				--bpsc-fm-accent: ${ accent };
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
			${ containerSl } { max-width: ${ maxW }; }

			/* Section header */
			${ isDark ? '' : `
			${ badgeSl } {
				background-color: ${ sectionHeaderStyle?.badgeBg || '#fef3c7' };
				color: ${ sectionHeaderStyle?.badgeColor || '#92400e' };
			}
			${ titleSl } { color: ${ sectionHeaderStyle?.titleColor || '#111827' }; }
			${ subtitleSl } { color: ${ sectionHeaderStyle?.subtitleColor || '#6b7280' }; }
			` }

			/* Filter pills */
			${ isDark ? '' : `
			${ filterSl } {
				background-color: ${ filterStyle?.inactiveBg || '#f3f4f6' };
				color: ${ filterStyle?.inactiveColor || '#374151' };
				border-radius: ${ getBoxCSS( filterStyle?.borderRadius ) || '20px' };
			}
			${ filterSl }:hover {
				background-color: ${ filterStyle?.hoverBg || '#fef3c7' };
				color: ${ filterStyle?.hoverColor || '#92400e' };
			}
			${ filterActiveSl } {
				background-color: ${ filterStyle?.activeBg || accent };
				color: ${ filterStyle?.activeColor || '#1c1917' };
			}
			` }

			/* Cards */
			${ isDark ? '' : `
			${ cardSl } {
				background-color: ${ cardStyle?.backgroundColor || '#ffffff' };
				border-color: ${ cardStyle?.borderColor || '#e5e7eb' };
				border-width: ${ cardStyle?.borderWidth || '1px' };
				border-radius: ${ getBoxCSS( cardStyle?.borderRadius ) || '12px' };
				box-shadow: ${ cardStyle?.shadow || '0 2px 8px rgba(0,0,0,0.07)' };
			}
			${ cardSl }:hover {
				box-shadow: ${ cardStyle?.hoverShadow || '0 10px 32px rgba(0,0,0,0.12)' };
			}
			${ sectionSl } .bpsc-fm-card-img-wrap {
				height: ${ cardStyle?.imgHeight || '200px' };
			}
			${ nameSl } { color: ${ nameStyle?.color || '#111827' }; }
			/* Dietary badges: text in the dish-name colour (was the accent, which is
			   unreadable for light accents like amber); the accent stays as tint. */
			${ sectionSl } .bpsc-fm-dietary-abbr { color: ${ nameStyle?.color || '#111827' }; }
			${ descSl } { color: ${ descriptionStyle?.color || '#6b7280' }; }
			${ priceSl } { color: ${ priceStyle?.color || '#111827' }; }
			${ sectionSl } .bpsc-fm-old-price { color: ${ cardStyle?.oldPriceColor || '#6b7280' }; }
			` }

			/* Grid layout */
			${ sectionSl } .bpsc-fm-grid {
				grid-template-columns: repeat( ${ colD }, 1fr );
				gap: ${ gapD };
			}

			/* CTA buttons */
			${ isDark ? '' : `
			${ btnOneSl } {
				background-color: ${ ctaStyle?.btnOneBg || accent };
				color: ${ ctaStyle?.btnOneColor || '#1c1917' };
				border-radius: ${ getBoxCSS( ctaStyle?.borderRadius ) };
				padding: ${ getBoxCSS( ctaStyle?.padding?.desktop ) };
			}
			${ btnOneSl }:hover {
				background-color: ${ ctaStyle?.btnOneHoverBg || '#d97706' };
				color: ${ ctaStyle?.btnOneHoverColor || '#1c1917' };
			}
			${ btnTwoSl } {
				background-color: ${ ctaStyle?.btnTwoBg || 'transparent' };
				color: ${ ctaStyle?.btnTwoColor || '#374151' };
				border-color: ${ ctaStyle?.btnTwoBorder || '#d1d5db' };
				border-radius: ${ getBoxCSS( ctaStyle?.borderRadius ) };
				padding: ${ getBoxCSS( ctaStyle?.padding?.desktop ) };
			}
			${ btnTwoSl }:hover {
				background-color: ${ ctaStyle?.btnTwoHoverBg || '#f3f4f6' };
				color: ${ ctaStyle?.btnTwoHoverColor || '#111827' };
			}
			` }

			/* Tablet */
			@media ( min-width: 641px ) and ( max-width: 1024px ) {
				${ sectionSl } { padding: ${ getBoxCSS( wrapper?.padding?.tablet ) }; }
				${ sectionSl } .bpsc-fm-grid {
					grid-template-columns: repeat( ${ colT }, 1fr );
					gap: ${ gapT };
				}
				${ isDark ? '' : `
				${ btnOneSl } { padding: ${ getBoxCSS( ctaStyle?.padding?.tablet ) }; }
				${ btnTwoSl } { padding: ${ getBoxCSS( ctaStyle?.padding?.tablet ) }; }
				` }
			}

			/* Mobile */
			@media ( max-width: 640px ) {
				${ sectionSl } { padding: ${ getBoxCSS( wrapper?.padding?.mobile ) }; }
				${ sectionSl } .bpsc-fm-grid {
					grid-template-columns: 1fr;
					gap: ${ gapM };
				}
				${ isDark ? '' : `
				${ btnOneSl } { padding: ${ getBoxCSS( ctaStyle?.padding?.mobile ) }; }
				${ btnTwoSl } { padding: ${ getBoxCSS( ctaStyle?.padding?.mobile ) }; }
				` }
			}
		` } }
		/>
	);
};

export default Style;
