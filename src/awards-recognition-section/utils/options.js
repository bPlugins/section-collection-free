import { __ } from '@wordpress/i18n';

export const generalStyleTabs = [
	{ name: 'general', title: __( 'General', 'section-collection' ) },
	{ name: 'style', title: __( 'Style', 'section-collection' ) },
];

export const themeStyleOptions = [
	{ label: __( 'Style 1 – Light Badge Grid (3-col, hover-lift)', 'section-collection' ), value: 'style-1' },
	{ label: __( 'Style 2 – Horizontal Marquee Strip (animated)', 'section-collection' ), value: 'style-2' },
	{ label: __( 'Style 3 – Dark Glassmorphism Wall (self-contained dark preset)', 'section-collection' ), value: 'style-3' },
	{ label: __( 'Style 4 – Tabbed by Category (ARIA tablist)', 'section-collection' ), value: 'style-4' },
	{ label: __( 'Style 5 – Chronological Timeline (year-sorted)', 'section-collection' ), value: 'style-5' },
];

export const contentAlignOptions = [
	{ label: __( 'Center', 'section-collection' ), value: 'center' },
	{ label: __( 'Left', 'section-collection' ), value: 'left' },
];

export const accentColorOptions = [
	{ name: __( 'Indigo',  'section-collection' ), color: '#4f46e5' },
	{ name: __( 'Violet',  'section-collection' ), color: '#8b5cf6' },
	{ name: __( 'Blue',    'section-collection' ), color: '#3b82f6' },
	{ name: __( 'Cyan',    'section-collection' ), color: '#0ea5e9' },
	{ name: __( 'Emerald', 'section-collection' ), color: '#10b981' },
	{ name: __( 'Amber',   'section-collection' ), color: '#f59e0b' },
	{ name: __( 'Rose',    'section-collection' ), color: '#ef4444' },
	{ name: __( 'Pink',    'section-collection' ), color: '#ec4899' },
	{ name: __( 'Slate',   'section-collection' ), color: '#64748b' },
];
