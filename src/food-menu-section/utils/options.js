import { __ } from '@wordpress/i18n';

export const generalStyleTabs = [
	{ name: 'general', title: __( 'General', 'section-collection' ) },
	{ name: 'style', title: __( 'Style', 'section-collection' ) },
];

export const themeStyleOptions = [
	{ label: __( 'Style 1 – Card Grid with Category Filter', 'section-collection' ), value: 'style-1' },
	{ label: __( 'Style 2 – Horizontal List with Dividers', 'section-collection' ), value: 'style-2' },
	{ label: __( 'Style 3 – Tabbed by Category', 'section-collection' ), value: 'style-3' },
	{ label: __( 'Style 4 – Dark Chalkboard', 'section-collection' ), value: 'style-4' },
	{ label: __( 'Style 5 – Featured Spotlight + Grid', 'section-collection' ), value: 'style-5' },
];

export const headerAlignOptions = [
	{ label: __( 'Center', 'section-collection' ), value: 'center' },
	{ label: __( 'Left', 'section-collection' ), value: 'left' },
];

export const currencyPositionOptions = [
	{ label: __( 'Prefix (e.g. $12.99)', 'section-collection' ), value: 'prefix' },
	{ label: __( 'Suffix (e.g. 12.99 €)', 'section-collection' ), value: 'suffix' },
];

export const columnOptions = [
	{ label: '1', value: 1 },
	{ label: '2', value: 2 },
	{ label: '3', value: 3 },
	{ label: '4', value: 4 },
];

export const accentColorOptions = [
	{ name: __( 'Amber',   'section-collection' ), color: '#f59e0b' },
	{ name: __( 'Orange',  'section-collection' ), color: '#f97316' },
	{ name: __( 'Red',     'section-collection' ), color: '#ef4444' },
	{ name: __( 'Rose',    'section-collection' ), color: '#ec4899' },
	{ name: __( 'Emerald', 'section-collection' ), color: '#10b981' },
	{ name: __( 'Indigo',  'section-collection' ), color: '#6366f1' },
	{ name: __( 'Blue',    'section-collection' ), color: '#3b82f6' },
	{ name: __( 'Slate',   'section-collection' ), color: '#64748b' },
];

export const dietaryBadgeAllOptions = [
	{ value: 'V',  label: 'V' },
	{ value: 'VG', label: 'VG' },
	{ value: 'GF', label: 'GF' },
	{ value: 'DF', label: 'DF' },
	{ value: 'NF', label: 'NF' },
	{ value: 'SF', label: 'SF' },
	{ value: 'H',  label: 'H' },
	{ value: 'K',  label: 'K' },
	{ value: 'SP', label: 'SP' },
];
