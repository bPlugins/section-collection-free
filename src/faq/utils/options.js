import { __ } from '@wordpress/i18n';
import { assetUrl } from '../../utils/assets';

export const generalStyleTabs = [
	{ name: 'general', title: __('General', 'section-collection') },
	{ name: 'style', title: __('Style', 'section-collection') }
];

export const themesOption = [
	{ label: 'Default', value: 'theme1' },
	{ label: 'Style 2', value: 'theme2' },
	{ label: 'Style 3', value: 'theme3' }
]
export const contentAlignment = [
	{ label: 'Left', value: 'left' },
	{ label: 'Center', value: 'center' },
	{ label: 'Right', value: 'right' }
]


export const toolTipPresets = [
	{
		label: "Default",
		value: "theme1",
		img: assetUrl( 'images/defaults/image-3.webp' ),
		height: "auto",
		width: "160px",
		},
		{
		label: "Style One",
		value: "theme2",
		img: assetUrl( 'images/defaults/image-2.webp' ),
		height: "auto",
		width: "160px",
		},
		{
		label: "Style Two",
		value: "theme3",
		img: assetUrl( 'images/defaults/image-4.webp' ),
		height: "auto",
		width: "160px",
	},
  ];