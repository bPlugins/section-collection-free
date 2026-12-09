import { __ } from '@wordpress/i18n';

export const generalStyleTabs = [
	{ name: 'general', title: __( 'General', 'section-collection' ) },
	{ name: 'style', title: __( 'Style', 'section-collection' ) },
];

export const themeStyleOptions = [
	{ label: __( 'Style 1 – Light Clean Cards (SaaS default)', 'section-collection' ), value: 'style-1' },
	{ label: __( 'Style 2 – Dark Glassmorphism (self-contained dark preset)', 'section-collection' ), value: 'style-2' },
	{ label: __( 'Style 3 – Rounded Card Stack (elevated highlight + ribbon)', 'section-collection' ), value: 'style-3' },
	{ label: __( 'Style 4 – Minimal Lines (editorial / agency)', 'section-collection' ), value: 'style-4' },
	{ label: __( 'Style 5 – Full-Page Pricing Hub (cards + comparison table + FAQ)', 'section-collection' ), value: 'style-5' },
];

export const contentAlignOptions = [
	{ label: __( 'Center', 'section-collection' ), value: 'center' },
	{ label: __( 'Left', 'section-collection' ), value: 'left' },
];

export const defaultBillingOptions = [
	{ label: __( 'Monthly', 'section-collection' ), value: 'monthly' },
	{ label: __( 'Annual', 'section-collection' ), value: 'annual' },
];

export const columnOptions = [
	{ label: __( '1', 'section-collection' ), value: 1 },
	{ label: __( '2', 'section-collection' ), value: 2 },
	{ label: __( '3', 'section-collection' ), value: 3 },
	{ label: __( '4', 'section-collection' ), value: 4 },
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
