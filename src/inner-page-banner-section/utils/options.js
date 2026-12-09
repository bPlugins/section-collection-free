import { __ } from '@wordpress/i18n';

export const generalStyleTabs = [
	{ name: 'general', title: __( 'General', 'section-collection' ) },
	{ name: 'style', title: __( 'Style', 'section-collection' ) },
];

export const themeStyleOptions = [
	{ label: __( 'Style 1 - Classic Centered', 'section-collection' ), value: 'style-1' },
	{ label: __( 'Style 2 - Left Aligned', 'section-collection' ), value: 'style-2' },
	{ label: __( 'Style 3 - Split Bar', 'section-collection' ), value: 'style-3' },
	{ label: __( 'Style 4 - Gradient Shapes', 'section-collection' ), value: 'style-4' },
	{ label: __( 'Style 5 - Minimal Light', 'section-collection' ), value: 'style-5' },
];

export const sectionTagOptions = [
	{ label: 'section', value: 'section' },
	{ label: 'header', value: 'header' },
	{ label: 'div', value: 'div' },
];

export const titleSourceOptions = [
	{ label: __( 'Page title', 'section-collection' ), value: 'post' },
	{ label: __( 'Custom', 'section-collection' ), value: 'custom' },
];

export const titleTagOptions = [
	{ label: 'H1', value: 'h1' },
	{ label: 'H2', value: 'h2' },
	{ label: 'H3', value: 'h3' },
	{ label: 'Div', value: 'div' },
];

export const descSourceOptions = [
	{ label: __( 'Custom', 'section-collection' ), value: 'custom' },
	{ label: __( 'Excerpt', 'section-collection' ), value: 'excerpt' },
];

export const crumbPositionOptions = [
	{ label: __( 'Above', 'section-collection' ), value: 'above' },
	{ label: __( 'Below', 'section-collection' ), value: 'below' },
	{ label: __( 'Split', 'section-collection' ), value: 'split' },
];

export const separatorOptions = [
	{ label: '›', value: 'chevron' },
	{ label: '/', value: 'slash' },
	{ label: '→', value: 'arrow' },
	{ label: '•', value: 'dot' },
	{ label: '|', value: 'pipe' },
	{ label: __( 'Custom', 'section-collection' ), value: 'custom' },
];

/** Glyph per separator key (the PHP twin lives in render.php). */
export const SEPARATOR_GLYPHS = { chevron: '›', slash: '/', arrow: '→', dot: '•', pipe: '|' };

export const alignOptions = [
	{ label: __( 'Left', 'section-collection' ), value: 'left' },
	{ label: __( 'Center', 'section-collection' ), value: 'center' },
];

export const vAlignOptions = [
	{ label: __( 'Top', 'section-collection' ), value: 'top' },
	{ label: __( 'Middle', 'section-collection' ), value: 'middle' },
	{ label: __( 'Bottom', 'section-collection' ), value: 'bottom' },
];

export const bgTypeOptions = [
	{ label: __( 'Color', 'section-collection' ), value: 'color' },
	{ label: __( 'Gradient', 'section-collection' ), value: 'gradient' },
	{ label: __( 'Image', 'section-collection' ), value: 'image' },
];

export const overlayTypeOptions = [
	{ label: __( 'Solid', 'section-collection' ), value: 'solid' },
	{ label: __( 'Gradient', 'section-collection' ), value: 'gradient' },
];

export const sampleOptions = [
	{ label: __( 'Mountain lake (dusk)', 'section-collection' ), value: 'scene-1' },
	{ label: __( 'Teal hills (city)', 'section-collection' ), value: 'scene-2' },
	{ label: __( 'None', 'section-collection' ), value: 'none' },
];

export const bgPositionOptions = [
	{ label: __( 'Center', 'section-collection' ), value: 'center center' },
	{ label: __( 'Top', 'section-collection' ), value: 'center top' },
	{ label: __( 'Bottom', 'section-collection' ), value: 'center bottom' },
	{ label: __( 'Left', 'section-collection' ), value: 'left center' },
	{ label: __( 'Right', 'section-collection' ), value: 'right center' },
];

export const bgSizeOptions = [
	{ label: __( 'Cover', 'section-collection' ), value: 'cover' },
	{ label: __( 'Contain', 'section-collection' ), value: 'contain' },
	{ label: __( 'Auto', 'section-collection' ), value: 'auto' },
];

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
const btnPad = dev( sq( '13px', '26px' ), sq( '12px', '22px' ), sq( '11px', '20px' ) );
const btnTypo = typo( 600, 15, 15, 14, '1.2', '0' );
const pad = ( d, t, m ) => dev( sq( d[ 0 ], d[ 1 ] ), sq( t[ 0 ], t[ 1 ] ), sq( m[ 0 ], m[ 1 ] ) );

/**
 * One palette + one accent per style: eyebrow, current crumb, button, shapes and
 * the title bar all derive from it so each look stays coherent.
 */
export const PRESET_PALETTES = {
	'style-1': {
		bg: '#17324D', overlay: '#0F2A43', accent: '#F2B23A', title: '#FFFFFF', text: '#E6ECF2',
		crumb: '#E6ECF2', crumbLink: '#FFFFFF', crumbHover: '#F2B23A', sep: '#9FB3C6',
		btn: '#F2B23A', btnText: '#1F2933', btnHover: '#E0A526', btn2Text: '#FFFFFF', btn2Border: 'rgba(255,255,255,0.7)', btn2Hover: 'rgba(255,255,255,0.14)',
	},
	'style-2': {
		bg: '#0B3B3C', overlay: '#0B3B3C', accent: '#E0A526', title: '#FFFFFF', text: '#E7F0EE',
		crumb: '#D5E6E3', crumbLink: '#FFFFFF', crumbHover: '#F0BA46', sep: '#8FB5B0',
		btn: '#E0A526', btnText: '#1F2933', btnHover: '#F0BA46', btn2Text: '#FFFFFF', btn2Border: 'rgba(255,255,255,0.7)', btn2Hover: 'rgba(255,255,255,0.14)',
	},
	'style-3': {
		bg: '#8C2F25', overlay: '#8C2F25', accent: '#F2D6A0', title: '#FBF3EA', text: '#F3D9CB',
		crumb: '#F3D9CB', crumbLink: '#FBF3EA', crumbHover: '#F2D6A0', sep: '#D9A890',
		btn: '#F2D6A0', btnText: '#5A1F18', btnHover: '#F7E3BC', btn2Text: '#FBF3EA', btn2Border: 'rgba(251,243,234,0.7)', btn2Hover: 'rgba(251,243,234,0.14)',
	},
	'style-4': {
		bg: '#0A524D', overlay: '#17324D', accent: '#F2B23A', title: '#FFFFFF', text: '#E3F1EE',
		crumb: '#E3F1EE', crumbLink: '#FFFFFF', crumbHover: '#F2B23A', sep: '#9FD0C8',
		btn: '#F2B23A', btnText: '#1F2933', btnHover: '#E0A526', btn2Text: '#FFFFFF', btn2Border: 'rgba(255,255,255,0.7)', btn2Hover: 'rgba(255,255,255,0.14)',
	},
	'style-5': {
		bg: '#F7F2EA', overlay: '#F7F2EA', accent: '#0F766E', title: '#1C2B33', text: '#4A5A63',
		crumb: '#5A6A73', crumbLink: '#1C2B33', crumbHover: '#0F766E', sep: '#A0A9AE',
		btn: '#0F766E', btnText: '#FFFFFF', btnHover: '#0B5C56', btn2Text: '#1C2B33', btn2Border: '#1C2B33', btn2Hover: 'rgba(28,43,51,0.08)',
	},
};

const btn = ( bg, color, hoverBg, border = 'rgba(0,0,0,0)', hoverColor = color ) => ( {
	bg, color, hoverBg, hoverColor, borderColor: border, radius: 8, padding: btnPad, typo: btnTypo,
} );

/** Build the shared colour attributes for one style from its palette. */
const colours = ( p ) => ( {
	accent: p.accent,
	eyebrowStyle: { color: p.accent },
	titleStyle: { color: p.title },
	descStyle: { color: p.text },
	crumbStyle: { color: p.crumb, linkColor: p.crumbLink, hoverColor: p.crumbHover, currentColor: p.accent, sepColor: p.sep },
	btnOneStyle: btn( p.btn, p.btnText, p.btnHover ),
	btnTwoStyle: btn( 'rgba(0,0,0,0)', p.btn2Text, p.btn2Hover, p.btn2Border ),
	shapesStyle: { color: 'rgba(255,255,255,0.10)', accent: p.accent },
} );

const P = PRESET_PALETTES;

/**
 * Full visual preset per style. Never contains `content`, so switching styles keeps
 * the author's own text. `elements` is partial on purpose (buttons keep their state).
 */
export const styleItems = {
	'style-1': {
		...colours( P[ 'style-1' ] ),
		elements: { isEyebrow: true, isDescription: true, isShapes: false },
		breadcrumb: { position: 'below', separator: 'chevron' },
		layout: { align: 'center', vAlign: 'middle', minHeight: dev( '340px', '280px', '220px' ), contentGap: 14 },
		contentMaxWidth: dev( '960px', '100%', '100%' ),
		sectionPadding: dev( box( '88px', '32px', '88px', '32px' ), box( '64px', '24px', '64px', '24px' ), box( '48px', '16px', '48px', '16px' ) ),
		background: { type: 'image', color: P[ 'style-1' ].bg, sample: 'scene-1' },
		overlay: { on: true, type: 'solid', color: P[ 'style-1' ].overlay, opacity: 62 },
		borderBottom: { width: '0px', color: '#E3DCCF' },
		descStyle: { color: P[ 'style-1' ].text, maxWidth: '640px', typo: typo( 400, 18, 16, 15, '1.6', '0' ) },
		titleStyle: { color: P[ 'style-1' ].title, typo: typo( 700, 46, 38, 30, '1.12', '-0.01em' ) },
		crumbStyle: { ...colours( P[ 'style-1' ] ).crumbStyle, chipOn: false },
	},
	'style-2': {
		...colours( P[ 'style-2' ] ),
		elements: { isEyebrow: true, isDescription: true, isShapes: false },
		breadcrumb: { position: 'above', separator: 'slash' },
		layout: { align: 'left', vAlign: 'middle', minHeight: dev( '300px', '250px', '200px' ), contentGap: 14 },
		contentMaxWidth: dev( '1140px', '100%', '100%' ),
		sectionPadding: dev( box( '80px', '32px', '80px', '32px' ), box( '60px', '24px', '60px', '24px' ), box( '44px', '16px', '44px', '16px' ) ),
		background: { type: 'image', color: P[ 'style-2' ].bg, sample: 'scene-2' },
		overlay: { on: true, type: 'gradient', color: P[ 'style-2' ].overlay, from: '#0B3B3C', to: 'rgba(11,59,60,0)', angle: 90, opacity: 94 },
		borderBottom: { width: '0px', color: '#E3DCCF' },
		descStyle: { color: P[ 'style-2' ].text, maxWidth: '600px', typo: typo( 400, 18, 16, 15, '1.6', '0' ) },
		titleStyle: { color: P[ 'style-2' ].title, typo: typo( 700, 44, 36, 30, '1.14', '-0.01em' ) },
		crumbStyle: { ...colours( P[ 'style-2' ] ).crumbStyle, chipOn: false },
	},
	'style-3': {
		...colours( P[ 'style-3' ] ),
		elements: { isEyebrow: false, isDescription: false, isShapes: false },
		breadcrumb: { position: 'split', separator: 'arrow' },
		layout: { align: 'left', vAlign: 'middle', minHeight: dev( '160px', '140px', '0px' ), contentGap: 6 },
		contentMaxWidth: dev( '1140px', '100%', '100%' ),
		sectionPadding: dev( box( '36px', '32px', '36px', '32px' ), box( '32px', '24px', '32px', '24px' ), box( '28px', '16px', '28px', '16px' ) ),
		background: { type: 'color', color: P[ 'style-3' ].bg },
		overlay: { on: false },
		borderBottom: { width: '0px', color: '#E3DCCF' },
		descStyle: { color: P[ 'style-3' ].text, maxWidth: '560px', typo: typo( 400, 16, 15, 14, '1.55', '0' ) },
		titleStyle: { color: P[ 'style-3' ].title, typo: typo( 700, 36, 30, 26, '1.15', '-0.005em' ) },
		crumbStyle: { ...colours( P[ 'style-3' ] ).crumbStyle, chipOn: false },
	},
	'style-4': {
		...colours( P[ 'style-4' ] ),
		elements: { isEyebrow: true, isDescription: true, isShapes: true },
		breadcrumb: { position: 'above', separator: 'dot' },
		layout: { align: 'left', vAlign: 'middle', minHeight: dev( '320px', '260px', '220px' ), contentGap: 14 },
		contentMaxWidth: dev( '1140px', '100%', '100%' ),
		sectionPadding: dev( box( '84px', '32px', '84px', '32px' ), box( '64px', '24px', '64px', '24px' ), box( '48px', '16px', '48px', '16px' ) ),
		background: { type: 'gradient', color: P[ 'style-4' ].bg, from: '#0A524D', to: '#17324D', angle: 135 },
		overlay: { on: false },
		borderBottom: { width: '0px', color: '#E3DCCF' },
		descStyle: { color: P[ 'style-4' ].text, maxWidth: '620px', typo: typo( 400, 18, 16, 15, '1.6', '0' ) },
		titleStyle: { color: P[ 'style-4' ].title, typo: typo( 700, 46, 38, 30, '1.12', '-0.01em' ) },
		crumbStyle: { ...colours( P[ 'style-4' ] ).crumbStyle, chipOn: true, chipBg: 'rgba(255,255,255,0.08)', currentColor: '#FFD98A' },
	},
	'style-5': {
		...colours( P[ 'style-5' ] ),
		eyebrowStyle: { color: P[ 'style-5' ].accent },
		elements: { isEyebrow: true, isDescription: true, isShapes: false },
		breadcrumb: { position: 'above', separator: 'slash' },
		layout: { align: 'left', vAlign: 'middle', minHeight: dev( '200px', '170px', '140px' ), contentGap: 12 },
		contentMaxWidth: dev( '1140px', '100%', '100%' ),
		sectionPadding: pad( [ '56px', '32px' ], [ '44px', '24px' ], [ '36px', '16px' ] ),
		background: { type: 'color', color: P[ 'style-5' ].bg },
		overlay: { on: false },
		borderBottom: { width: '1px', color: '#E3DCCF' },
		descStyle: { color: P[ 'style-5' ].text, maxWidth: '620px', typo: typo( 400, 17, 16, 15, '1.6', '0' ) },
		titleStyle: { color: P[ 'style-5' ].title, typo: typo( 700, 38, 32, 28, '1.15', '-0.01em' ) },
		crumbStyle: { ...colours( P[ 'style-5' ] ).crumbStyle, chipOn: false },
	},
};
