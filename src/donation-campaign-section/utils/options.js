import { __ } from '@wordpress/i18n';

export const generalStyleTabs = [
	{ name: 'general', title: __( 'General', 'section-collection' ) },
	{ name: 'style', title: __( 'Style', 'section-collection' ) },
];

export const themeStyleOptions = [
	{ label: __( 'Style 1 - Photo & Campaign Card', 'section-collection' ), value: 'style-1' },
	{ label: __( 'Style 2 - Full-width Banner', 'section-collection' ), value: 'style-2' },
	{ label: __( 'Style 3 - Centered Progress Ring', 'section-collection' ), value: 'style-3' },
	{ label: __( 'Style 4 - Compact Sidebar Card', 'section-collection' ), value: 'style-4' },
];

export const sectionTagOptions = [
	{ label: 'section', value: 'section' },
	{ label: 'div', value: 'div' },
	{ label: 'aside', value: 'aside' },
];

export const alignmentOptions = [
	{ label: __( 'Left', 'section-collection' ), value: 'left' },
	{ label: __( 'Center', 'section-collection' ), value: 'center' },
	{ label: __( 'Right', 'section-collection' ), value: 'right' },
];

export const meterTypeOptions = [
	{ label: __( 'Progress bar', 'section-collection' ), value: 'bar' },
	{ label: __( 'Thermometer', 'section-collection' ), value: 'thermometer' },
	{ label: __( 'Circular ring', 'section-collection' ), value: 'ring' },
];

export const currencyPositionOptions = [
	{ label: __( 'Before the number ($50)', 'section-collection' ), value: 'before' },
	{ label: __( 'After the number (50 kr)', 'section-collection' ), value: 'after' },
];

const box = ( t, r, b, l ) => ( { top: t, right: r, bottom: b, left: l } );
const ZERO_BOX = box( '0px', '0px', '0px', '0px' );
const NO_MARGIN = { desktop: ZERO_BOX, tablet: ZERO_BOX, mobile: ZERO_BOX };
const padding = ( d, t, m ) => ( {
	desktop: box( d[ 0 ], d[ 1 ], d[ 0 ], d[ 1 ] ),
	tablet: box( t[ 0 ], t[ 1 ], t[ 0 ], t[ 1 ] ),
	mobile: box( m[ 0 ], m[ 1 ], m[ 0 ], m[ 1 ] ),
} );
const size = ( d, t, m ) => ( { typo: { fontSize: { desktop: d, tablet: t, mobile: m } } } );
const shadow = ( y, blur, spread, color ) => [
	{ hOffset: '0px', vOffset: `${ y }px`, blur: `${ blur }px`, spreed: `${ spread }px`, color, isInset: false },
];

/**
 * Build one preset's attribute overrides from a compact palette. Every preset
 * sets a concrete value for every colour / layout toggle it can affect, so
 * switching styles never leaves a stale value behind. General.js merges
 * recursively, so typography the author configured (font family, weight) is
 * preserved while the preset's font SIZES apply.
 */
const preset = ( p ) => ( {
	elements: {
		isEyebrow: true, isHeading: true, isDescription: true, isImage: false, isMeter: true,
		isStats: true, isDonors: true, isDaysLeft: true, isPercent: true,
		isAmounts: true, isCustomAmount: true, isFrequencyToggle: true,
		isSupporters: false, isSecondaryButton: false, isFinePrint: true,
		...p.elements,
	},
	meter: { type: p.meter },
	alignment: p.alignment,
	contentMaxWidth: { desktop: p.maxWidth, tablet: '100%', mobile: '100%' },
	sectionPadding: p.padding,
	sectionMargin: NO_MARGIN,
	sectionRadius: 0,
	sectionShadow: [],
	background: {
		type: 'solid', color: p.bg, gradient: 'linear-gradient(135deg, #ecfdf5 0%, #f0f9ff 100%)',
		overlayColor: 'rgba(0,0,0,0)', image: { url: '' }, position: 'center center', repeat: 'no-repeat', size: 'cover',
	},
	cardStyle: { bg: p.card, borderColor: p.cardBorder, radius: p.cardRadius, shadow: p.cardShadow || [] },
	cardPadding: p.cardPadding,
	eyebrowStyle: { color: p.accent },
	headingStyle: { color: p.heading, ...size( ...p.headingSize ) },
	descriptionStyle: { color: p.text },
	raisedStyle: { color: p.raised || p.accent, ...size( ...p.raisedSize ) },
	statsStyle: { valueColor: p.heading, labelColor: p.muted, dividerColor: p.divider },
	meterStyle: { fill: p.accent, fillEnd: p.accent2, track: p.track, height: p.barHeight || '14px', textColor: p.text, ringSize: p.ringSize || '200px' },
	chipStyle: {
		bg: p.chipBg, color: p.chipText, borderColor: p.chipBorder,
		activeBg: p.chipActiveBg, activeColor: p.chipActiveText, activeBorderColor: p.chipActiveBorder,
		popularBg: p.accent, popularColor: p.accentText, radius: p.chipRadius,
	},
	toggleStyle: { bg: p.toggleBg, color: p.toggleText, activeBg: p.accent, activeColor: p.accentText },
	inputStyle: {
		bg: p.inputBg, color: p.chipText, placeholderColor: p.placeholder, borderColor: p.chipBorder,
		focusColor: p.accent, radius: p.chipRadius,
	},
	buttonStyle: { bg: p.accent, color: p.accentText, hoverBg: p.accentHover, hoverColor: p.accentText, radius: p.chipRadius },
	secondaryStyle: { color: p.secondary, borderColor: p.secondaryBorder, hoverBg: p.secondaryHover, radius: p.chipRadius },
	supporterStyle: { nameColor: p.heading, metaColor: p.muted, dividerColor: p.divider, titleColor: p.heading },
	finePrintStyle: { color: p.muted },
	imageStyle: { radius: p.cardRadius },
} );

const CARD_PAD = padding( [ '40px', '40px' ], [ '32px', '28px' ], [ '24px', '20px' ] );

/**
 * Full attribute overrides applied when a "Choose Style" preset is picked
 * (see General.js `applyStyle()`).
 */
export const styleItems = {
	'style-1': preset( {
		meter: 'bar', alignment: { desktop: 'left', tablet: 'left', mobile: 'left' },
		maxWidth: '1100px', padding: padding( [ '88px', '32px' ], [ '64px', '24px' ], [ '48px', '20px' ] ),
		elements: { isImage: true }, cardPadding: CARD_PAD, headingSize: [ 40, 34, 28 ], raisedSize: [ 44, 40, 34 ],
		bg: '#f6f8f7', card: '#ffffff', cardBorder: '#e5e7eb', cardRadius: 24,
		cardShadow: shadow( 24, 48, -24, 'rgba(15,23,42,0.25)' ),
		accent: '#059669', accent2: '#34d399', accentHover: '#047857', accentText: '#ffffff',
		heading: '#0f172a', text: '#475569', muted: '#64748b', divider: '#e5e7eb', track: '#e2e8f0',
		chipBg: '#ffffff', chipText: '#0f172a', chipBorder: '#d1d5db', chipActiveBg: '#ecfdf5', chipActiveText: '#047857', chipActiveBorder: '#059669', chipRadius: 12,
		toggleBg: '#f1f5f9', toggleText: '#475569', inputBg: '#ffffff', placeholder: '#94a3b8',
		secondary: '#047857', secondaryBorder: '#a7f3d0', secondaryHover: '#ecfdf5',
	} ),
	'style-2': preset( {
		meter: 'thermometer', alignment: { desktop: 'left', tablet: 'left', mobile: 'left' },
		maxWidth: '1200px', padding: padding( [ '72px', '32px' ], [ '56px', '24px' ], [ '40px', '16px' ] ),
		elements: { isCustomAmount: false, isSecondaryButton: true, isFinePrint: false },
		cardPadding: padding( [ '48px', '48px' ], [ '36px', '32px' ], [ '26px', '20px' ] ), headingSize: [ 36, 32, 26 ], raisedSize: [ 40, 36, 32 ],
		bg: '#0b1f1a', card: 'rgba(255,255,255,0.05)', cardBorder: 'rgba(255,255,255,0.14)', cardRadius: 28,
		accent: '#fbbf24', accent2: '#f59e0b', accentHover: '#fcd34d', accentText: '#1f1300', raised: '#fbbf24',
		heading: '#ffffff', text: 'rgba(255,255,255,0.74)', muted: 'rgba(255,255,255,0.6)', divider: 'rgba(255,255,255,0.16)', track: 'rgba(255,255,255,0.14)', barHeight: '16px',
		chipBg: 'transparent', chipText: '#ffffff', chipBorder: 'rgba(255,255,255,0.28)', chipActiveBg: '#fbbf24', chipActiveText: '#1f1300', chipActiveBorder: '#fbbf24', chipRadius: 999,
		toggleBg: 'rgba(255,255,255,0.1)', toggleText: 'rgba(255,255,255,0.8)', inputBg: 'rgba(255,255,255,0.08)', placeholder: 'rgba(255,255,255,0.5)',
		secondary: '#ffffff', secondaryBorder: 'rgba(255,255,255,0.35)', secondaryHover: 'rgba(255,255,255,0.1)',
	} ),
	'style-3': preset( {
		meter: 'ring', alignment: { desktop: 'center', tablet: 'center', mobile: 'center' },
		maxWidth: '760px', padding: padding( [ '88px', '32px' ], [ '64px', '24px' ], [ '48px', '20px' ] ),
		elements: { isSecondaryButton: true },
		cardPadding: padding( [ '56px', '48px' ], [ '40px', '32px' ], [ '28px', '20px' ] ), headingSize: [ 38, 32, 26 ], raisedSize: [ 52, 46, 38 ],
		bg: '#fff7ed', card: '#ffffff', cardBorder: '#fed7aa', cardRadius: 32,
		cardShadow: shadow( 28, 56, -28, 'rgba(124,45,18,0.35)' ),
		accent: '#ea580c', accent2: '#fb923c', accentHover: '#c2410c', accentText: '#ffffff',
		heading: '#431407', text: '#7c5a46', muted: '#9a7b68', divider: '#fed7aa', track: '#ffedd5', ringSize: '240px',
		chipBg: '#ffffff', chipText: '#431407', chipBorder: '#fed7aa', chipActiveBg: '#ffedd5', chipActiveText: '#c2410c', chipActiveBorder: '#ea580c', chipRadius: 999,
		toggleBg: '#ffedd5', toggleText: '#9a3412', inputBg: '#ffffff', placeholder: '#b99a86',
		secondary: '#c2410c', secondaryBorder: '#fdba74', secondaryHover: '#fff7ed',
	} ),
	'style-4': preset( {
		meter: 'bar', alignment: { desktop: 'left', tablet: 'left', mobile: 'left' },
		maxWidth: '440px', padding: padding( [ '48px', '24px' ], [ '40px', '24px' ], [ '32px', '16px' ] ),
		elements: { isDescription: false, isSupporters: true, isCustomAmount: false, isFinePrint: false },
		cardPadding: padding( [ '28px', '28px' ], [ '28px', '28px' ], [ '22px', '18px' ] ), headingSize: [ 24, 24, 22 ], raisedSize: [ 32, 30, 28 ],
		bg: '#f1f5f9', card: '#ffffff', cardBorder: '#cbd5e1', cardRadius: 16,
		cardShadow: shadow( 10, 24, -12, 'rgba(15,23,42,0.3)' ),
		accent: '#2563eb', accent2: '#60a5fa', accentHover: '#1d4ed8', accentText: '#ffffff',
		heading: '#0f172a', text: '#475569', muted: '#64748b', divider: '#e2e8f0', track: '#e2e8f0', barHeight: '10px',
		chipBg: '#ffffff', chipText: '#0f172a', chipBorder: '#cbd5e1', chipActiveBg: '#eff6ff', chipActiveText: '#1d4ed8', chipActiveBorder: '#2563eb', chipRadius: 10,
		toggleBg: '#f1f5f9', toggleText: '#475569', inputBg: '#ffffff', placeholder: '#94a3b8',
		secondary: '#1d4ed8', secondaryBorder: '#bfdbfe', secondaryHover: '#eff6ff',
	} ),
};
