import { __ } from '@wordpress/i18n';

export const generalStyleTabs = [
	{ name: 'general', title: __( 'General', 'section-collection' ) },
	{ name: 'style', title: __( 'Style', 'section-collection' ) },
];

export const themeStyleOptions = [
	{ label: __( 'Style 1 - Classic 4-Column', 'section-collection' ), value: 'style-1' },
	{ label: __( 'Style 2 - Centered Minimal', 'section-collection' ), value: 'style-2' },
	{ label: __( 'Style 3 - Dark Mega Footer', 'section-collection' ), value: 'style-3' },
	{ label: __( 'Style 4 - Split Two-Column', 'section-collection' ), value: 'style-4' },
	{ label: __( 'Style 5 - Boxed Card', 'section-collection' ), value: 'style-5' },
];

export const sectionTagOptions = [
	{ label: 'footer', value: 'footer' },
	{ label: 'section', value: 'section' },
	{ label: 'div', value: 'div' },
];

// Originally from the removed Contact Info prototype.
export const socialPlatformOptions = [
	{ label: __( 'Twitter / X', 'section-collection' ), value: 'twitter' },
	{ label: __( 'LinkedIn', 'section-collection' ), value: 'linkedin' },
	{ label: __( 'Instagram', 'section-collection' ), value: 'instagram' },
	{ label: __( 'Facebook', 'section-collection' ), value: 'facebook' },
	{ label: __( 'YouTube', 'section-collection' ), value: 'youtube' },
	{ label: __( 'GitHub', 'section-collection' ), value: 'github' },
	{ label: __( 'Pinterest', 'section-collection' ), value: 'pinterest' },
	{ label: __( 'TikTok', 'section-collection' ), value: 'tiktok' },
];

export const backToTopIconOptions = [
	{ label: __( 'Arrow', 'section-collection' ), value: 'arrow' },
	{ label: __( 'Chevron', 'section-collection' ), value: 'chevron' },
	{ label: __( 'Caret', 'section-collection' ), value: 'caret' },
];

export const backToTopPositionOptions = [
	{ label: __( 'Right', 'section-collection' ), value: 'right' },
	{ label: __( 'Left', 'section-collection' ), value: 'left' },
];

/**
 * Full attribute overrides applied when a "Choose Style" preset is picked
 * (see General.js `applyStyle()`). Every preset sets a concrete value for
 * every colour it can affect — style-2 (light, centered) needs dark text
 * where style-3 (dark mega-footer) needs white — per the no-blank-colour rule.
 */
export const styleItems = {
	'style-1': {
		elements: {
			isLogo: true, isBrandName: true, isTagline: true, isHeading: false, isSubheading: false,
			isCta: false, isColumns: true, isSocial: true, isLegalLinks: true, isBottomBar: true,
			isBackToTop: true, isAutoYear: true,
		},
		background: { type: 'solid', color: '#f8fafc', gradient: 'linear-gradient(135deg, #f0f4ff 0%, #faf5ff 100%)', overlayColor: 'rgba(0,0,0,0)', image: { url: '' }, position: 'center center', repeat: 'no-repeat', size: 'cover' },
		sectionRadius: 0,
		sectionShadow: [],
		// Explicit reset (matches block.json's default) so switching away from
		// style-5 (Boxed Card) — the only preset that sets an inset margin —
		// doesn't leave that margin stuck via the one-level-deep merge.
		sectionMargin: {
			desktop: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
			tablet: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
			mobile: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
		},
		brandNameStyle: { color: '#111827' },
		taglineStyle: { color: '#6b7280' },
		headingStyle: { color: '#111827' },
		subheadingStyle: { color: '#6b7280' },
		ctaStyle: { backgroundColor: '#6366f1', textColor: '#ffffff', hoverBackgroundColor: '#4f46e5', hoverTextColor: '#ffffff' },
		columnHeadingStyle: { color: '#111827' },
		linkStyle: { color: '#4b5563', hoverColor: '#111827' },
		socialIconStyle: { color: '#4b5563', bg: '#e5e7eb', hoverColor: '#ffffff', hoverBg: '#6366f1' },
		legalLinkStyle: { color: '#6b7280', hoverColor: '#111827' },
		bottomBarStyle: { bg: 'rgba(0,0,0,0)', textColor: '#6b7280', borderColor: '#e5e7eb' },
		// `size` reset (matches block.json's default) alongside the other four
		// presets — style-5 is the only one that overrides it (to '40px').
		backToTopStyle: { bg: '#111827', hoverBg: '#6366f1', iconColor: '#ffffff', hoverIconColor: '#ffffff', size: '44px' },
	},
	'style-2': {
		elements: {
			isLogo: true, isBrandName: true, isTagline: true, isHeading: false, isSubheading: false,
			isCta: false, isColumns: true, isSocial: true, isLegalLinks: true, isBottomBar: true,
			isBackToTop: true, isAutoYear: true,
		},
		background: { type: 'solid', color: '#ffffff', gradient: 'linear-gradient(135deg, #f0f4ff 0%, #faf5ff 100%)', overlayColor: 'rgba(0,0,0,0)', image: { url: '' }, position: 'center center', repeat: 'no-repeat', size: 'cover' },
		sectionRadius: 0,
		sectionShadow: [],
		sectionMargin: {
			desktop: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
			tablet: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
			mobile: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
		},
		brandNameStyle: { color: '#111827' },
		taglineStyle: { color: '#6b7280' },
		headingStyle: { color: '#111827' },
		subheadingStyle: { color: '#6b7280' },
		ctaStyle: { backgroundColor: '#111827', textColor: '#ffffff', hoverBackgroundColor: '#374151', hoverTextColor: '#ffffff' },
		columnHeadingStyle: { color: '#111827' },
		linkStyle: { color: '#374151', hoverColor: '#111827' },
		socialIconStyle: { color: '#374151', bg: '#f3f4f6', hoverColor: '#ffffff', hoverBg: '#111827' },
		legalLinkStyle: { color: '#9ca3af', hoverColor: '#111827' },
		bottomBarStyle: { bg: 'rgba(0,0,0,0)', textColor: '#9ca3af', borderColor: '#e5e7eb' },
		backToTopStyle: { bg: '#f3f4f6', hoverBg: '#111827', iconColor: '#111827', hoverIconColor: '#ffffff', size: '44px' },
	},
	'style-3': {
		elements: {
			isLogo: true, isBrandName: true, isTagline: true, isHeading: true, isSubheading: true,
			isCta: true, isColumns: true, isSocial: true, isLegalLinks: true, isBottomBar: true,
			isBackToTop: true, isAutoYear: true,
		},
		background: { type: 'solid', color: '#0f172a', gradient: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)', overlayColor: 'rgba(0,0,0,0)', image: { url: '' }, position: 'center center', repeat: 'no-repeat', size: 'cover' },
		sectionRadius: 0,
		sectionShadow: [],
		sectionMargin: {
			desktop: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
			tablet: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
			mobile: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
		},
		brandNameStyle: { color: '#ffffff' },
		taglineStyle: { color: 'rgba(255,255,255,0.65)' },
		headingStyle: { color: '#ffffff' },
		subheadingStyle: { color: 'rgba(255,255,255,0.75)' },
		ctaStyle: { backgroundColor: '#6366f1', textColor: '#ffffff', hoverBackgroundColor: '#4f46e5', hoverTextColor: '#ffffff' },
		columnHeadingStyle: { color: '#ffffff' },
		linkStyle: { color: 'rgba(255,255,255,0.7)', hoverColor: '#ffffff' },
		socialIconStyle: { color: '#ffffff', bg: 'rgba(255,255,255,0.1)', hoverColor: '#ffffff', hoverBg: '#6366f1' },
		legalLinkStyle: { color: 'rgba(255,255,255,0.55)', hoverColor: '#ffffff' },
		bottomBarStyle: { bg: 'rgba(0,0,0,0)', textColor: 'rgba(255,255,255,0.55)', borderColor: 'rgba(255,255,255,0.12)' },
		backToTopStyle: { bg: '#6366f1', hoverBg: '#818cf8', iconColor: '#ffffff', hoverIconColor: '#ffffff', size: '44px' },
	},
	'style-4': {
		elements: {
			isLogo: true, isBrandName: true, isTagline: true, isHeading: true, isSubheading: false,
			isCta: true, isColumns: true, isSocial: true, isLegalLinks: true, isBottomBar: true,
			isBackToTop: true, isAutoYear: true,
		},
		background: { type: 'solid', color: '#ffffff', gradient: 'linear-gradient(135deg, #f0f9ff 0%, #ffffff 100%)', overlayColor: 'rgba(0,0,0,0)', image: { url: '' }, position: 'center center', repeat: 'no-repeat', size: 'cover' },
		sectionRadius: 0,
		sectionShadow: [],
		sectionMargin: {
			desktop: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
			tablet: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
			mobile: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
		},
		brandNameStyle: { color: '#0f172a' },
		taglineStyle: { color: '#64748b' },
		headingStyle: { color: '#0f172a' },
		subheadingStyle: { color: '#64748b' },
		ctaStyle: { backgroundColor: '#0ea5e9', textColor: '#ffffff', hoverBackgroundColor: '#0284c7', hoverTextColor: '#ffffff' },
		columnHeadingStyle: { color: '#0f172a' },
		linkStyle: { color: '#475569', hoverColor: '#0ea5e9' },
		socialIconStyle: { color: '#0ea5e9', bg: '#e0f2fe', hoverColor: '#ffffff', hoverBg: '#0ea5e9' },
		legalLinkStyle: { color: '#64748b', hoverColor: '#0f172a' },
		bottomBarStyle: { bg: 'rgba(0,0,0,0)', textColor: '#64748b', borderColor: '#e2e8f0' },
		backToTopStyle: { bg: '#0ea5e9', hoverBg: '#0284c7', iconColor: '#ffffff', hoverIconColor: '#ffffff', size: '44px' },
	},
	'style-5': {
		elements: {
			isLogo: true, isBrandName: true, isTagline: true, isHeading: false, isSubheading: false,
			isCta: false, isColumns: true, isSocial: true, isLegalLinks: true, isBottomBar: true,
			isBackToTop: true, isAutoYear: true,
		},
		background: { type: 'solid', color: '#ffffff', gradient: 'linear-gradient(135deg, #f5f3ff 0%, #ffffff 100%)', overlayColor: 'rgba(0,0,0,0)', image: { url: '' }, position: 'center center', repeat: 'no-repeat', size: 'cover' },
		sectionRadius: 24,
		sectionShadow: [ { hOffset: '0px', vOffset: '20px', blur: '50px', spreed: '-12px', color: 'rgba(15,23,42,0.18)', isInset: false } ],
		sectionMargin: {
			desktop: { top: '32px', right: '32px', bottom: '32px', left: '32px' },
			tablet: { top: '24px', right: '20px', bottom: '24px', left: '20px' },
			mobile: { top: '16px', right: '12px', bottom: '16px', left: '12px' },
		},
		brandNameStyle: { color: '#1e1b4b' },
		taglineStyle: { color: '#6b7280' },
		headingStyle: { color: '#1e1b4b' },
		subheadingStyle: { color: '#6b7280' },
		ctaStyle: { backgroundColor: '#7c3aed', textColor: '#ffffff', hoverBackgroundColor: '#5b21b6', hoverTextColor: '#ffffff' },
		columnHeadingStyle: { color: '#1e1b4b' },
		linkStyle: { color: '#52525b', hoverColor: '#7c3aed' },
		socialIconStyle: { color: '#7c3aed', bg: '#ede9fe', hoverColor: '#ffffff', hoverBg: '#7c3aed' },
		legalLinkStyle: { color: '#6b7280', hoverColor: '#1e1b4b' },
		bottomBarStyle: { bg: 'rgba(0,0,0,0)', textColor: '#6b7280', borderColor: '#ede9fe' },
		backToTopStyle: { bg: '#7c3aed', hoverBg: '#5b21b6', iconColor: '#ffffff', hoverIconColor: '#ffffff', size: '40px' },
	},
};
