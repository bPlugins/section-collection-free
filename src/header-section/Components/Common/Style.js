import { getBackgroundCSS, getBoxCSS, getMultiShadowCSS, getTypoCSS } from '../../../../../bpl-tools/utils/getCSS';
import { cssLen, solidColor } from '../../utils/functions';
import { cssAttributes } from "../../../utils/cssSafe";

/**
 * Same background defaulting as the Footer: an image background without an
 * explicit size/position/repeat would otherwise render at natural size.
 */
function withBackgroundDefaults( bg ) {
	if ( ! bg || 'image' !== bg.type ) return bg;
	return {
		...bg,
		size: bg.size || 'cover',
		position: bg.position || 'center center',
		repeat: bg.repeat || 'no-repeat',
	};
}

const safeCss = ( v ) => String( v || '' ).replace( /[<>{};]/g, '' );
const CLEAR = 'rgba(0,0,0,0)';

/**
 * Per-instance CSS for one header, scoped to `#id`.
 *
 * Every colour is exposed as a `--bph-*` custom property on the header band and
 * the stylesheet (style.scss) consumes only those, so the sticky and
 * transparent states can swap a handful of variables instead of re-declaring
 * every rule. Background, padding, margin, radius and shadow sit on the
 * full-width band, never on the constrained container.
 */
const Style = ( { attributes: rawAttributes, id } ) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
	const {
		background, borderBottom, barBlur, sectionPadding, sectionMargin, sectionRadius, sectionShadow, contentMaxWidth,
		layout, behavior, drawer, stickyStyle, transparentStyle, logoStyle, brandNameStyle, taglineStyle, menuLinkStyle,
		submenuStyle, ctaStyle, ctaSecondaryStyle, searchStyle, hamburgerStyle, drawerStyle, topBarStyle, focusStyle,
		stickyBackground, topBarBackground, submenuBackground, drawerBackground,
	} = attributes;

	const hs = `#${ id } .bpsc-header-section`;
	const bp = Number( behavior?.mobileBreakpoint ) || 1024;
	const typoSels = [
		[ `${ hs } .bpsc-header-brand-name`, brandNameStyle?.typo ],
		[ `${ hs } .bpsc-header-tagline`, taglineStyle?.typo ],
		[ `${ hs } .bpsc-header-menu > li > .bpsc-header-link, ${ hs } .bpsc-acc-link`, menuLinkStyle?.typo ],
		[ `${ hs } .bpsc-header-sublink`, submenuStyle?.typo ],
		[ `${ hs } .bpsc-header-cta-primary`, ctaStyle?.typo ],
		[ `${ hs } .bpsc-header-cta-secondary`, ctaSecondaryStyle?.typo ],
		[ `${ hs } .bpsc-header-topbar`, topBarStyle?.typo ],
	];

	// Optional gradient backgrounds: an empty type falls back to the plain colour field.
	const bgValue = ( bg, fallback ) => ( 'gradient' === bg?.type ? bg.gradient || fallback : 'solid' === bg?.type ? bg.color || fallback : fallback );
	// Sticky background: new Background object, or the old single colour for pages saved before it existed.
	const stickyBg = stickyBackground?.type ? stickyBackground : { type: 'solid', color: stickyStyle?.bg };
	// Responsive logo size (empty = auto): tablet falls back to desktop, mobile to tablet.
	const dv = ( o, d ) => o?.[ d ] || ( 'mobile' === d ? o?.tablet : '' ) || o?.desktop || '';
	// An explicit width / height removes the old max cap; Auto keeps the saved max values (old pages look the same).
	const logoVars = ( d ) => {
		const w = dv( logoStyle?.width, d ) ? cssLen( dv( logoStyle?.width, d ), '' ) : '';
		const h = dv( logoStyle?.height, d ) ? cssLen( dv( logoStyle?.height, d ), '' ) : '';
		return `--bph-logo-wset: ${ w || 'auto' }; --bph-logo-hset: ${ h || 'auto' }; --bph-logo-wmax: ${ w ? 'none' : cssLen( logoStyle?.maxWidth, '160px' ) }; --bph-logo-hmax: ${ h ? 'none' : cssLen( logoStyle?.maxHeight, '40px' ) };`;
	};

	const blur = ( v ) => ( v && '0px' !== v && '0' !== v ? `blur(${ cssLen( v ) }) saturate(140%)` : 'none' );
	const radius = Number( sectionRadius ) || 0;
	const topBorder = borderBottom?.width && '0px' !== borderBottom.width && '0' !== borderBottom.width;

	return (
		<style
			dangerouslySetInnerHTML={ {
				__html: `
				${ typoSels.map( ( [ , t ] ) => getTypoCSS( '', t )?.googleFontLink || '' ).join( '\n' ) }
				${ typoSels.map( ( [ sel, t ] ) => getTypoCSS( sel, t )?.styles || '' ).join( '\n' ) }

				${ hs } {
					--bph-radius: ${ radius }px;
					--bph-z: ${ Number( behavior?.zIndex ) || 999 };
					--bph-offset: ${ cssLen( behavior?.offsetTop, '0px' ) };
					--bph-h: ${ cssLen( layout?.height?.desktop, '80px' ) };
					--bph-shrink-h: ${ cssLen( behavior?.shrink?.height, '64px' ) };
					--bph-logo-scale: ${ Number( behavior?.shrink?.logoScale ) || 0.9 };
					--bph-container: ${ contentMaxWidth?.desktop || '1280px' };
					--bph-gap: ${ cssLen( layout?.itemGap?.desktop, '4px' ) };
					--bph-mark: ${ cssLen( logoStyle?.markSize, '34px' ) };

					--bph-brand: ${ brandNameStyle?.color };
					--bph-tagline: ${ taglineStyle?.color };
					--bph-border: ${ borderBottom?.color };

					--bph-link: ${ menuLinkStyle?.color };
					--bph-link-hover: ${ menuLinkStyle?.hoverColor };
					--bph-link-active: ${ menuLinkStyle?.activeColor };
					--bph-link-hover-bg: ${ menuLinkStyle?.hoverBg };
					--bph-link-active-bg: ${ menuLinkStyle?.activeBg };
					--bph-ind: ${ menuLinkStyle?.indicatorColor };
					--bph-ind-w: ${ cssLen( menuLinkStyle?.indicatorThickness, '2px' ) };
					--bph-link-radius: ${ cssLen( menuLinkStyle?.borderRadius, '8px' ) };

					--bph-sub-bg: ${ bgValue( submenuBackground, submenuStyle?.bg ) };
					--bph-sub-border: ${ submenuStyle?.borderColor };
					--bph-sub-w: ${ cssLen( submenuStyle?.width, '270px' ) };
					--bph-sub-radius: ${ cssLen( submenuStyle?.borderRadius, '14px' ) };
					--bph-sub-shadow: ${ safeCss( submenuStyle?.shadow ) };
					--bph-sub-item: ${ submenuStyle?.itemColor };
					--bph-sub-item-h: ${ submenuStyle?.itemHoverColor };
					--bph-sub-item-hbg: ${ submenuStyle?.itemHoverBg };
					--bph-sub-desc: ${ submenuStyle?.descColor };
					--bph-sub-heading: ${ submenuStyle?.headingColor };
					--bph-badge-bg: ${ submenuStyle?.badgeBg };
					--bph-badge-text: ${ submenuStyle?.badgeText };
					--bph-feat-bg: ${ submenuStyle?.featuredBg };
					--bph-feat-text: ${ submenuStyle?.featuredText };

					--bph-cta-bg: ${ ctaStyle?.backgroundColor };
					--bph-cta-text: ${ ctaStyle?.textColor };
					--bph-cta-hbg: ${ ctaStyle?.hoverBackgroundColor };
					--bph-cta-htext: ${ ctaStyle?.hoverTextColor };
					--bph-cta-border: ${ ctaStyle?.borderColor || CLEAR };
					--bph-cta-radius: ${ cssLen( ctaStyle?.borderRadius, '10px' ) };
					--bph-cta-pad: ${ getBoxCSS( ctaStyle?.padding?.desktop ) };

					--bph-cta2-bg: ${ ctaSecondaryStyle?.backgroundColor };
					--bph-cta2-text: ${ ctaSecondaryStyle?.textColor };
					--bph-cta2-hbg: ${ ctaSecondaryStyle?.hoverBackgroundColor };
					--bph-cta2-htext: ${ ctaSecondaryStyle?.hoverTextColor };
					--bph-cta2-border: ${ ctaSecondaryStyle?.borderColor };
					--bph-cta2-radius: ${ cssLen( ctaSecondaryStyle?.borderRadius, '10px' ) };
					--bph-cta2-pad: ${ getBoxCSS( ctaSecondaryStyle?.padding?.desktop ) };

					--bph-icon: ${ searchStyle?.iconColor };
					--bph-icon-hover: ${ searchStyle?.hoverIconColor };
					--bph-icon-bg: ${ searchStyle?.iconBg };
					--bph-icon-hbg: ${ searchStyle?.hoverIconBg };
					--bph-icon-size: ${ cssLen( searchStyle?.size, '20px' ) };
					--bph-sp-bg: ${ searchStyle?.panelBg };
					--bph-sp-input-bg: ${ searchStyle?.inputBg };
					--bph-sp-input: ${ searchStyle?.inputColor };
					--bph-sp-border: ${ searchStyle?.inputBorder };
					--bph-sp-focus: ${ searchStyle?.focusBorder };

					--bph-ham: ${ hamburgerStyle?.color };
					--bph-ham-bg: ${ hamburgerStyle?.bg };
					--bph-ham-hbg: ${ hamburgerStyle?.hoverBg };
					--bph-ham-size: ${ cssLen( hamburgerStyle?.size, '44px' ) };
					--bph-ham-radius: ${ cssLen( hamburgerStyle?.borderRadius, '10px' ) };

					--bph-dr-bg: ${ bgValue( drawerBackground, drawerStyle?.bg ) };
					--bph-dr-text: ${ drawerStyle?.textColor };
					--bph-dr-dim: ${ drawerStyle?.dimColor };
					--bph-dr-div: ${ drawerStyle?.dividerColor };
					--bph-dr-scrim: ${ drawerStyle?.scrim };
					--bph-dr-radius: ${ Number( drawerStyle?.radius ) || 0 }px;
					--bph-dr-close-bg: ${ drawerStyle?.closeBg };
					--bph-dr-close: ${ drawerStyle?.closeColor };
					--bph-dr-w: ${ cssLen( drawer?.width, '380px' ) };
					--bph-acc-pad: ${ getBoxCSS( menuLinkStyle?.padding?.mobile ) || '12px 0' };

					--bph-tb-bg: ${ bgValue( topBarBackground, topBarStyle?.bg ) };
					${ logoVars( 'desktop' ) }
					--bph-tb-text: ${ topBarStyle?.textColor };
					--bph-tb-dim: ${ topBarStyle?.dimColor };
					--bph-tb-icon: ${ topBarStyle?.iconColor };
					--bph-tb-hover: ${ topBarStyle?.hoverColor };
					--bph-tb-border: ${ topBarStyle?.borderColor };
					--bph-tb-social: ${ cssLen( topBarStyle?.socialSize, '15px' ) };

					--bph-ring: ${ focusStyle?.ringColor };
					--bph-ring-w: ${ cssLen( focusStyle?.ringWidth, '2px' ) };
					--bph-ring-o: ${ cssLen( focusStyle?.ringOffset, '2px' ) };

					--bph-link-pad: ${ getBoxCSS( menuLinkStyle?.padding?.desktop ) };

					${ getBackgroundCSS( withBackgroundDefaults( background ) ) }
					padding-top: ${ sectionPadding?.desktop?.top || 0 };
					padding-bottom: ${ sectionPadding?.desktop?.bottom || 0 };
					--bph-pad-l: ${ sectionPadding?.desktop?.left || 0 };
					--bph-pad-r: ${ sectionPadding?.desktop?.right || 0 };
					margin: ${ getBoxCSS( sectionMargin?.desktop ) };
					border-radius: ${ radius }px;
					box-shadow: ${ getMultiShadowCSS( sectionShadow ) || 'none' };
					${ topBorder ? `border-bottom: ${ borderBottom.width } solid var(--bph-border);` : '' }
				}

				${ hs }::before {
					backdrop-filter: ${ blur( barBlur ) };
					-webkit-backdrop-filter: ${ blur( barBlur ) };
				}
				${ hs }.is-stuck::before {
					backdrop-filter: ${ blur( stickyStyle?.blur || barBlur ) };
					-webkit-backdrop-filter: ${ blur( stickyStyle?.blur || barBlur ) };
				}
				${ hs }.is-transparent:not(.is-stuck):not(.has-open)::before {
					backdrop-filter: none;
					-webkit-backdrop-filter: none;
				}
				@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
					${ hs } { background: ${ solidColor( background?.color ) }; }
					${ 'gradient' === stickyBg.type ? '' : `${ hs }.is-stuck { background: ${ solidColor( stickyBg.color ) }; }` }
				}

				${ hs } .bpsc-header-container { max-width: var(--bph-container); }
				${ hs } .bpsc-header-inner { height: var(--bph-h); }
				${ hs }.is-shrunk .bpsc-header-inner { height: min(var(--bph-h), var(--bph-shrink-h)); }
				${ hs } .bpsc-header-menu { gap: var(--bph-gap); }
				${ hs } .bpsc-header-menu > li > .bpsc-header-link { padding: var(--bph-link-pad); }
				${ hs } .bpsc-header-logo .bpsc-header-logo-img { width: var(--bph-logo-wset, auto); height: var(--bph-logo-hset, auto); max-width: var(--bph-logo-wmax, 160px); max-height: var(--bph-logo-hmax, 40px); object-fit: contain; }
				${ hs } .bpsc-header-cta-primary { padding: var(--bph-cta-pad); }
				${ hs } .bpsc-header-cta-secondary { padding: var(--bph-cta2-pad); }

				${ hs }.is-stuck {
					${ getBackgroundCSS( withBackgroundDefaults( stickyBg ) ) }
					--bph-border: ${ stickyStyle?.borderColor };
					box-shadow: ${ safeCss( stickyStyle?.shadow ) || 'none' };
				}

				${ hs }.is-transparent:not(.is-stuck):not(.has-open) {
					--bph-brand: ${ transparentStyle?.textColor };
					--bph-tagline: ${ transparentStyle?.textColor };
					--bph-link: ${ transparentStyle?.textColor };
					--bph-link-hover: ${ transparentStyle?.hoverColor };
					--bph-link-active: ${ transparentStyle?.hoverColor };
					--bph-link-hover-bg: rgba(255,255,255,0.14);
					--bph-link-active-bg: rgba(255,255,255,0.18);
					--bph-ind: ${ transparentStyle?.hoverColor };
					--bph-border: ${ transparentStyle?.borderColor };
					--bph-icon: ${ transparentStyle?.textColor };
					--bph-icon-hover: ${ transparentStyle?.hoverColor };
					--bph-icon-hbg: rgba(255,255,255,0.14);
					--bph-ham: ${ transparentStyle?.textColor };
					--bph-ham-hbg: rgba(255,255,255,0.14);
					--bph-cta-bg: ${ transparentStyle?.ctaBg };
					--bph-cta-text: ${ transparentStyle?.ctaText };
					--bph-cta2-text: ${ transparentStyle?.textColor };
					--bph-cta2-htext: ${ transparentStyle?.hoverColor };
					--bph-cta2-border: ${ transparentStyle?.borderColor };
					--bph-cta2-hbg: rgba(255,255,255,0.14);
					background: transparent;
					box-shadow: none;
				}

				@media (max-width: 1024px) {
					${ hs } {
						--bph-h: ${ cssLen( layout?.height?.tablet, '72px' ) };
						--bph-gap: ${ cssLen( layout?.itemGap?.tablet, '2px' ) };
						--bph-container: ${ contentMaxWidth?.tablet || contentMaxWidth?.desktop || '100%' };
						--bph-cta-pad: ${ getBoxCSS( ctaStyle?.padding?.tablet ) };
						--bph-cta2-pad: ${ getBoxCSS( ctaSecondaryStyle?.padding?.tablet ) };
						--bph-link-pad: ${ getBoxCSS( menuLinkStyle?.padding?.tablet ) };
						padding-top: ${ sectionPadding?.tablet?.top || 0 };
						padding-bottom: ${ sectionPadding?.tablet?.bottom || 0 };
						--bph-pad-l: ${ sectionPadding?.tablet?.left || 0 };
						--bph-pad-r: ${ sectionPadding?.tablet?.right || 0 };
						margin: ${ getBoxCSS( sectionMargin?.tablet ) };
						${ logoVars( 'tablet' ) }
					}
				}

				@media (max-width: 640px) {
					${ hs } {
						--bph-h: ${ cssLen( layout?.height?.mobile, '64px' ) };
						--bph-gap: ${ cssLen( layout?.itemGap?.mobile, '0px' ) };
						--bph-container: ${ contentMaxWidth?.mobile || '100%' };
						--bph-cta-pad: ${ getBoxCSS( ctaStyle?.padding?.mobile ) };
						--bph-cta2-pad: ${ getBoxCSS( ctaSecondaryStyle?.padding?.mobile ) };
						padding-top: ${ sectionPadding?.mobile?.top || 0 };
						padding-bottom: ${ sectionPadding?.mobile?.bottom || 0 };
						--bph-pad-l: ${ sectionPadding?.mobile?.left || 0 };
						--bph-pad-r: ${ sectionPadding?.mobile?.right || 0 };
						margin: ${ getBoxCSS( sectionMargin?.mobile ) };
						${ logoVars( 'mobile' ) }
						${ radius > 28 ? 'border-radius: 28px;' : '' }
					}
				}

				@media (max-width: ${ bp }px) {
					${ hs } .bpsc-header-nav,
					${ hs } .bpsc-header-row2,
					${ hs } .bpsc-header-actions .bpsc-header-cta-secondary { display: none; }
					${ hs } .bpsc-header-hamburger { display: inline-flex; }
					${ hs } .bpsc-header-drawer-root { display: block; }
					${ hs } .bpsc-header-topbar:not(.has-announce):not(.has-social-m) { display: none; }
					${ hs } .bpsc-header-topbar .bpsc-header-contact,
					${ hs } .bpsc-header-topbar.has-announce .bpsc-header-social { display: none; }
					${ hs } .bpsc-header-topbar .bpsc-header-topbar-inner { justify-content: center !important; }
					${ hs }.bpsc-header-style-2 .bpsc-header-row1 { display: flex; }
					${ hs }.bpsc-header-style-2 .bpsc-header-row1 { gap: 4px; }
					${ hs }.bpsc-header-style-2 .bpsc-header-brand { order: 1; flex-direction: row; gap: 10px; margin-right: auto; transform-origin: left center; }
					${ hs }.bpsc-header-style-2 .bpsc-header-brand-text { align-items: flex-start; }
					${ hs }.bpsc-header-style-2 .bpsc-header-slot-left { order: 2; margin-left: 0; }
					${ hs }.bpsc-header-style-2 .bpsc-header-actions { order: 3; margin-left: 0; }
					${ hs }.bpsc-header-style-2 .bpsc-header-actions { margin-left: 0; }
				}
			` } }
		/>
	);
};

export default Style;
