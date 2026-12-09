import { __ } from '@wordpress/i18n';

export const generalStyleTabs = [
	{ name: 'general', title: __( 'General', 'section-collection' ) },
	{ name: 'style', title: __( 'Style', 'section-collection' ) },
];

export const themeStyleOptions = [
	{ label: __( 'Style 1 - Centered Classic', 'section-collection' ), value: 'style-1' },
	{ label: __( 'Style 2 - Split with Benefits', 'section-collection' ), value: 'style-2' },
	{ label: __( 'Style 3 - Dark Card', 'section-collection' ), value: 'style-3' },
	{ label: __( 'Style 4 - Image Side', 'section-collection' ), value: 'style-4' },
	{ label: __( 'Style 5 - Slim Strip', 'section-collection' ), value: 'style-5' },
];

export const sectionTagOptions = [
	{ label: 'section', value: 'section' },
	{ label: 'div', value: 'div' },
	{ label: 'aside', value: 'aside' },
];

export const modeOptions = [
	{ label: __( 'Save to Newsletters', 'section-collection' ), value: 'store' },
	{ label: __( 'External provider (Mailchimp, ConvertKit...)', 'section-collection' ), value: 'external' },
];

export const formLayoutOptions = [
	{ label: __( 'Inline', 'section-collection' ), value: 'inline' },
	{ label: __( 'Stacked', 'section-collection' ), value: 'stacked' },
];

export const buttonIconOptions = [
	{ label: __( 'None', 'section-collection' ), value: 'none' },
	{ label: __( 'Arrow', 'section-collection' ), value: 'arrow' },
	{ label: __( 'Paper plane', 'section-collection' ), value: 'send' },
	{ label: __( 'Envelope', 'section-collection' ), value: 'mail' },
	{ label: __( 'Check', 'section-collection' ), value: 'check' },
];

export const alignmentOptions = [
	{ label: __( 'Left', 'section-collection' ), value: 'left' },
	{ label: __( 'Center', 'section-collection' ), value: 'center' },
	{ label: __( 'Right', 'section-collection' ), value: 'right' },
];

export const previewStateOptions = [
	{ label: __( 'Idle', 'section-collection' ), value: 'idle' },
	{ label: __( 'Loading', 'section-collection' ), value: 'loading' },
	{ label: __( 'Success', 'section-collection' ), value: 'success' },
	{ label: __( 'Error', 'section-collection' ), value: 'error' },
];

const box = ( t, r, b, l ) => ( { top: t, right: r, bottom: b, left: l } );
const ZERO_BOX = box( '0px', '0px', '0px', '0px' );
const NO_MARGIN = { desktop: ZERO_BOX, tablet: ZERO_BOX, mobile: ZERO_BOX };
const padding = ( d, t, m ) => ( {
	desktop: box( d[ 0 ], d[ 1 ], d[ 0 ], d[ 1 ] ),
	tablet: box( t[ 0 ], t[ 1 ], t[ 0 ], t[ 1 ] ),
	mobile: box( m[ 0 ], m[ 1 ], m[ 0 ], m[ 1 ] ),
} );

/**
 * Build one preset's attribute overrides from a compact palette. Every preset
 * sets a concrete value for every colour / layout toggle it can affect, so
 * switching styles never leaves a stale value behind (General.js merges ONE
 * level deep, so nested typography the author configured is preserved).
 */
const preset = ( p ) => ( {
	elements: {
		isIcon: false, isEyebrow: true, isHeading: true, isSubheading: true, isNameField: false,
		isConsent: false, isFinePrint: true, isBenefits: false, isImage: false, isSocialProof: false,
		...p.elements,
	},
	form: { layout: p.layout, buttonIcon: p.buttonIcon },
	alignment: p.alignment,
	contentMaxWidth: { desktop: p.maxWidth, tablet: '100%', mobile: '100%' },
	sectionPadding: p.padding,
	sectionMargin: NO_MARGIN,
	sectionRadius: 0,
	sectionShadow: [],
	background: {
		type: 'solid', color: p.bg, gradient: p.bgGradient || 'linear-gradient(135deg, #eef2ff 0%, #faf5ff 100%)',
		overlayColor: 'rgba(0,0,0,0)', image: { url: '' }, position: 'center center', repeat: 'no-repeat', size: 'cover',
	},
	cardStyle: { bg: p.card, borderColor: p.cardBorder, radius: p.cardRadius },
	iconStyle: { color: p.accent, bg: p.iconBg },
	eyebrowStyle: { color: p.eyebrow },
	headingStyle: { color: p.heading },
	subheadingStyle: { color: p.text },
	finePrintStyle: { color: p.fine, linkColor: p.link },
	benefitStyle: { color: p.text, iconColor: p.check },
	proofStyle: { color: p.text, ringColor: p.proofRing },
	inputStyle: {
		bg: p.inputBg, color: p.inputText, placeholderColor: p.placeholder, borderColor: p.inputBorder,
		focusColor: p.accent, radius: p.inputRadius, height: p.inputHeight || '52px',
	},
	buttonStyle: { bg: p.accent, color: p.accentText, hoverBg: p.accentHover, hoverColor: p.accentText, radius: p.inputRadius },
	statusStyle: { success: p.success, error: p.error },
	imageStyle: { radius: p.imageRadius || 16 },
} );

/**
 * Full attribute overrides applied when a "Choose Style" preset is picked
 * (see General.js `applyStyle()`).
 */
export const styleItems = {
	'style-1': preset( {
		layout: 'inline', buttonIcon: 'arrow', alignment: { desktop: 'center', tablet: 'center', mobile: 'center' },
		maxWidth: '760px', padding: padding( [ '88px', '32px' ], [ '64px', '24px' ], [ '48px', '20px' ] ),
		elements: { isIcon: true },
		bg: '#f8fafc', card: '#ffffff', cardBorder: '#e2e8f0', cardRadius: 20,
		accent: '#4f46e5', accentHover: '#4338ca', accentText: '#ffffff', iconBg: '#e0e7ff',
		eyebrow: '#4f46e5', heading: '#0f172a', text: '#475569', fine: '#64748b', link: '#4f46e5', check: '#16a34a', proofRing: '#f8fafc',
		inputBg: '#ffffff', inputText: '#0f172a', placeholder: '#94a3b8', inputBorder: '#cbd5e1', inputRadius: 999,
		success: '#16a34a', error: '#dc2626',
	} ),
	'style-2': preset( {
		layout: 'stacked', buttonIcon: 'none', alignment: { desktop: 'left', tablet: 'left', mobile: 'left' },
		maxWidth: '1100px', padding: padding( [ '88px', '32px' ], [ '64px', '24px' ], [ '48px', '20px' ] ),
		elements: { isBenefits: true, isSocialProof: true, isNameField: true, isConsent: true, isFinePrint: false },
		bg: '#eef2ff', card: '#ffffff', cardBorder: '#e0e7ff', cardRadius: 20,
		accent: '#4f46e5', accentHover: '#4338ca', accentText: '#ffffff', iconBg: '#e0e7ff',
		eyebrow: '#4f46e5', heading: '#1e1b4b', text: '#475569', fine: '#64748b', link: '#4f46e5', check: '#16a34a', proofRing: '#eef2ff',
		inputBg: '#f8fafc', inputText: '#0f172a', placeholder: '#94a3b8', inputBorder: '#cbd5e1', inputRadius: 10,
		success: '#16a34a', error: '#dc2626',
	} ),
	'style-3': preset( {
		layout: 'inline', buttonIcon: 'send', alignment: { desktop: 'center', tablet: 'center', mobile: 'center' },
		maxWidth: '980px', padding: padding( [ '72px', '32px' ], [ '56px', '24px' ], [ '40px', '16px' ] ),
		elements: { isIcon: true },
		bg: '#ffffff', card: '#0f172a', cardBorder: '#1e293b', cardRadius: 28,
		accent: '#818cf8', accentHover: '#a5b4fc', accentText: '#0f172a', iconBg: 'rgba(129,140,248,0.18)',
		eyebrow: '#a5b4fc', heading: '#ffffff', text: 'rgba(255,255,255,0.75)', fine: 'rgba(255,255,255,0.6)', link: '#a5b4fc', check: '#4ade80', proofRing: '#0f172a',
		inputBg: 'rgba(255,255,255,0.08)', inputText: '#ffffff', placeholder: 'rgba(255,255,255,0.5)', inputBorder: 'rgba(255,255,255,0.2)', inputRadius: 14,
		success: '#4ade80', error: '#f87171',
	} ),
	'style-4': preset( {
		layout: 'stacked', buttonIcon: 'arrow', alignment: { desktop: 'left', tablet: 'left', mobile: 'left' },
		maxWidth: '1100px', padding: padding( [ '72px', '32px' ], [ '56px', '24px' ], [ '40px', '16px' ] ),
		elements: { isImage: true, isConsent: true },
		bg: '#ffffff', card: '#f0f9ff', cardBorder: '#bae6fd', cardRadius: 24,
		accent: '#0284c7', accentHover: '#0369a1', accentText: '#ffffff', iconBg: '#e0f2fe',
		eyebrow: '#0284c7', heading: '#0c4a6e', text: '#334155', fine: '#64748b', link: '#0284c7', check: '#16a34a', proofRing: '#f0f9ff',
		inputBg: '#ffffff', inputText: '#0f172a', placeholder: '#94a3b8', inputBorder: '#bae6fd', inputRadius: 12,
		success: '#16a34a', error: '#dc2626', imageRadius: 18,
	} ),
	'style-5': preset( {
		layout: 'inline', buttonIcon: 'arrow', alignment: { desktop: 'left', tablet: 'left', mobile: 'left' },
		maxWidth: '1200px', padding: padding( [ '28px', '32px' ], [ '24px', '24px' ], [ '24px', '20px' ] ),
		elements: { isIcon: true, isEyebrow: false, isFinePrint: false },
		bg: '#111827', card: '#111827', cardBorder: '#111827', cardRadius: 0,
		accent: '#f59e0b', accentHover: '#fbbf24', accentText: '#111827', iconBg: 'rgba(245,158,11,0.16)',
		eyebrow: '#fbbf24', heading: '#ffffff', text: 'rgba(255,255,255,0.7)', fine: 'rgba(255,255,255,0.55)', link: '#fbbf24', check: '#4ade80', proofRing: '#111827',
		inputBg: 'rgba(255,255,255,0.08)', inputText: '#ffffff', placeholder: 'rgba(255,255,255,0.5)', inputBorder: 'rgba(255,255,255,0.18)', inputRadius: 8, inputHeight: '46px',
		success: '#4ade80', error: '#f87171',
	} ),
};
