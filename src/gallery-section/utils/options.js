import { __ } from '@wordpress/i18n';

export const generalStyleTabs = [
	{ name: 'general', title: __( 'General', 'section-collection' ) },
	{ name: 'style', title: __( 'Style', 'section-collection' ) },
];

export const themeStyleOptions = [
	{ label: __( 'Style 1 - Clean Grid', 'section-collection' ), value: 'style-1' },
	{ label: __( 'Style 2 - Masonry', 'section-collection' ), value: 'style-2' },
	{ label: __( 'Style 3 - Justified Dark', 'section-collection' ), value: 'style-3' },
	{ label: __( 'Style 4 - Featured', 'section-collection' ), value: 'style-4' },
	{ label: __( 'Style 5 - Framed', 'section-collection' ), value: 'style-5' },
];

export const THEMES = themeStyleOptions.map( ( o ) => o.value );

export const layoutTypeOptions = [
	{ label: __( 'Grid', 'section-collection' ), value: 'grid' },
	{ label: __( 'Masonry', 'section-collection' ), value: 'masonry' },
	{ label: __( 'Justified', 'section-collection' ), value: 'justified' },
	{ label: __( 'Featured', 'section-collection' ), value: 'featured' },
];

export const LAYOUTS = layoutTypeOptions.map( ( o ) => o.value );

export const ratioOptions = [
	{ label: '1:1', value: '1/1' },
	{ label: '4:3', value: '4/3' },
	{ label: '3:2', value: '3/2' },
	{ label: '16:9', value: '16/9' },
	{ label: '3:4', value: '3/4' },
];

export const RATIOS = ratioOptions.map( ( o ) => o.value );

export const imageSizeOptions = [
	{ label: __( 'Medium', 'section-collection' ), value: 'medium' },
	{ label: __( 'Medium large', 'section-collection' ), value: 'medium_large' },
	{ label: __( 'Large', 'section-collection' ), value: 'large' },
	{ label: __( 'Full', 'section-collection' ), value: 'full' },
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

export const clickActionOptions = [
	{ label: __( 'Lightbox', 'section-collection' ), value: 'lightbox' },
	{ label: __( 'Link', 'section-collection' ), value: 'link' },
	{ label: __( 'Nothing', 'section-collection' ), value: 'none' },
];

export const captionModeOptions = [
	{ label: __( 'On hover', 'section-collection' ), value: 'hover' },
	{ label: __( 'Always on', 'section-collection' ), value: 'overlay' },
	{ label: __( 'Below', 'section-collection' ), value: 'below' },
];

export const hoverEffectOptions = [
	{ label: __( 'Zoom', 'section-collection' ), value: 'zoom' },
	{ label: __( 'Lift', 'section-collection' ), value: 'lift' },
	{ label: __( 'Black & white to colour', 'section-collection' ), value: 'gray' },
	{ label: __( 'None', 'section-collection' ), value: 'none' },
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
	md: '0 10px 26px rgba(16, 24, 40, 0.14)',
	lg: '0 18px 40px rgba(16, 24, 40, 0.28)',
};

const dev = ( d, t, m ) => ( { desktop: d, tablet: t, mobile: m } );

/**
 * One palette + one accent per style: eyebrow, active filter, button and
 * focus rings all derive from the accent so each look stays coherent.
 */
export const PRESET_PALETTES = {
	'style-1': {
		section: '#FFFFFF', accent: '#1F4E8C', accentHover: '#173B6B', heading: '#14233A', text: '#4B5A6B',
		chipBg: '#F1F4F8', chipText: '#4B5A6B', onAccent: '#FFFFFF', overlay: 'rgba(15, 23, 42, 0.6)', capBelow: '#14233A',
	},
	'style-2': {
		section: '#FAF7F2', accent: '#B4432F', accentHover: '#8F3322', heading: '#2A211C', text: '#5B4E45',
		chipBg: '#F0E8DD', chipText: '#5B4E45', onAccent: '#FFFFFF', overlay: 'rgba(42, 33, 28, 0.62)', capBelow: '#2A211C',
	},
	'style-3': {
		section: '#111827', accent: '#D99A2B', accentHover: '#E8B04F', heading: '#F8FAFC', text: '#CBD5E1',
		chipBg: '#1F2937', chipText: '#CBD5E1', onAccent: '#1B1405', overlay: 'rgba(3, 7, 18, 0.66)', capBelow: '#F8FAFC',
	},
	'style-4': {
		section: '#EEF4F3', accent: '#0F766E', accentHover: '#0B5C56', heading: '#12302E', text: '#4A5F5C',
		chipBg: '#FFFFFF', chipText: '#12302E', onAccent: '#FFFFFF', overlay: 'rgba(11, 45, 42, 0.62)', capBelow: '#12302E',
	},
	'style-5': {
		section: '#F3EEE6', accent: '#8A5A2B', accentHover: '#6E4621', heading: '#2B2118', text: '#5E5145',
		chipBg: '#E8DFD2', chipText: '#4A3D31', onAccent: '#FFFFFF', overlay: 'rgba(43, 33, 24, 0.6)', capBelow: '#2B2118',
	},
};

/** Colour attributes shared by every preset, derived from the palette. */
const colours = ( p ) => ( {
	accent: p.accent,
	background: { type: 'solid', color: p.section },
	eyebrowStyle: { color: p.accent },
	headingStyle: { color: p.heading },
	descStyle: { color: p.text },
	captionStyle: { color: '#FFFFFF', belowColor: p.capBelow },
	filterStyle: { color: p.chipText, bg: p.chipBg, activeColor: p.onAccent, activeBg: p.accent },
	buttonStyle: { color: p.onAccent, bg: p.accent, hoverColor: p.onAccent, hoverBg: p.accentHover },
} );

const P = PRESET_PALETTES;
const border = ( width, color ) => ( { width, style: 'solid', color } );

/**
 * Full visual preset per style. Never contains `items`, `content` or
 * `elements`, so switching styles keeps the author's images, text and
 * toggles. Object values are merged ONE level deep over the current
 * attribute by applyStyle() (e.g. `layout.type` changes, `layout.imageSize`
 * stays).
 */
export const styleItems = {
	'style-1': {
		...colours( P[ 'style-1' ] ),
		layout: { type: 'grid', columns: dev( 4, 3, 2 ), gap: dev( '16px', '14px', '10px' ), ratio: '4/3' },
		item: { radius: 12, captionMode: 'hover', hoverEffect: 'zoom', overlay: P[ 'style-1' ].overlay, shadow: 'none', border: border( 0, '#E5E7EB' ), frame: 0, frameBg: '#FFFFFF' },
		filterStyle: { ...colours( P[ 'style-1' ] ).filterStyle, radius: 999 },
	},
	'style-2': {
		...colours( P[ 'style-2' ] ),
		layout: { type: 'masonry', columns: dev( 3, 3, 2 ), gap: dev( '18px', '14px', '10px' ) },
		item: { radius: 6, captionMode: 'overlay', hoverEffect: 'zoom', overlay: P[ 'style-2' ].overlay, shadow: 'none', border: border( 0, '#E5E7EB' ), frame: 0, frameBg: '#FFFFFF' },
		filterStyle: { ...colours( P[ 'style-2' ] ).filterStyle, radius: 4 },
	},
	'style-3': {
		...colours( P[ 'style-3' ] ),
		layout: { type: 'justified', gap: dev( '8px', '8px', '6px' ), rowHeight: dev( 260, 210, 140 ) },
		item: { radius: 4, captionMode: 'hover', hoverEffect: 'zoom', overlay: P[ 'style-3' ].overlay, shadow: 'none', border: border( 0, '#1F2937' ), frame: 0, frameBg: '#FFFFFF' },
		filterStyle: { ...colours( P[ 'style-3' ] ).filterStyle, radius: 999 },
	},
	'style-4': {
		...colours( P[ 'style-4' ] ),
		layout: { type: 'featured', columns: dev( 4, 3, 2 ), gap: dev( '14px', '12px', '10px' ), ratio: '1/1' },
		item: { radius: 16, captionMode: 'hover', hoverEffect: 'lift', overlay: P[ 'style-4' ].overlay, shadow: 'sm', border: border( 0, '#E5E7EB' ), frame: 0, frameBg: '#FFFFFF' },
		filterStyle: { ...colours( P[ 'style-4' ] ).filterStyle, radius: 999 },
	},
	'style-5': {
		...colours( P[ 'style-5' ] ),
		layout: { type: 'grid', columns: dev( 4, 3, 2 ), gap: dev( '28px', '22px', '14px' ), ratio: '1/1' },
		item: { radius: 3, captionMode: 'below', hoverEffect: 'lift', overlay: P[ 'style-5' ].overlay, shadow: 'md', border: border( 0, '#E5E7EB' ), frame: 12, frameBg: '#FFFFFF' },
		filterStyle: { ...colours( P[ 'style-5' ] ).filterStyle, radius: 4 },
	},
};
