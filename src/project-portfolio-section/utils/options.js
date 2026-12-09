import { __ } from '@wordpress/i18n';

export const generalStyleTabs = [
	{ name: 'general', title: __( 'General', 'section-collection' ) },
	{ name: 'style', title: __( 'Style', 'section-collection' ) },
];

export const themeStyleOptions = [
	{ label: __( 'Style 1 – Light Card Grid', 'section-collection' ), value: 'style-1' },
	{ label: __( 'Style 2 – Masonry with Overlay', 'section-collection' ), value: 'style-2' },
	{ label: __( 'Style 3 – Dark Glassmorphism', 'section-collection' ), value: 'style-3' },
	{ label: __( 'Style 4 – Editorial Horizontal List', 'section-collection' ), value: 'style-4' },
	{ label: __( 'Style 5 – Featured Spotlight + Grid', 'section-collection' ), value: 'style-5' },
];

export const headerAlignOptions = [
	{ label: __( 'Center', 'section-collection' ), value: 'center' },
	{ label: __( 'Left', 'section-collection' ), value: 'left' },
];

export const columnOptions = [
	{ label: '1', value: 1 },
	{ label: '2', value: 2 },
	{ label: '3', value: 3 },
	{ label: '4', value: 4 },
];

export const imageAspectOptions = [
	{ label: __( '4:3', 'section-collection' ), value: '4/3' },
	{ label: __( '16:9', 'section-collection' ), value: '16/9' },
	{ label: __( '3:2', 'section-collection' ), value: '3/2' },
	{ label: __( '1:1 (Square)', 'section-collection' ), value: '1/1' },
	{ label: __( '5:4', 'section-collection' ), value: '5/4' },
];

export const accentColorOptions = [
	{ name: __( 'Indigo', 'section-collection' ), color: '#6366f1' },
	{ name: __( 'Blue', 'section-collection' ), color: '#3b82f6' },
	{ name: __( 'Sky', 'section-collection' ), color: '#0ea5e9' },
	{ name: __( 'Teal', 'section-collection' ), color: '#14b8a6' },
	{ name: __( 'Emerald', 'section-collection' ), color: '#10b981' },
	{ name: __( 'Orange', 'section-collection' ), color: '#f97316' },
	{ name: __( 'Rose', 'section-collection' ), color: '#f43f5e' },
	{ name: __( 'Violet', 'section-collection' ), color: '#8b5cf6' },
	{ name: __( 'Slate', 'section-collection' ), color: '#64748b' },
];
