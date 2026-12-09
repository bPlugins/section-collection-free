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

export const layoutModeOptions = [
	{
		label: __( 'Map on Right', 'section-collection' ),
		value: 'side-by-side-right',
	},
	{
		label: __( 'Map on Left', 'section-collection' ),
		value: 'side-by-side-left',
	},
	{ label: __( 'Map on Top', 'section-collection' ), value: 'map-top' },
	{ label: __( 'Map on Bottom', 'section-collection' ), value: 'map-bottom' },
	{ label: __( 'Content over Map', 'section-collection' ), value: 'overlay' },
];

export const targetOptions = [
	{ label: __( 'Same Window', 'section-collection' ), value: '_self' },
	{ label: __( 'New Tab', 'section-collection' ), value: '_blank' },
];

export const iconPositionOptions = [
	{ label: __( 'Before Text', 'section-collection' ), value: 'before' },
	{ label: __( 'After Text', 'section-collection' ), value: 'after' },
];

// Free, no-key tile providers (OpenStreetMap-based)
export const tileProviderOptions = [
	{
		label: __( 'OpenStreetMap (Default)', 'section-collection' ),
		value: 'osm',
	},
	{
		label: __( 'Light Gray (Esri)', 'section-collection' ),
		value: 'esri-light',
	},
	{
		label: __( 'Dark Gray (Esri)', 'section-collection' ),
		value: 'esri-dark',
	},
	{
		label: __( 'Esri WorldStreetMap', 'section-collection' ),
		value: 'esri-street',
	},
	{ label: __( 'OpenTopoMap', 'section-collection' ), value: 'opentopo' },
];

export const tileProviders = {
	osm: {
		url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
		attribution:
			'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
		maxZoom: 19,
	},
	'esri-light': {
		url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
		attribution: 'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors',
		maxZoom: 16,
	},
	'esri-dark': {
		url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
		attribution: 'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors',
		maxZoom: 16,
	},
	// Old CARTO choices now need an API key; blocks saved with them use the closest free map instead.
	'carto-voyager': {
		url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
		attribution:
			'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
		maxZoom: 19,
	},
	'carto-light': {
		url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
		attribution: 'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors',
		maxZoom: 16,
	},
	'carto-dark': {
		url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
		attribution: 'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors',
		maxZoom: 16,
	},
	'esri-street': {
		url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
		attribution: 'Tiles &copy; Esri',
		maxZoom: 19,
	},
	opentopo: {
		url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
		attribution:
			'Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, SRTM | Map style: &copy; <a href="https://opentopomap.org">OpenTopoMap</a>',
		maxZoom: 17,
	},
};

export const newContact = {
	icon: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'><path fill='currentColor' d='M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM216 336l24 0 0-64-24 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l48 0c13.3 0 24 10.7 24 24l0 88 8 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-80 0c-13.3 0-24-10.7-24-24s10.7-24 24-24zm40-208a32 32 0 1 1 0 64 32 32 0 1 1 0-64z'/></svg>",
	label: 'New Item',
	value: 'Add details here',
};
