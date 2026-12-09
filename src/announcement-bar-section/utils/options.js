import { __ } from '@wordpress/i18n';

export const generalStyleTabs = [
	{ name: 'general', title: __( 'General', 'section-collection' ) },
	{ name: 'style', title: __( 'Style', 'section-collection' ) },
];

export const themeStyleOptions = [
	{ label: __( 'Style 1 - Gradient + Badge', 'section-collection' ), value: 'style-1' },
	{ label: __( 'Style 2 - Countdown Urgency Bar', 'section-collection' ), value: 'style-2' },
	{ label: __( 'Style 3 - Minimal Text-Only', 'section-collection' ), value: 'style-3' },
	{ label: __( 'Style 4 - Icon + Two-Line Stacked', 'section-collection' ), value: 'style-4' },
	{ label: __( 'Style 5 - Dark / Glass Bar', 'section-collection' ), value: 'style-5' },
];

export const contentAlignOptions = [
	{ label: __( 'Center', 'section-collection' ), value: 'center' },
	{ label: __( 'Left', 'section-collection' ), value: 'left' },
	{ label: __( 'Right', 'section-collection' ), value: 'right' },
];
