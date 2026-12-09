import { __ } from '@wordpress/i18n';

export const generalStyleTabs = [
	{ name: 'general', title: __( 'General', 'section-collection' ) },
	{ name: 'style', title: __( 'Style', 'section-collection' ) },
];

export const themeStyleOptions = [
	{ label: __( 'Style 1 – Masonry Multi-Column (light wall of love)', 'section-collection' ), value: 'style-1' },
	{ label: __( 'Style 2 – Featured Spotlight + Staggered Grid', 'section-collection' ), value: 'style-2' },
	{ label: __( 'Style 3 – Dark Mosaic Glassmorphism (self-contained dark preset)', 'section-collection' ), value: 'style-3' },
	{ label: __( 'Style 4 – Review Platform Badge Hub', 'section-collection' ), value: 'style-4' },
	{ label: __( 'Style 5 – Horizontal Marquee Rows (animated)', 'section-collection' ), value: 'style-5' },
];

export const contentAlignOptions = [
	{ label: __( 'Center', 'section-collection' ), value: 'center' },
	{ label: __( 'Left', 'section-collection' ), value: 'left' },
];

export const columnOptions = [
	{ label: __( '1', 'section-collection' ), value: 1 },
	{ label: __( '2', 'section-collection' ), value: 2 },
	{ label: __( '3', 'section-collection' ), value: 3 },
	{ label: __( '4', 'section-collection' ), value: 4 },
];

export const platformOptions = [
	{ label: __( 'G2', 'section-collection' ), value: 'g2' },
	{ label: __( 'Capterra', 'section-collection' ), value: 'capterra' },
	{ label: __( 'Trustpilot', 'section-collection' ), value: 'trustpilot' },
	{ label: __( 'Product Hunt', 'section-collection' ), value: 'producthunt' },
	{ label: __( 'X / Twitter', 'section-collection' ), value: 'twitter' },
	{ label: __( 'LinkedIn', 'section-collection' ), value: 'linkedin' },
	{ label: __( 'App Store', 'section-collection' ), value: 'appstore' },
	{ label: __( 'Google', 'section-collection' ), value: 'google' },
	{ label: __( 'Custom', 'section-collection' ), value: 'custom' },
];

export const cardTypeOptions = [
	{ label: __( 'Quote Card', 'section-collection' ), value: 'quote' },
	{ label: __( 'Rating Card', 'section-collection' ), value: 'rating' },
];

export const accentColorOptions = [
	{ name: __( 'Indigo',  'section-collection' ), color: '#6366f1' },
	{ name: __( 'Violet',  'section-collection' ), color: '#8b5cf6' },
	{ name: __( 'Blue',    'section-collection' ), color: '#3b82f6' },
	{ name: __( 'Cyan',    'section-collection' ), color: '#06b6d4' },
	{ name: __( 'Emerald', 'section-collection' ), color: '#10b981' },
	{ name: __( 'Amber',   'section-collection' ), color: '#f59e0b' },
	{ name: __( 'Rose',    'section-collection' ), color: '#f43f5e' },
	{ name: __( 'Pink',    'section-collection' ), color: '#ec4899' },
	{ name: __( 'Slate',   'section-collection' ), color: '#64748b' },
];
