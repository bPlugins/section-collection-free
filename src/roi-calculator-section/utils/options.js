import { __ } from '@wordpress/i18n';

export const generalStyleTabs = [
	{ name: 'general', title: __( 'General', 'section-collection' ) },
	{ name: 'style', title: __( 'Style', 'section-collection' ) },
];

export const themeStyleOptions = [
	{ label: __( 'Style 1 – Split Panel Light', 'section-collection' ), value: 'style-1' },
	{ label: __( 'Style 2 – Dark Glassmorphism', 'section-collection' ), value: 'style-2' },
	{ label: __( 'Style 3 – Centred Stacked', 'section-collection' ), value: 'style-3' },
	{ label: __( 'Style 4 – Stepped Wizard', 'section-collection' ), value: 'style-4' },
	{ label: __( 'Style 5 – Minimal Inline Strip', 'section-collection' ), value: 'style-5' },
];

export const headerAlignOptions = [
	{ label: __( 'Center', 'section-collection' ), value: 'center' },
	{ label: __( 'Left', 'section-collection' ), value: 'left' },
];

export const inputTypeOptions = [
	{ label: __( 'Range Slider', 'section-collection' ), value: 'range' },
	{ label: __( 'Number Field', 'section-collection' ), value: 'number' },
	{ label: __( 'Dropdown Select', 'section-collection' ), value: 'select' },
];

export const unitPositionOptions = [
	{ label: __( 'Prefix (e.g. $50)', 'section-collection' ), value: 'prefix' },
	{ label: __( 'Suffix (e.g. 50 hrs)', 'section-collection' ), value: 'suffix' },
];

export const outputFormatOptions = [
	{ label: __( 'Number', 'section-collection' ), value: 'number' },
	{ label: __( 'Currency', 'section-collection' ), value: 'currency' },
	{ label: __( 'Percent', 'section-collection' ), value: 'percent' },
];

export const currencyPositionOptions = [
	{ label: __( 'Prefix (e.g. $1,000)', 'section-collection' ), value: 'prefix' },
	{ label: __( 'Suffix (e.g. 1,000 €)', 'section-collection' ), value: 'suffix' },
];

export const outputEmphasisOptions = [
	{ label: __( 'Hero (large primary metric)', 'section-collection' ), value: 'hero' },
	{ label: __( 'Normal (secondary metric)', 'section-collection' ), value: 'normal' },
];

export const accentColorOptions = [
	{ name: __( 'Indigo', 'section-collection' ), color: '#6366f1' },
	{ name: __( 'Violet', 'section-collection' ), color: '#8b5cf6' },
	{ name: __( 'Blue', 'section-collection' ), color: '#3b82f6' },
	{ name: __( 'Emerald', 'section-collection' ), color: '#10b981' },
	{ name: __( 'Amber', 'section-collection' ), color: '#f59e0b' },
	{ name: __( 'Rose', 'section-collection' ), color: '#f43f5e' },
	{ name: __( 'Slate', 'section-collection' ), color: '#475569' },
	{ name: __( 'Teal', 'section-collection' ), color: '#14b8a6' },
];

export const wizardStepOptions = [
	{ label: '1', value: 1 },
	{ label: '2', value: 2 },
	{ label: '3', value: 3 },
	{ label: '4', value: 4 },
	{ label: '5', value: 5 },
];
