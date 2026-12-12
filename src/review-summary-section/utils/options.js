import { __ } from '@wordpress/i18n';

export const generalStyleTabs = [
	{ name: 'general', title: __( 'General', 'section-collection' ) },
	{ name: 'style', title: __( 'Style', 'section-collection' ) },
];

export const themeStyleOptions = [
	{ label: __( 'Style 1 - Split', 'section-collection' ), value: 'style-1' },
	{ label: __( 'Style 2 - Scoreboard', 'section-collection' ), value: 'style-2' },
	{ label: __( 'Style 3 - Editorial Dark', 'section-collection' ), value: 'style-3' },
	{ label: __( 'Style 4 - Compact Strip', 'section-collection' ), value: 'style-4' },
	{ label: __( 'Style 5 - Dashboard', 'section-collection' ), value: 'style-5' },
];

export const THEMES = themeStyleOptions.map( ( o ) => o.value );

export const layoutTypeOptions = [
	{ label: __( 'Split (summary beside the reviews)', 'section-collection' ), value: 'split' },
	{ label: __( 'Stacked (summary above the reviews)', 'section-collection' ), value: 'stack' },
	{ label: __( 'Strip (summary in one row)', 'section-collection' ), value: 'strip' },
	{ label: __( 'Dashboard (score and aspects side by side)', 'section-collection' ), value: 'dashboard' },
];

export const LAYOUTS = layoutTypeOptions.map( ( o ) => o.value );

export const cardDesignOptions = [
	{ label: __( 'Card', 'section-collection' ), value: 'card' },
	{ label: __( 'Quote', 'section-collection' ), value: 'quote' },
];

export const sectionTagOptions = [
	{ label: 'section', value: 'section' },
	{ label: 'div', value: 'div' },
];

export const headingTagOptions = [
	{ label: 'H1', value: 'h1' },
	{ label: 'H2', value: 'h2' },
	{ label: 'H3', value: 'h3' },
];

export const headAlignOptions = [
	{ label: __( 'Left', 'section-collection' ), value: 'left' },
	{ label: __( 'Center', 'section-collection' ), value: 'center' },
];

export const summaryModeOptions = [
	{ label: __( 'Automatic', 'section-collection' ), value: 'auto' },
	{ label: __( 'Manual', 'section-collection' ), value: 'manual' },
];

export const barValueOptions = [
	{ label: __( 'Percentage', 'section-collection' ), value: 'percent' },
	{ label: __( 'Number of reviews', 'section-collection' ), value: 'count' },
	{ label: __( 'Nothing', 'section-collection' ), value: 'none' },
];

export const borderStyleOptions = [
	{ label: __( 'Solid', 'section-collection' ), value: 'solid' },
	{ label: __( 'Dashed', 'section-collection' ), value: 'dashed' },
	{ label: __( 'Dotted', 'section-collection' ), value: 'dotted' },
];

export const shadowOptions = [
	{ label: __( 'None', 'section-collection' ), value: 'none' },
	{ label: __( 'Soft', 'section-collection' ), value: 'sm' },
	{ label: __( 'Medium', 'section-collection' ), value: 'md' },
	{ label: __( 'Strong', 'section-collection' ), value: 'lg' },
];

/** Shadow key -> CSS (the PHP twin lives in render.php). */
export const SHADOWS = {
	none: 'none',
	sm: '0 1px 3px rgba(16, 24, 40, 0.08), 0 1px 2px rgba(16, 24, 40, 0.05)',
	md: '0 12px 30px rgba(16, 24, 40, 0.10)',
	lg: '0 20px 44px rgba(16, 24, 40, 0.22)',
};

const dev = ( d, t, m ) => ( { desktop: d, tablet: t, mobile: m } );
const border = ( width, color ) => ( { width, style: 'solid', color } );

/**
 * One palette + one accent per style. Stars, bars, the button, the eyebrow and
 * focus rings all come from the accent family, so every look stays coherent.
 */
export const PRESET_PALETTES = {
	'style-1': {
		section: '#FBF8F3', accent: '#9A5B13', accentHover: '#7A4710', onAccent: '#FFFFFF', star: '#D99A22', starEmpty: '#E9DFCF', track: '#F1EADF',
		heading: '#2A2118', text: '#5C5045', meta: '#8A7C6E', panel: '#FFFFFF', panelBorder: '#EDE4D6', card: '#FFFFFF', cardBorder: '#EDE4D6',
	},
	'style-2': {
		section: '#F3F6FB', accent: '#1E4FA3', accentHover: '#173E80', onAccent: '#FFFFFF', star: '#2F6BD1', starEmpty: '#D9E2F1', track: '#E4EAF5',
		heading: '#0F1E3A', text: '#46546B', meta: '#7A879C', panel: '#FFFFFF', panelBorder: '#DCE4F0', card: '#FFFFFF', cardBorder: '#E3E9F3',
	},
	'style-3': {
		section: '#0E1A1B', accent: '#2FA79B', accentHover: '#46BDB1', onAccent: '#04211E', star: '#3CC0B3', starEmpty: '#2A4143', track: '#1C2D2F',
		heading: '#F2F7F6', text: '#B9C9C7', meta: '#86A09D', panel: 'transparent', panelBorder: '#24393B', card: 'transparent', cardBorder: '#2A4143',
	},
	'style-4': {
		section: '#FFFFFF', accent: '#A8392A', accentHover: '#87281C', onAccent: '#FFFFFF', star: '#B8432F', starEmpty: '#EED9D4', track: '#F1E2DE',
		heading: '#2B1714', text: '#5E4743', meta: '#8E7672', panel: '#FBF3F1', panelBorder: '#F1E2DE', card: '#FFFFFF', cardBorder: '#EFDFDB',
	},
	'style-5': {
		section: '#F4F5F7', accent: '#9C5B07', accentHover: '#7C4805', onAccent: '#FFFFFF', star: '#E39B17', starEmpty: '#DDE1E7', track: '#E6E9EE',
		heading: '#18212F', text: '#4A5566', meta: '#7C8696', panel: '#FFFFFF', panelBorder: '#E2E6EC', card: '#FFFFFF', cardBorder: '#E2E6EC',
	},
};

/** Colour attributes shared by every preset, derived from the palette. */
const colours = ( p ) => ( {
	accent: p.accent,
	background: { type: 'solid', color: p.section },
	eyebrowStyle: { color: p.accent },
	headingStyle: { color: p.heading },
	descStyle: { color: p.text },
	scoreStyle: { color: p.heading },
	nameStyle: { color: p.heading },
	textStyle: { color: p.text },
	metaStyle: { color: p.meta },
	starStyle: { color: p.star, emptyColor: p.starEmpty },
	barStyle: { color: p.star, track: p.track },
	buttonStyle: { color: p.onAccent, bg: p.accent, hoverColor: p.onAccent, hoverBg: p.accentHover },
} );

const P = PRESET_PALETTES;

/**
 * Full visual preset per style. Never contains `reviews`, `aspects`,
 * `platforms`, `summary`, `content` or `elements`, so switching styles keeps
 * the author's reviews, numbers, text and toggles. Object values are merged
 * ONE level deep over the current attribute by applyStyle().
 */
export const styleItems = {
	'style-1': {
		...colours( P[ 'style-1' ] ),
		layout: { type: 'split', columns: dev( 2, 2, 1 ), gap: dev( '20px', '16px', '14px' ), cardDesign: 'card', masonry: false, headAlign: 'center' },
		panel: { bg: P[ 'style-1' ].panel, radius: 18, shadow: 'sm', border: border( 1, P[ 'style-1' ].panelBorder ) },
		card: { bg: P[ 'style-1' ].card, radius: 16, shadow: 'none', border: border( 1, P[ 'style-1' ].cardBorder ) },
		barStyle: { ...colours( P[ 'style-1' ] ).barStyle, height: 8, radius: 99 },
	},
	'style-2': {
		...colours( P[ 'style-2' ] ),
		layout: { type: 'stack', columns: dev( 3, 2, 1 ), gap: dev( '22px', '18px', '14px' ), cardDesign: 'card', masonry: false, headAlign: 'center' },
		panel: { bg: P[ 'style-2' ].panel, radius: 22, shadow: 'md', border: border( 1, P[ 'style-2' ].panelBorder ) },
		card: { bg: P[ 'style-2' ].card, radius: 14, shadow: 'sm', border: border( 1, P[ 'style-2' ].cardBorder ) },
		barStyle: { ...colours( P[ 'style-2' ] ).barStyle, height: 10, radius: 99 },
	},
	'style-3': {
		...colours( P[ 'style-3' ] ),
		layout: { type: 'stack', columns: dev( 3, 2, 1 ), gap: dev( '40px', '32px', '24px' ), cardDesign: 'quote', masonry: false, headAlign: 'left' },
		panel: { bg: P[ 'style-3' ].panel, radius: 0, shadow: 'none', border: border( 0, P[ 'style-3' ].panelBorder ) },
		card: { bg: P[ 'style-3' ].card, radius: 0, shadow: 'none', border: border( 1, P[ 'style-3' ].cardBorder ) },
		barStyle: { ...colours( P[ 'style-3' ] ).barStyle, height: 4, radius: 0 },
	},
	'style-4': {
		...colours( P[ 'style-4' ] ),
		layout: { type: 'strip', columns: dev( 3, 2, 1 ), gap: dev( '18px', '16px', '14px' ), cardDesign: 'card', masonry: true, headAlign: 'center' },
		panel: { bg: P[ 'style-4' ].panel, radius: 16, shadow: 'none', border: border( 0, P[ 'style-4' ].panelBorder ) },
		card: { bg: P[ 'style-4' ].card, radius: 12, shadow: 'none', border: border( 1, P[ 'style-4' ].cardBorder ) },
		barStyle: { ...colours( P[ 'style-4' ] ).barStyle, height: 8, radius: 4 },
	},
	'style-5': {
		...colours( P[ 'style-5' ] ),
		layout: { type: 'dashboard', columns: dev( 3, 2, 1 ), gap: dev( '18px', '16px', '14px' ), cardDesign: 'card', masonry: false, headAlign: 'left' },
		panel: { bg: P[ 'style-5' ].panel, radius: 14, shadow: 'sm', border: border( 1, P[ 'style-5' ].panelBorder ) },
		card: { bg: P[ 'style-5' ].card, radius: 12, shadow: 'none', border: border( 1, P[ 'style-5' ].cardBorder ) },
		barStyle: { ...colours( P[ 'style-5' ] ).barStyle, height: 8, radius: 99 },
	},
};
