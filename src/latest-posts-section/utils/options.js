import { __ } from '@wordpress/i18n';

export const generalStyleTabs = [
	{ name: 'general', title: __( 'General', 'section-collection' ) },
	{ name: 'style', title: __( 'Style', 'section-collection' ) },
];

export const themeStyleOptions = [
	{ label: __( 'Style 1 - Classic', 'section-collection' ), value: 'style-1' },
	{ label: __( 'Style 2 - Minimal', 'section-collection' ), value: 'style-2' },
	{ label: __( 'Style 3 - Soft', 'section-collection' ), value: 'style-3' },
	{ label: __( 'Style 4 - Dark', 'section-collection' ), value: 'style-4' },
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

export const titleTagOptions = [
	{ label: 'H2', value: 'h2' },
	{ label: 'H3', value: 'h3' },
	{ label: 'H4', value: 'h4' },
];

export const orderByOptions = [
	{ label: __( 'Date published', 'section-collection' ), value: 'date' },
	{ label: __( 'Date modified', 'section-collection' ), value: 'modified' },
	{ label: __( 'Title', 'section-collection' ), value: 'title' },
	{ label: __( 'Comment count', 'section-collection' ), value: 'comment_count' },
	{ label: __( 'Random', 'section-collection' ), value: 'rand' },
];

export const imageRatioOptions = [
	{ label: '16:9', value: '16/9' },
	{ label: '16:10', value: '16/10' },
	{ label: '4:3', value: '4/3' },
	{ label: '3:2', value: '3/2' },
	{ label: '1:1', value: '1/1' },
];

export const imageSizeOptions = [
	{ label: __( 'Medium', 'section-collection' ), value: 'medium' },
	{ label: __( 'Medium large', 'section-collection' ), value: 'medium_large' },
	{ label: __( 'Large', 'section-collection' ), value: 'large' },
	{ label: __( 'Full', 'section-collection' ), value: 'full' },
];

export const headAlignOptions = [
	{ label: __( 'Left', 'section-collection' ), value: 'left' },
	{ label: __( 'Center', 'section-collection' ), value: 'center' },
];

export const noImageOptions = [
	{ label: __( 'Placeholder', 'section-collection' ), value: 'placeholder' },
	{ label: __( 'Hide', 'section-collection' ), value: 'hide' },
];

export const bgTypeOptions = [
	{ label: __( 'Color', 'section-collection' ), value: 'color' },
	{ label: __( 'Gradient', 'section-collection' ), value: 'gradient' },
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
	md: '0 10px 26px rgba(16, 24, 40, 0.12)',
	lg: '0 16px 38px rgba(16, 24, 40, 0.24)',
};

const box = ( t, r, b, l ) => ( { top: t, right: r, bottom: b, left: l } );
const sq = ( v, h ) => box( v, h, v, h );
const dev = ( d, t, m ) => ( { desktop: d, tablet: t, mobile: m } );
const typo = ( fontWeight, d, t, m, lineHeight, letterSpace ) => ( {
	fontCategory: 'sans-serif',
	fontFamily: 'Default',
	fontWeight,
	isUploadFont: true,
	fontSize: dev( d, t, m ),
	lineHeight,
	textTransform: 'none',
	letterSpace,
} );
const bodyPad = ( d, t, m ) => dev( sq( d, d ), sq( t, t ), sq( m, m ) );

/**
 * One palette + one accent per style: eyebrow, category, links, hover and the
 * button all derive from the accent so each look stays coherent.
 */
export const PRESET_PALETTES = {
	'style-1': {
		section: '#FFFFFF', card: '#FFFFFF', border: '#E6E1D8', accent: '#1F4E8C', accentHover: '#173B6B',
		heading: '#14233A', text: '#4B5A6B', meta: '#5F6B7A', chipBg: '#E3ECF7', chipText: '#1F4E8C', btnText: '#FFFFFF',
	},
	'style-2': {
		section: '#FAF7F2', card: 'rgba(0,0,0,0)', border: 'rgba(0,0,0,0)', accent: '#B4432F', accentHover: '#8F3322',
		heading: '#2A211C', text: '#5B4E45', meta: '#6B5D52', chipBg: 'rgba(0,0,0,0)', chipText: '#B4432F', btnText: '#FFFFFF',
	},
	'style-3': {
		section: '#EEF4F3', card: '#FFFFFF', border: 'rgba(0,0,0,0)', accent: '#0F766E', accentHover: '#0B5C56',
		heading: '#12302E', text: '#4A5F5C', meta: '#5A6E6B', chipBg: '#FFFFFF', chipText: '#0B5C56', btnText: '#FFFFFF',
	},
	'style-4': {
		section: '#0F172A', card: '#1E293B', border: '#2F3E57', accent: '#D99A2B', accentHover: '#E8B04F',
		heading: '#F8FAFC', text: '#CBD5E1', meta: '#A9B6C8', chipBg: '#D99A2B', chipText: '#1B1405', btnText: '#1B1405',
	},
};

/** Colour attributes shared by every preset, derived from the palette. */
const colours = ( p ) => ( {
	accent: p.accent,
	eyebrowStyle: { color: p.accent },
	headingStyle: { color: p.heading },
	descStyle: { color: p.text },
	titleStyle: { color: p.heading, hoverColor: p.accent },
	excerptStyle: { color: p.text },
	metaStyle: { color: p.meta },
	readMoreStyle: { color: p.accent, hoverColor: p.accentHover },
	categoryStyle: { color: p.chipText, bg: p.chipBg },
	buttonStyle: { color: p.btnText, bg: p.accent, hoverColor: p.btnText, hoverBg: p.accentHover },
	background: { type: 'color', color: p.section },
} );

const P = PRESET_PALETTES;

/**
 * Full visual preset per style. Never contains `content` or `query`, so
 * switching styles keeps the author's text and query settings. Object values
 * are merged ONE level deep over the current attribute by applyStyle().
 */
export const styleItems = {
	'style-1': {
		...colours( P[ 'style-1' ] ),
		card: {
			bg: P[ 'style-1' ].card,
			border: { width: 1, style: 'solid', color: P[ 'style-1' ].border },
			radius: 14,
			padding: bodyPad( '22px', '20px', '18px' ),
			imageRadius: 0,
			shadow: 'sm',
			hoverShadow: 'md',
			hoverLift: true,
			imageZoom: true,
		},
		categoryStyle: { ...colours( P[ 'style-1' ] ).categoryStyle, radius: 999 },
		titleStyle: { ...colours( P[ 'style-1' ] ).titleStyle, typo: typo( 700, 21, 20, 19, '1.3', '-0.005em' ) },
		headingStyle: { ...colours( P[ 'style-1' ] ).headingStyle, typo: typo( 700, 38, 32, 28, '1.2', '-0.01em' ) },
	},
	'style-2': {
		...colours( P[ 'style-2' ] ),
		card: {
			bg: P[ 'style-2' ].card,
			border: { width: 0, style: 'solid', color: P[ 'style-2' ].border },
			radius: 0,
			padding: dev( box( '18px', '0px', '0px', '0px' ), box( '16px', '0px', '0px', '0px' ), box( '14px', '0px', '0px', '0px' ) ),
			imageRadius: 10,
			shadow: 'none',
			hoverShadow: 'none',
			hoverLift: false,
			imageZoom: true,
		},
		categoryStyle: { ...colours( P[ 'style-2' ] ).categoryStyle, radius: 0 },
		titleStyle: { ...colours( P[ 'style-2' ] ).titleStyle, typo: typo( 700, 22, 21, 20, '1.3', '-0.005em' ) },
		headingStyle: { ...colours( P[ 'style-2' ] ).headingStyle, typo: typo( 700, 40, 33, 29, '1.15', '-0.015em' ) },
	},
	'style-3': {
		...colours( P[ 'style-3' ] ),
		card: {
			bg: P[ 'style-3' ].card,
			border: { width: 0, style: 'solid', color: P[ 'style-3' ].border },
			radius: 20,
			padding: bodyPad( '24px', '22px', '20px' ),
			imageRadius: 0,
			shadow: 'md',
			hoverShadow: 'lg',
			hoverLift: true,
			imageZoom: true,
		},
		categoryStyle: { ...colours( P[ 'style-3' ] ).categoryStyle, radius: 999 },
		titleStyle: { ...colours( P[ 'style-3' ] ).titleStyle, typo: typo( 700, 21, 20, 19, '1.3', '-0.005em' ) },
		headingStyle: { ...colours( P[ 'style-3' ] ).headingStyle, typo: typo( 700, 38, 32, 28, '1.2', '-0.01em' ) },
	},
	'style-4': {
		...colours( P[ 'style-4' ] ),
		card: {
			bg: P[ 'style-4' ].card,
			border: { width: 1, style: 'solid', color: P[ 'style-4' ].border },
			radius: 14,
			padding: bodyPad( '22px', '20px', '18px' ),
			imageRadius: 0,
			shadow: 'lg',
			hoverShadow: 'lg',
			hoverLift: true,
			imageZoom: true,
		},
		categoryStyle: { ...colours( P[ 'style-4' ] ).categoryStyle, radius: 6 },
		titleStyle: { ...colours( P[ 'style-4' ] ).titleStyle, typo: typo( 700, 21, 20, 19, '1.3', '-0.005em' ) },
		headingStyle: { ...colours( P[ 'style-4' ] ).headingStyle, typo: typo( 700, 38, 32, 28, '1.2', '-0.01em' ) },
	},
};
