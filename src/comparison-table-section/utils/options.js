import { __ } from '@wordpress/i18n';

export const generalStyleTabs = [
	{ name: 'general', title: __( 'General', 'section-collection' ) },
	{ name: 'style', title: __( 'Style', 'section-collection' ) },
];

export const themeStyleOptions = [
	{ label: __( 'Style 1 - Highlighted Column', 'section-collection' ), value: 'style-1' },
	{ label: __( 'Style 2 - Clean Grid', 'section-collection' ), value: 'style-2' },
	{ label: __( 'Style 3 - Dark Contrast', 'section-collection' ), value: 'style-3' },
	{ label: __( 'Style 4 - Old Way vs New Way', 'section-collection' ), value: 'style-4' },
	{ label: __( 'Style 5 - Minimal Lines', 'section-collection' ), value: 'style-5' },
];

export const THEMES = themeStyleOptions.map( ( o ) => o.value );

export const layoutTypeOptions = [
	{ label: __( 'Table', 'section-collection' ), value: 'table' },
	{ label: __( 'Cards side by side', 'section-collection' ), value: 'cards' },
];

export const LAYOUTS = layoutTypeOptions.map( ( o ) => o.value );

export const mobileOptions = [
	{ label: __( 'Stack rows', 'section-collection' ), value: 'stack' },
	{ label: __( 'Scroll sideways', 'section-collection' ), value: 'scroll' },
];

export const iconOptions = [
	{ label: __( 'Circle', 'section-collection' ), value: 'circle' },
	{ label: __( 'Plain', 'section-collection' ), value: 'plain' },
];

export const cellTypeOptions = [
	{ label: __( 'Yes (tick)', 'section-collection' ), value: 'yes' },
	{ label: __( 'No (cross)', 'section-collection' ), value: 'no' },
	{ label: __( 'Partly', 'section-collection' ), value: 'partial' },
	{ label: __( 'Text only', 'section-collection' ), value: 'text' },
	{ label: __( 'Empty', 'section-collection' ), value: 'empty' },
];

export const CELL_TYPES = cellTypeOptions.map( ( o ) => o.value );

export const rowTypeOptions = [
	{ label: __( 'Row', 'section-collection' ), value: 'row' },
	{ label: __( 'Group heading', 'section-collection' ), value: 'group' },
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

/** Most columns shown (the first is usually "you"). */
export const MAX_COLUMNS = 5;

const border = ( width, color ) => ( { width, style: 'solid', color } );

/**
 * One palette + one accent per style. The highlighted column, the badge, the
 * ticks, the button and focus rings all come from the accent family.
 */
export const PRESET_PALETTES = {
	'style-1': {
		section: '#F6F4EF', accent: '#0F766E', accentHover: '#0B5C56', onAccent: '#FFFFFF',
		heading: '#1F2421', text: '#4A524E', meta: '#7B827E',
		table: '#FFFFFF', head: 'transparent', zebra: '#FAF8F4', line: '#EFEAE1', tableBorder: '#E7E2D8',
		hl: '#E8F3F1', yes: '#0F766E', no: '#B4442C', partial: '#C98A1B',
	},
	'style-2': {
		section: '#FFFFFF', accent: '#1D4ED8', accentHover: '#1A3FAE', onAccent: '#FFFFFF',
		heading: '#0F172A', text: '#475569', meta: '#64748B',
		table: '#FFFFFF', head: '#F1F5F9', zebra: '#F8FAFC', line: '#E2E8F0', tableBorder: '#E2E8F0',
		hl: '#EEF3FF', yes: '#1D4ED8', no: '#94A3B8', partial: '#D97706',
	},
	'style-3': {
		section: '#0F172A', accent: '#F5B83D', accentHover: '#F8C964', onAccent: '#1A1205',
		heading: '#F8FAFC', text: '#CBD5E1', meta: '#94A3B8',
		table: '#111C33', head: 'transparent', zebra: '#14203A', line: '#1E2A44', tableBorder: '#22304D',
		hl: '#1B2742', yes: '#F5B83D', no: '#64748B', partial: '#A7B4C8',
	},
	'style-4': {
		section: '#FBF4EE', accent: '#B4442C', accentHover: '#93361F', onAccent: '#FFFFFF',
		heading: '#2B1A14', text: '#5E4840', meta: '#8E776E',
		table: '#F5EAE0', head: 'transparent', zebra: '#F2E5DA', line: '#EBDCCF', tableBorder: '#EBDCCF',
		hl: '#FFFFFF', yes: '#2F7D5B', no: '#B4442C', partial: '#C98A1B',
	},
	'style-5': {
		section: '#FFFFFF', accent: '#6D28D9', accentHover: '#5B21B6', onAccent: '#FFFFFF',
		heading: '#1C1530', text: '#4B4560', meta: '#7D7790',
		table: 'transparent', head: 'transparent', zebra: '#FAF8FE', line: '#E9E5F2', tableBorder: '#E9E5F2',
		hl: '#F5F1FD', yes: '#6D28D9', no: '#A8A2B8', partial: '#9F7AEA',
	},
};

/** Colour attributes shared by every preset, derived from the palette. */
const colours = ( p ) => ( {
	accent: p.accent,
	background: { type: 'solid', color: p.section },
	highlightStyle: { bg: p.hl, border: p.accent, badgeBg: p.accent, badgeColor: p.onAccent },
	iconStyle: { yes: p.yes, no: p.no, partial: p.partial },
	eyebrowStyle: { color: p.accent },
	headingStyle: { color: p.heading },
	descStyle: { color: p.text },
	colNameStyle: { color: p.heading },
	labelStyle: { color: p.heading },
	cellStyle: { color: p.text },
	metaStyle: { color: p.meta },
	buttonStyle: { color: p.onAccent, bg: p.accent, hoverColor: p.onAccent, hoverBg: p.accentHover },
} );

const table = ( p, radius, shadow, borderWidth ) => ( {
	bg: p.table,
	headBg: p.head,
	zebraBg: p.zebra,
	lineColor: p.line,
	radius,
	shadow,
	border: border( borderWidth, p.tableBorder ),
} );

const P = PRESET_PALETTES;

/**
 * Full visual preset per style. Never contains `columns`, `rows`, `content`
 * or `elements`, so switching styles keeps the author's comparison, text and
 * toggles. Object values are merged ONE level deep by applyStyle().
 */
export const styleItems = {
	'style-1': {
		...colours( P[ 'style-1' ] ),
		layout: { type: 'table', zebra: false, icons: 'circle', headAlign: 'center' },
		tableStyle: table( P[ 'style-1' ], 18, 'sm', 1 ),
	},
	'style-2': {
		...colours( P[ 'style-2' ] ),
		layout: { type: 'table', zebra: true, icons: 'plain', headAlign: 'left' },
		tableStyle: table( P[ 'style-2' ], 12, 'none', 1 ),
	},
	'style-3': {
		...colours( P[ 'style-3' ] ),
		layout: { type: 'table', zebra: false, icons: 'circle', headAlign: 'center' },
		tableStyle: table( P[ 'style-3' ], 16, 'none', 1 ),
	},
	'style-4': {
		...colours( P[ 'style-4' ] ),
		layout: { type: 'cards', zebra: false, icons: 'circle', headAlign: 'center' },
		tableStyle: table( P[ 'style-4' ], 22, 'none', 0 ),
	},
	'style-5': {
		...colours( P[ 'style-5' ] ),
		layout: { type: 'table', zebra: false, icons: 'plain', headAlign: 'left' },
		tableStyle: table( P[ 'style-5' ], 0, 'none', 0 ),
	},
};
