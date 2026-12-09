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
		sectionHeaderStyle,
		tabStyle,
		panelTitleStyle,
		panelSubtitleStyle,
		panelBodyStyle,
		bulletStyle,
		panelImageStyle,
		panelLinkStyle,
		ctaStyle,
		panelTransition,
		content,
	} = attributes;

	const theme  = themeStyle?.theme || 'style-1';
	const isDark = theme === 'style-2';
	const accent = accentColor?.color || '#6366f1';

	const mainSl      = `#${ id }`;
	const sectionSl   = `${ mainSl } .bpsc-tfs-section`;
	const containerSl = `${ sectionSl } .bpsc-tfs-container`;
	const badgeSl     = `${ sectionSl } .bpsc-tfs-badge`;
	const titleSl     = `${ sectionSl } .bpsc-tfs-title`;
	const subtitleSl  = `${ sectionSl } .bpsc-tfs-subtitle`;
	const panelTitleSl   = `${ sectionSl } .bpsc-tfs-panel-title`;
	const panelSubtitleSl = `${ sectionSl } .bpsc-tfs-panel-subtitle`;
	const panelBodySl    = `${ sectionSl } .bpsc-tfs-panel-body`;
	const bulletIconSl   = `${ sectionSl } .bpsc-tfs-bullet-icon`;
	const bulletTextSl   = `${ sectionSl } .bpsc-tfs-bullet-text`;
	const panelImgSl     = `${ sectionSl } .bpsc-tfs-panel-img`;
	const panelLinkSl    = `${ sectionSl } .bpsc-tfs-panel-link`;
	const btnOneSl       = `${ sectionSl } .bpsc-tfs-btn--primary`;
	const btnTwoSl       = `${ sectionSl } .bpsc-tfs-btn--secondary`;

	const maxW   = layout?.maxWidth || '1200px';
	const tabGap = layout?.tabGap   || '8px';
	const gapD   = layout?.contentGap?.desktop || '56px';
	const gapT   = layout?.contentGap?.tablet  || '40px';
	const gapM   = layout?.contentGap?.mobile  || '32px';

	// Transition class for panels
	const transitionRule = panelTransition === 'crossfade'
		? `transition: opacity 0.3s ease; opacity: 0;`
		: panelTransition === 'slide'
			? `transition: opacity 0.25s ease, transform 0.25s ease; opacity: 0; transform: translateX(12px);`
			: '';

	const transitionActiveRule = ( panelTransition === 'crossfade' || panelTransition === 'slide' )
		? `opacity: 1; transform: translateX(0);`
		: '';

	return (
		<style
			dangerouslySetInnerHTML={ {
				__html: `
			${ getTypoCSS( '', sectionHeaderStyle?.titleTypo )?.googleFontLink || '' }
			${ getTypoCSS( '', sectionHeaderStyle?.subtitleTypo )?.googleFontLink || '' }
			${ getTypoCSS( '', tabStyle?.typo )?.googleFontLink || '' }
			${ getTypoCSS( '', panelTitleStyle?.typo )?.googleFontLink || '' }
			${ getTypoCSS( '', panelSubtitleStyle?.typo )?.googleFontLink || '' }
			${ getTypoCSS( '', panelBodyStyle?.typo )?.googleFontLink || '' }
			${ getTypoCSS( '', bulletStyle?.typo )?.googleFontLink || '' }
			${ getTypoCSS( '', panelLinkStyle?.typo )?.googleFontLink || '' }
			${ getTypoCSS( '', ctaStyle?.typo )?.googleFontLink || '' }

			${ getTypoCSS( titleSl,       sectionHeaderStyle?.titleTypo    )?.styles || '' }
			${ getTypoCSS( subtitleSl,    sectionHeaderStyle?.subtitleTypo )?.styles || '' }
			${ getTypoCSS( panelTitleSl,  panelTitleStyle?.typo            )?.styles || '' }
			${ getTypoCSS( panelSubtitleSl, panelSubtitleStyle?.typo       )?.styles || '' }
			${ getTypoCSS( panelBodySl,   panelBodyStyle?.typo             )?.styles || '' }
			${ getTypoCSS( bulletTextSl,  bulletStyle?.typo                )?.styles || '' }
			${ getTypoCSS( panelLinkSl,   panelLinkStyle?.typo             )?.styles || '' }
			${ getTypoCSS( btnOneSl,      ctaStyle?.typo                   )?.styles || '' }
			${ getTypoCSS( btnTwoSl,      ctaStyle?.typo                   )?.styles || '' }

			/* CSS variable for accent */
			${ mainSl } { --bpsc-tfs-accent: ${ accent }; }
			/* Text that sits on the accent: dark or white, whichever reads */
			${ mainSl } { --bpsc-tfs-on-accent: ${ readableTextOn( accent ) }; }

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
			${ containerSl } {
				max-width: ${ maxW };
			}

			/* Header */
			${ isDark ? '' : `
			${ badgeSl } {
				background-color: ${ sectionHeaderStyle?.badgeBg || '#ede9fe' };
				color: ${ sectionHeaderStyle?.badgeColor || '#7c3aed' };
			}
			${ titleSl } { color: ${ sectionHeaderStyle?.titleColor || '#0f172a' }; }
			${ subtitleSl } { color: ${ sectionHeaderStyle?.subtitleColor || '#64748b' }; }
			` }

			/* Panel typography */
			${ isDark ? '' : `
			${ panelTitleSl } { color: ${ panelTitleStyle?.color || '#0f172a' }; }
			${ panelSubtitleSl } { color: ${ panelSubtitleStyle?.color || '#6366f1' }; }
			${ panelBodySl } { color: ${ panelBodyStyle?.color || '#475569' }; }
			/* Horizontal, underline and card tab rows line up with a left header (they were always centred) */
			${ content?.headerAlign === 'left' ? `${ sectionSl } .bpsc-tfs-tablist--horizontal, ${ sectionSl } .bpsc-tfs-tablist--underline, ${ sectionSl } .bpsc-tfs-tablist--cards { justify-content: flex-start; }` : '' }
			/* Style 5 image caption follows the panel text colour (was fixed light grey) */
			${ sectionSl } .bpsc-tfs-s5-visual-label { color: ${ panelBodyStyle?.color || '#475569' }; }
			${ bulletIconSl } { color: ${ bulletStyle?.color || '#6366f1' }; }
			${ bulletTextSl } { color: ${ bulletStyle?.textColor || '#334155' }; }
			${ panelLinkSl } { color: ${ panelLinkStyle?.color || '#6366f1' }; }
			${ panelLinkSl }:hover { color: ${ panelLinkStyle?.hoverColor || '#4338ca' }; }
			` }

			/* Panel image */
			${ isDark ? '' : `
			${ panelImgSl } {
				border-radius: ${ getBoxCSS( panelImageStyle?.borderRadius ) || '12px' };
				box-shadow: ${ panelImageStyle?.shadow || '0 20px 60px rgba(0,0,0,0.12)' };
			}
			` }

			/* CTA buttons */
			${ isDark ? '' : `
			${ btnOneSl } {
				background-color: ${ ctaStyle?.btnOneBg || '#6366f1' };
				color: ${ ctaStyle?.btnOneColor || '#ffffff' };
				border-radius: ${ getBoxCSS( ctaStyle?.borderRadius ) };
				padding: ${ getBoxCSS( ctaStyle?.padding?.desktop ) };
			}
			${ btnOneSl }:hover {
				background-color: ${ ctaStyle?.btnOneHoverBg || '#4f46e5' };
				color: ${ ctaStyle?.btnOneHoverColor || '#ffffff' };
			}
			${ btnTwoSl } {
				background-color: ${ ctaStyle?.btnTwoBg || 'transparent' };
				color: ${ ctaStyle?.btnTwoColor || '#475569' };
				border-color: ${ ctaStyle?.btnTwoBorder || '#cbd5e1' };
				border-radius: ${ getBoxCSS( ctaStyle?.borderRadius ) };
				padding: ${ getBoxCSS( ctaStyle?.padding?.desktop ) };
			}
			${ btnTwoSl }:hover {
				background-color: ${ ctaStyle?.btnTwoHoverBg || '#f1f5f9' };
				color: ${ ctaStyle?.btnTwoHoverColor || '#0f172a' };
			}
			` }

			/* Tab gap */
			${ sectionSl } .bpsc-tfs-tablist { gap: ${ tabGap }; }

			/* Content gap */
			${ sectionSl } .bpsc-tfs-panel-inner { gap: ${ gapD }; }

			/* Panel transitions */
			${ transitionRule ? `${ sectionSl } .bpsc-tfs-tabpanel { ${ transitionRule } }` : '' }
			${ transitionActiveRule ? `${ sectionSl } .bpsc-tfs-tabpanel.is-active { ${ transitionActiveRule } }` : '' }

			/* Tablet */
			@media ( min-width: 641px ) and ( max-width: 1024px ) {
				${ sectionSl } { padding: ${ getBoxCSS( wrapper?.padding?.tablet ) }; }
				${ sectionSl } .bpsc-tfs-panel-inner { gap: ${ gapT }; }
				${ isDark ? '' : `
				${ btnOneSl } { padding: ${ getBoxCSS( ctaStyle?.padding?.tablet ) }; }
				${ btnTwoSl } { padding: ${ getBoxCSS( ctaStyle?.padding?.tablet ) }; }
				` }
			}

			/* Mobile */
			@media ( max-width: 640px ) {
				${ sectionSl } { padding: ${ getBoxCSS( wrapper?.padding?.mobile ) }; }
				${ sectionSl } .bpsc-tfs-panel-inner { gap: ${ gapM }; }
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
