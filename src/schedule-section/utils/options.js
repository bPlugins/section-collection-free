import { __ } from '@wordpress/i18n';

export const generalStyleTabs = [
	{ name: 'general', title: __( 'General', 'section-collection' ) },
	{ name: 'style', title: __( 'Style', 'section-collection' ) },
];

export const normalHoverTabs = [
	{ title: __( 'Normal', 'section-collection' ), name: 'normal' },
	{ title: __( 'Hover', 'section-collection' ), name: 'hover' },
];

export const titleTagOptions = [
	{ label: 'H1', value: 'h1' },
	{ label: 'H2', value: 'h2' },
	{ label: 'H3', value: 'h3' },
	{ label: 'H4', value: 'h4' },
	{ label: 'H5', value: 'h5' },
	{ label: 'H6', value: 'h6' },
	{ label: 'div', value: 'div' },
	{ label: 'p', value: 'p' },
];

export const viewModeOptions = [
	{ label: __( 'Cards (Grid)', 'section-collection' ), value: 'cards' },
	{ label: __( 'List', 'section-collection' ), value: 'list' },
];

export const sortOrderOptions = [
	{
		label: __( 'Soonest First (Ascending)', 'section-collection' ),
		value: 'asc',
	},
	{
		label: __( 'Latest First (Descending)', 'section-collection' ),
		value: 'desc',
	},
];

export const pastEventsOptions = [
	{
		label: __( 'Show Together with Upcoming', 'section-collection' ),
		value: 'show',
	},
	{ label: __( 'Hide Past Events', 'section-collection' ), value: 'hide' },
	{
		label: __( 'Move to Archive (Collapsible)', 'section-collection' ),
		value: 'archive',
	},
];

export const locationTypeOptions = [
	{ label: __( 'Physical', 'section-collection' ), value: 'physical' },
	{ label: __( 'Virtual / Online', 'section-collection' ), value: 'virtual' },
];

export const alignmentOptions = [
	{ label: __( 'Left', 'section-collection' ), value: 'left' },
	{ label: __( 'Center', 'section-collection' ), value: 'center' },
	{ label: __( 'Right', 'section-collection' ), value: 'right' },
];

export const targetOptions = [
	{ label: __( 'Same Window', 'section-collection' ), value: '_self' },
	{ label: __( 'New Tab', 'section-collection' ), value: '_blank' },
];

export const iconPositionOptions = [
	{ label: __( 'Before Text', 'section-collection' ), value: 'before' },
	{ label: __( 'After Text', 'section-collection' ), value: 'after' },
];

export const newEvent = {
	datetime: '',
	endTime: '',
	title: 'New Event',
	category: 'EVENT',
	showCategory: true,
	locationType: 'physical',
	location: 'Location goes here',
	description: 'Add a short description for this event.',
	featured: false,
	buttonText: 'Learn More',
	buttonLink: '#',
	buttonTarget: '_self',
	accentColor: '#4f46e5',
	icon: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 448 512'><path fill='currentColor' d='M152 24c0-13.3-10.7-24-24-24s-24 10.7-24 24L104 64 64 64C28.7 64 0 92.7 0 128l0 16 0 48L0 448c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-256 0-48 0-16c0-35.3-28.7-64-64-64l-40 0 0-40c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 40L152 64l0-40zM48 192l352 0 0 256c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256z'/></svg>",
};
