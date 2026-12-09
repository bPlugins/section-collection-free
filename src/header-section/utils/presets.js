/**
 * Header presets — pure data, NO imports (a build-time script reuses this file
 * to generate block.json defaults, so keep it dependency-free).
 *
 * Each preset is ONE palette (bg, text, dim text, one accent family) and every
 * colour in the header (links, indicators, dropdown, drawer, CTA, search,
 * hamburger, top bar, focus ring) is DERIVED from it by `fromPalette()`, so the
 * five looks stay coherent no matter how they are tweaked later.
 */

const CLEAR = 'rgba(0,0,0,0)';

const box = ( v ) => ( { top: v, right: v, bottom: v, left: v } );
const zeroBox = { top: '0px', right: '0px', bottom: '0px', left: '0px' };
const sides = ( d, t, m ) => ( {
	desktop: { top: '0px', right: d, bottom: '0px', left: d },
	tablet: { top: '0px', right: t, bottom: '0px', left: t },
	mobile: { top: '0px', right: m, bottom: '0px', left: m },
} );

export const palettes = {
	// 1 — Clean Corporate: white, indigo accent. Footer pair: Classic 4-Column.
	'style-1': {
		bg: '#ffffff', text: '#111827', dim: '#4b5563', border: '#e5e7eb',
		accent: '#4f46e5', accentText: '#4338ca', indicator: '#4f46e5', ring: '#4f46e5',
		tint: 'rgba(79,70,229,0.08)', ctaHover: '#4338ca', input: '#f8fafc',
		subBg: '#ffffff', subShadow: '0 24px 48px -18px rgba(15,23,42,0.24)', subRadius: '14px',
		topBg: '#0f172a', topText: '#ffffff', topDim: 'rgba(255,255,255,0.75)', topIcon: '#a5b4fc', topBorder: 'rgba(255,255,255,0.12)',
		scrim: 'rgba(15,23,42,0.55)',
	},
	// 2 — Centered Editorial: white, ink accent. Footer pair: Centered Minimal.
	'style-2': {
		bg: '#ffffff', text: '#111827', dim: '#6b7280', border: '#e5e7eb',
		accent: '#111827', accentText: '#374151', indicator: '#111827', ring: '#111827',
		tint: 'rgba(17,24,39,0.06)', ctaHover: '#374151', input: '#f9fafb',
		subBg: '#ffffff', subShadow: '0 18px 40px -16px rgba(17,24,39,0.22)', subRadius: '8px',
		topBg: '#111827', topText: '#ffffff', topDim: 'rgba(255,255,255,0.75)', topIcon: '#d1d5db', topBorder: 'rgba(255,255,255,0.12)',
		scrim: 'rgba(17,24,39,0.5)',
	},
	// 3 — Dark Glass: navy frosted bar, indigo accent. Footer pair: Dark Mega.
	'style-3': {
		bg: 'rgba(15,23,42,0.88)', text: '#ffffff', dim: 'rgba(255,255,255,0.78)', border: 'rgba(255,255,255,0.12)',
		accent: '#4f46e5', accentText: '#a5b4fc', indicator: '#818cf8', ring: '#a5b4fc',
		tint: 'rgba(255,255,255,0.08)', ctaHover: '#4338ca', input: 'rgba(255,255,255,0.06)',
		subBg: 'rgba(17,24,39,0.94)', subShadow: '0 28px 60px -20px rgba(0,0,0,0.6)', subRadius: '16px',
		topBg: '#0b1220', topText: '#ffffff', topDim: 'rgba(255,255,255,0.75)', topIcon: '#a5b4fc', topBorder: 'rgba(255,255,255,0.12)',
		scrim: 'rgba(2,6,23,0.7)', drawerBg: '#0f172a',
	},
	// 4 — Bold Split + Top Bar: white bar, sky accent. Footer pair: Split Two-Column.
	'style-4': {
		bg: '#ffffff', text: '#0f172a', dim: '#475569', border: '#e2e8f0',
		accent: '#0369a1', accentText: '#075985', indicator: '#0284c7', ring: '#0284c7',
		tint: 'rgba(14,165,233,0.10)', ctaHover: '#075985', input: '#f1f5f9',
		subBg: '#ffffff', subShadow: '0 24px 48px -18px rgba(15,23,42,0.26)', subRadius: '10px',
		topBg: '#0f172a', topText: '#ffffff', topDim: 'rgba(255,255,255,0.78)', topIcon: '#38bdf8', topBorder: 'rgba(255,255,255,0.12)',
		scrim: 'rgba(15,23,42,0.6)',
	},
	// 5 — Floating Pill: detached rounded bar, violet accent. Footer pair: Boxed Card.
	'style-5': {
		bg: '#ffffff', text: '#1e1b4b', dim: '#52525b', border: '#ede9fe',
		accent: '#7c3aed', accentText: '#5b21b6', indicator: '#7c3aed', ring: '#7c3aed',
		tint: '#ede9fe', ctaHover: '#5b21b6', input: '#f5f3ff',
		subBg: '#ffffff', subShadow: '0 28px 56px -16px rgba(30,27,75,0.28)', subRadius: '20px',
		topBg: '#1e1b4b', topText: '#ffffff', topDim: 'rgba(255,255,255,0.78)', topIcon: '#c4b5fd', topBorder: 'rgba(255,255,255,0.14)',
		scrim: 'rgba(30,27,75,0.55)',
	},
};

/** Colour attributes derived from one palette (see derivation rule above). */
export function fromPalette( p, o = {} ) {
	const solid = p.drawerBg || p.bg;
	const linkRadius = o.linkRadius || '8px';
	return {
		background: { type: 'solid', color: p.bg, gradient: `linear-gradient(135deg, ${ p.bg } 0%, ${ p.input } 100%)`, overlayColor: CLEAR, image: { url: '' }, position: 'center center', repeat: 'no-repeat', size: 'cover' },
		borderBottom: { width: o.borderWidth ?? '1px', color: p.border },
		stickyBackground: { type: 'solid', color: o.stickyBg || p.bg, gradient: `linear-gradient(135deg, ${ o.stickyBg || p.bg } 0%, ${ p.input } 100%)`, overlayColor: CLEAR, image: { url: '' }, position: 'center center', repeat: 'no-repeat', size: 'cover' },
		// Optional gradient backgrounds for the panels: an empty type falls back to the plain colour in each style object.
		topBarBackground: { type: '' },
		submenuBackground: { type: '' },
		drawerBackground: { type: '' },
		stickyStyle: { bg: o.stickyBg || p.bg, blur: o.stickyBlur || '0px', borderColor: p.border, shadow: o.stickyShadow || '0 8px 24px -12px rgba(15,23,42,0.18)' },
		transparentStyle: { textColor: '#ffffff', hoverColor: '#ffffff', borderColor: 'rgba(255,255,255,0.2)', ctaBg: p.accent, ctaText: '#ffffff' },
		brandNameStyle: { color: p.text },
		taglineStyle: { color: p.dim },
		menuLinkStyle: {
			color: p.dim, hoverColor: p.text, activeColor: o.activeColor || p.accentText,
			hoverBg: o.hoverChip ? p.tint : CLEAR, activeBg: o.activeChip ? p.tint : CLEAR,
			indicator: o.indicator || 'underline', indicatorColor: p.indicator, indicatorThickness: o.indicatorThickness || '2px',
			borderRadius: linkRadius,
		},
		submenuStyle: {
			bg: p.subBg, borderColor: p.border, width: '270px', borderRadius: p.subRadius, shadow: p.subShadow,
			itemColor: p.text, itemHoverColor: p.accentText, itemHoverBg: p.tint,
			descColor: p.dim, headingColor: p.text, badgeBg: p.accent, badgeText: '#ffffff',
			featuredBg: p.tint, featuredText: p.text,
		},
		ctaStyle: { backgroundColor: p.accent, textColor: '#ffffff', hoverBackgroundColor: p.ctaHover, hoverTextColor: '#ffffff', borderColor: CLEAR, borderRadius: o.ctaRadius || '10px' },
		ctaSecondaryStyle: { backgroundColor: CLEAR, textColor: p.text, hoverBackgroundColor: p.tint, hoverTextColor: p.accentText, borderColor: p.border, borderRadius: o.ctaRadius || '10px' },
		searchStyle: { iconColor: p.dim, hoverIconColor: p.accentText, iconBg: CLEAR, hoverIconBg: p.tint, panelBg: solid, inputBg: p.input, inputColor: p.text, inputBorder: p.border, focusBorder: p.indicator },
		hamburgerStyle: { color: p.text, bg: CLEAR, hoverBg: p.tint, borderRadius: o.ctaRadius || '10px' },
		drawerStyle: { bg: solid, textColor: p.text, dimColor: p.dim, dividerColor: p.border, scrim: p.scrim, closeBg: p.tint, closeColor: p.text },
		topBarStyle: { bg: p.topBg, textColor: p.topText, dimColor: p.topDim, iconColor: p.topIcon, hoverColor: p.topText, borderColor: p.topBorder },
		focusStyle: { ringColor: p.ring },
	};
}

const baseElements = {
	isLogo: true, isLogoMark: true, isBrandName: true, isTagline: false,
	isMenu: true, isCta: true, isCtaSecondary: false, isSearch: true,
	isTopBar: false, isTopBarContact: true, isTopBarSocial: true, isAnnouncement: false,
	isSkipLink: true, isSocialMobile: true,
	isDrawerCta: true, isDrawerSearch: true, isDrawerSocial: true, isDrawerContact: true,
};

const baseBehavior = {
	position: 'sticky', offsetTop: '0px', zIndex: 999,
	shrink: { enabled: true, height: '64px', logoScale: 0.88 },
	transparent: { enabled: false, scrollThreshold: 24, spacer: false },
	mobileBreakpoint: 1024, openOn: 'hover', hoverIntentMs: 130, closeDelayMs: 280, dropdownAnimation: 'fade',
	scrollSpy: false, scrollPaddingTop: true,
};

const baseDrawer = { position: 'right', width: '380px', closeOnLinkClick: true, closeOnBackdrop: true, hamburger: 'lines', submenuMode: 'accordion' };

const zeroMargin = { desktop: { ...zeroBox }, tablet: { ...zeroBox }, mobile: { ...zeroBox } };

/**
 * Full preset (structure + colours) for one theme. Every key a preset sets is a
 * concrete value so switching presets never leaves anything from the previous
 * preset behind (General.js merges one level deep).
 */
export function makePreset( key ) {
	const p = palettes[ key ];
	const common = {
		sectionMargin: zeroMargin,
		sectionPadding: sides( '32px', '24px', '16px' ),
		sectionRadius: 0,
		sectionShadow: [],
		barBlur: '0px',
		contentMaxWidth: { desktop: '1280px', tablet: '100%', mobile: '100%' },
		drawer: { ...baseDrawer },
	};

	switch ( key ) {
		case 'style-2':
			return {
				...common,
				...fromPalette( p, { indicator: 'dot', linkRadius: '8px', hoverChip: true, ctaRadius: '8px', activeColor: p.text } ),
				elements: { ...baseElements, isCtaSecondary: false },
				layout: { height: { desktop: '84px', tablet: '72px', mobile: '64px' }, menuAlign: 'center', itemGap: { desktop: '6px', tablet: '2px', mobile: '0px' } },
				behavior: { ...baseBehavior, shrink: { enabled: true, height: '64px', logoScale: 0.9 } },
			};
		case 'style-3':
			return {
				...common,
				...fromPalette( p, { indicator: 'pill', linkRadius: '999px', hoverChip: true, activeChip: true, ctaRadius: '999px', stickyBg: 'rgba(15,23,42,0.94)', stickyBlur: '14px', stickyShadow: '0 12px 32px -14px rgba(0,0,0,0.5)' } ),
				barBlur: '14px',
				elements: { ...baseElements, isCtaSecondary: true },
				layout: { height: { desktop: '76px', tablet: '70px', mobile: '64px' }, menuAlign: 'center', itemGap: { desktop: '4px', tablet: '2px', mobile: '0px' } },
				behavior: { ...baseBehavior, shrink: { enabled: true, height: '62px', logoScale: 0.9 } },
				drawer: { ...baseDrawer, position: 'fullscreen' },
			};
		case 'style-4':
			return {
				...common,
				...fromPalette( p, { indicator: 'bar', indicatorThickness: '3px', linkRadius: '6px', ctaRadius: '8px' } ),
				elements: { ...baseElements, isTopBar: true, isCtaSecondary: false },
				layout: { height: { desktop: '76px', tablet: '68px', mobile: '60px' }, menuAlign: 'right', itemGap: { desktop: '6px', tablet: '2px', mobile: '0px' } },
				behavior: { ...baseBehavior, shrink: { enabled: true, height: '64px', logoScale: 0.9 } },
			};
		case 'style-5':
			return {
				...common,
				...fromPalette( p, { indicator: 'none', linkRadius: '999px', hoverChip: true, activeChip: true, ctaRadius: '999px', borderWidth: '0px', stickyShadow: '0 20px 50px -12px rgba(30,27,75,0.22)' } ),
				sectionMargin: {
					desktop: { top: '16px', right: '24px', bottom: '0px', left: '24px' },
					tablet: { top: '12px', right: '16px', bottom: '0px', left: '16px' },
					mobile: { top: '10px', right: '10px', bottom: '0px', left: '10px' },
				},
				sectionPadding: sides( '14px', '12px', '8px' ),
				sectionRadius: 999,
				sectionShadow: [ { hOffset: '0px', vOffset: '20px', blur: '50px', spreed: '-12px', color: 'rgba(30,27,75,0.18)', isInset: false } ],
				elements: { ...baseElements, isCtaSecondary: false },
				layout: { height: { desktop: '68px', tablet: '64px', mobile: '58px' }, menuAlign: 'center', itemGap: { desktop: '2px', tablet: '2px', mobile: '0px' } },
				behavior: { ...baseBehavior, shrink: { enabled: false, height: '60px', logoScale: 0.92 } },
				drawer: { ...baseDrawer, width: '360px' },
			};
		case 'style-1':
		default:
			return {
				...common,
				...fromPalette( palettes[ 'style-1' ], { indicator: 'underline', linkRadius: '8px', hoverChip: true, ctaRadius: '10px' } ),
				elements: { ...baseElements, isCtaSecondary: true },
				layout: { height: { desktop: '80px', tablet: '72px', mobile: '64px' }, menuAlign: 'left', itemGap: { desktop: '4px', tablet: '2px', mobile: '0px' } },
				behavior: { ...baseBehavior },
			};
	}
}

export const presetKeys = [ 'style-1', 'style-2', 'style-3', 'style-4', 'style-5' ];

export { box };
