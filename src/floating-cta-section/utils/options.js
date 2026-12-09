import { __ } from '@wordpress/i18n';

export const generalStyleTabs = [
	{ name: 'general', title: __('General', 'section-collection') },
	{ name: 'style', title: __('Style', 'section-collection') }
];

export const purposeTypeOptions = [
	{ label: 'Test', value: 'test' },
	{ label: 'Final', value: 'final' }
];

export const initialPositionOptions = [
	{ label: __('Top Left', 'section-collection'), value: 'top-left' },
	{ label: __('Top Right', 'section-collection'), value: 'top-right' },
	{ label: __('Bottom Left', 'section-collection'), value: 'bottom-left' },
	{ label: __('Bottom Right', 'section-collection'), value: 'bottom-right' }
];