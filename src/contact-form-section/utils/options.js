import { __ } from '@wordpress/i18n';
import { socialLabels } from './icons';

export const generalStyleTabs = [
	{ name: 'general', title: __( 'General', 'section-collection' ) },
	{ name: 'style', title: __( 'Style', 'section-collection' ) },
];

export const themeStyleOptions = [
	{ label: __( 'Style 1 - Split Card', 'section-collection' ), value: 'style-1' },
	{ label: __( 'Style 2 - Centered', 'section-collection' ), value: 'style-2' },
	{ label: __( 'Style 3 - Dark Panel', 'section-collection' ), value: 'style-3' },
	{ label: __( 'Style 4 - Image Background', 'section-collection' ), value: 'style-4' },
	{ label: __( 'Style 5 - Minimal', 'section-collection' ), value: 'style-5' },
];

export const sectionTagOptions = [
	{ label: 'section', value: 'section' },
	{ label: 'div', value: 'div' },
	{ label: 'aside', value: 'aside' },
];

export const panelPositionOptions = [
	{ label: __( 'Left', 'section-collection' ), value: 'left' },
	{ label: __( 'Right', 'section-collection' ), value: 'right' },
];

export const stackOnOptions = [
	{ label: __( 'Tablet', 'section-collection' ), value: 'tablet' },
	{ label: __( 'Mobile', 'section-collection' ), value: 'mobile' },
];

export const widthOptions = [
	{ label: __( 'Half', 'section-collection' ), value: 'half' },
	{ label: __( 'Full', 'section-collection' ), value: 'full' },
];

export const onSuccessOptions = [
	{ label: __( 'Show message', 'section-collection' ), value: 'message' },
	{ label: __( 'Redirect', 'section-collection' ), value: 'redirect' },
];

export const buttonWidthOptions = [
	{ label: __( 'Auto', 'section-collection' ), value: 'auto' },
	{ label: __( 'Full', 'section-collection' ), value: 'full' },
];

export const inputVariantOptions = [
	{ label: __( 'Boxed', 'section-collection' ), value: 'box' },
	{ label: __( 'Underline', 'section-collection' ), value: 'underline' },
];

export const buttonIconOptions = [
	{ label: __( 'None', 'section-collection' ), value: 'none' },
	{ label: __( 'Paper plane', 'section-collection' ), value: 'send' },
	{ label: __( 'Arrow', 'section-collection' ), value: 'arrow' },
	{ label: __( 'Envelope', 'section-collection' ), value: 'mail' },
	{ label: __( 'Check', 'section-collection' ), value: 'check' },
];

export const previewStateOptions = [
	{ label: __( 'Idle', 'section-collection' ), value: 'idle' },
	{ label: __( 'Loading', 'section-collection' ), value: 'loading' },
	{ label: __( 'Success', 'section-collection' ), value: 'success' },
	{ label: __( 'Error', 'section-collection' ), value: 'error' },
];

export const socialNetworkOptions = Object.keys( socialLabels ).map( ( value ) => ( { label: socialLabels[ value ], value } ) );

/** Field keys in display order, with their editor titles. */
export const fieldList = [
	{ key: 'name', title: __( 'Name field', 'section-collection' ) },
	{ key: 'email', title: __( 'Email field', 'section-collection' ), alwaysOn: true },
	{ key: 'phone', title: __( 'Phone field', 'section-collection' ) },
	{ key: 'subject', title: __( 'Subject field', 'section-collection' ) },
	{ key: 'dropdown', title: __( 'Dropdown field', 'section-collection' ) },
	{ key: 'message', title: __( 'Message field', 'section-collection' ) },
	{ key: 'consent', title: __( 'Consent checkbox', 'section-collection' ) },
];

/** Limits mirrored from BPSCContactModule (UX only; the server is the authority). */
export const LIMITS = { name: 120, email: 190, subject: 200, message: 5000 };

const box = ( t, r, b, l ) => ( { top: t, right: r, bottom: b, left: l } );
const ZERO_BOX = box( '0px', '0px', '0px', '0px' );
const NO_MARGIN = { desktop: ZERO_BOX, tablet: ZERO_BOX, mobile: ZERO_BOX };
const dev = ( d, t, m ) => ( { desktop: d, tablet: t, mobile: m } );
const sq = ( v, h ) => box( v, h, v, h );
const pad = ( d, t, m ) => dev( sq( d[ 0 ], d[ 1 ] ), sq( t[ 0 ], t[ 1 ] ), sq( m[ 0 ], m[ 1 ] ) );

/**
 * One palette + one accent per style. Chips, icon discs, button, focus ring and
 * social links are all derived from it so each look stays coherent.
 */
export const PRESET_PALETTES = {
	'style-1': {
		bg: '#F3EEE6', panel: '#17324D', panelText: '#F4EFE6', panelMuted: 'rgba(244,239,230,0.82)', accent: '#D98E04', accentSoft: '#F2B23A', accentHover: '#B87703', accentText: '#1F2933',
		card: '#FFFFFF', cardBorder: '#E3DCCF', text: '#1F2933', muted: '#5B6672', link: '#B87703', input: '#FFFFFF', inputBorder: '#CBD2D9', placeholder: '#8A94A0',
		success: '#1F7A4D', successBg: '#E3F3EA', error: '#B3261E',
	},
	'style-2': {
		bg: '#FAF7F2', panel: 'transparent', panelText: '#1C2B33', panelMuted: '#4A5A63', accent: '#0F766E', accentSoft: '#D5EBE7', accentHover: '#0B5C56', accentText: '#FFFFFF',
		card: '#FFFFFF', cardBorder: '#E7E0D4', text: '#1C2B33', muted: '#5A6A73', link: '#0F766E', input: '#FFFFFF', inputBorder: '#CFD6D6', placeholder: '#8A9799',
		success: '#1F7A4D', successBg: '#E3F3EA', error: '#B3261E',
	},
	'style-3': {
		bg: '#14201F', panel: '#1D2D2B', panelText: '#F2EDE4', panelMuted: 'rgba(242,237,228,0.74)', accent: '#E0A526', accentSoft: '#E0A526', accentHover: '#F0BA46', accentText: '#14201F',
		card: 'transparent', cardBorder: 'rgba(242,237,228,0.14)', text: '#F2EDE4', muted: 'rgba(242,237,228,0.7)', link: '#E0A526', input: '#243836', inputBorder: 'rgba(242,237,228,0.16)', placeholder: 'rgba(242,237,228,0.5)',
		success: '#7FD6A8', successBg: 'rgba(127,214,168,0.12)', error: '#FF8F85',
	},
	'style-4': {
		bg: '#16222E', panel: 'transparent', panelText: '#FFFFFF', panelMuted: 'rgba(255,255,255,0.86)', accent: '#B4472F', accentSoft: '#E7A08F', accentHover: '#96381F', accentText: '#FFFFFF',
		card: 'rgba(255,255,255,0.96)', cardBorder: 'rgba(255,255,255,0.6)', text: '#16222E', muted: '#51606E', link: '#96381F', input: '#FFFFFF', inputBorder: '#C9D1D9', placeholder: '#8794A1',
		success: '#1F7A4D', successBg: '#E3F3EA', error: '#B3261E', overlay: 'rgba(12,28,48,0.72)',
	},
	'style-5': {
		bg: '#FFFFFF', panel: 'transparent', panelText: '#222222', panelMuted: '#555555', accent: '#1D4E89', accentSoft: '#E6EEF7', accentHover: '#153A66', accentText: '#FFFFFF',
		card: 'transparent', cardBorder: '#E4E4E4', text: '#222222', muted: '#6A6A6A', link: '#1D4E89', input: 'transparent', inputBorder: '#C9C9C9', placeholder: '#9A9A9A',
		success: '#1F7A4D', successBg: '#EAF5EF', error: '#B3261E',
	},
};

const preset = ( p, o ) => ( {
	// Only the toggles a preset really owns; the author's other toggles are kept.
	elements: { isHours: true, ...o.elements },
	layout: { panelPosition: 'left', panelWidth: o.panelWidth || 40, stackOn: 'tablet' },
	contentMaxWidth: dev( o.maxWidth, '100%', '100%' ),
	sectionPadding: o.sectionPadding,
	sectionMargin: NO_MARGIN,
	sectionRadius: 0,
	sectionShadow: [],
	background: {
		type: 'solid', color: p.bg, gradient: `linear-gradient(135deg, ${ p.bg } 0%, ${ p.panel === 'transparent' ? p.bg : p.panel } 100%)`,
		overlayColor: 'rgba(0,0,0,0)', image: { url: '' }, position: 'center center', repeat: 'no-repeat', size: 'cover',
	},
	cardStyle: { bg: p.card, borderColor: o.cardBorder ?? p.cardBorder, radius: o.cardRadius, shadow: o.cardShadow || [], padding: o.cardPadding },
	panelStyle: { bg: p.panel, borderColor: o.panelBorder || 'rgba(0,0,0,0)', radius: o.panelRadius || 0, padding: o.panelPadding },
	eyebrowStyle: { color: o.eyebrow || ( p.accentSoft === p.accent || 'transparent' === p.panel ? p.accent : p.accentSoft ) },
	headingStyle: { color: p.panelText },
	textStyle: { color: p.panelMuted },
	formTitleStyle: { color: p.text },
	finePrintStyle: { color: p.muted, linkColor: p.link },
	infoItemStyle: {
		iconColor: o.iconColor || p.accentText, iconBg: o.iconBg || p.accent,
		labelColor: p.panelMuted, valueColor: p.panelText,
	},
	socialStyle: { color: p.panelText, bg: o.socialBg, hoverBg: p.accent, hoverColor: p.accentText },
	labelStyle: { color: p.text },
	inputStyle: {
		bg: p.input, color: p.text, placeholderColor: p.placeholder, borderColor: p.inputBorder, focusColor: p.accent,
		radius: o.inputRadius ?? 10, variant: o.variant || 'box',
	},
	buttonStyle: { bg: p.accent, color: p.accentText, hoverBg: p.accentHover, hoverColor: p.accentText === '#1F2933' ? '#FFFFFF' : p.accentText, radius: o.buttonRadius ?? 10 },
	statusStyle: { success: p.success, successBg: p.successBg, error: p.error },
	imageStyle: { overlay: p.overlay || 'rgba(12,28,48,0.72)' },
} );

const BASE_PAD = pad( [ '88px', '32px' ], [ '64px', '24px' ], [ '48px', '16px' ] );

/**
 * Full attribute overrides applied when a "Choose Style" preset is picked
 * (see General.js `applyStyle()`).
 */
export const styleItems = {
	'style-1': preset( PRESET_PALETTES[ 'style-1' ], {
		maxWidth: '1140px', sectionPadding: BASE_PAD, panelWidth: 40, cardRadius: 22,
		cardShadow: [ { hOffset: '0px', vOffset: '24px', blur: '48px', spreed: '-24px', color: 'rgba(23,50,77,0.35)', isInset: false } ],
		cardPadding: pad( [ '48px', '48px' ], [ '36px', '32px' ], [ '28px', '20px' ] ),
		panelPadding: pad( [ '48px', '44px' ], [ '36px', '32px' ], [ '28px', '20px' ] ),
		socialBg: 'rgba(244,239,230,0.12)', iconColor: '#17324D', iconBg: '#F2B23A',
	} ),
	'style-2': preset( PRESET_PALETTES[ 'style-2' ], {
		maxWidth: '760px', sectionPadding: BASE_PAD, cardRadius: 20,
		cardShadow: [ { hOffset: '0px', vOffset: '18px', blur: '40px', spreed: '-20px', color: 'rgba(28,43,51,0.28)', isInset: false } ],
		cardPadding: pad( [ '44px', '44px' ], [ '36px', '32px' ], [ '26px', '20px' ] ),
		panelPadding: pad( [ '0px', '0px' ], [ '0px', '0px' ], [ '0px', '0px' ] ),
		iconColor: '#0F766E', iconBg: '#D5EBE7', socialBg: '#D5EBE7', elements: { isHours: false },
	} ),
	'style-3': preset( PRESET_PALETTES[ 'style-3' ], {
		maxWidth: '1140px', sectionPadding: BASE_PAD, panelWidth: 42, cardRadius: 0, cardBorder: 'rgba(0,0,0,0)',
		cardPadding: pad( [ '8px', '8px' ], [ '8px', '8px' ], [ '0px', '0px' ] ),
		panelRadius: 22, panelBorder: 'rgba(242,237,228,0.14)',
		panelPadding: pad( [ '44px', '40px' ], [ '36px', '32px' ], [ '28px', '20px' ] ),
		cardShadow: [], iconBg: 'rgba(224,165,38,0.16)', iconColor: '#E0A526', socialBg: 'rgba(242,237,228,0.1)', inputRadius: 12,
	} ),
	'style-4': preset( PRESET_PALETTES[ 'style-4' ], {
		maxWidth: '1180px', sectionPadding: pad( [ '104px', '32px' ], [ '72px', '24px' ], [ '56px', '16px' ] ), panelWidth: 46, cardRadius: 20, cardBorder: 'rgba(255,255,255,0.6)',
		cardShadow: [ { hOffset: '0px', vOffset: '30px', blur: '60px', spreed: '-20px', color: 'rgba(0,0,0,0.45)', isInset: false } ],
		cardPadding: pad( [ '44px', '44px' ], [ '36px', '32px' ], [ '26px', '20px' ] ),
		panelPadding: pad( [ '8px', '8px' ], [ '8px', '8px' ], [ '0px', '0px' ] ),
		eyebrow: '#E7A08F', iconBg: 'rgba(255,255,255,0.16)', iconColor: '#FFFFFF', socialBg: 'rgba(255,255,255,0.16)', elements: { isHours: false },
	} ),
	'style-5': preset( PRESET_PALETTES[ 'style-5' ], {
		maxWidth: '980px', sectionPadding: BASE_PAD, cardRadius: 0, cardBorder: 'rgba(0,0,0,0)', cardShadow: [],
		cardPadding: pad( [ '0px', '0px' ], [ '0px', '0px' ], [ '0px', '0px' ] ),
		panelPadding: pad( [ '0px', '0px' ], [ '0px', '0px' ], [ '0px', '0px' ] ),
		iconBg: '#E6EEF7', iconColor: '#1D4E89', socialBg: '#E6EEF7', inputRadius: 0, buttonRadius: 0, variant: 'underline', elements: { isHours: false },
	} ),
};
