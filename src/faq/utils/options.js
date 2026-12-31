import { __ } from '@wordpress/i18n';
import { assetUrl } from '../../utils/assets';

export const generalStyleTabs = [
	{ name: 'general', title: __('General', 'section-collection') },
	{ name: 'style', title: __('Style', 'section-collection') }
];

export const themesOption = [
	{ label: __( 'Default', 'section-collection' ), value: 'theme1' },
	{ label: __( 'Style 2', 'section-collection' ), value: 'theme2' },
	{ label: __( 'Style 3', 'section-collection' ), value: 'theme3' }
]
export const contentAlignment = [
	{ label: __( 'Left', 'section-collection' ), value: 'left' },
	{ label: __( 'Center', 'section-collection' ), value: 'center' },
	{ label: __( 'Right', 'section-collection' ), value: 'right' }
]


export const toolTipPresets = [
	{
		label: __( 'Default', 'section-collection' ),
		value: "theme1",
		img: assetUrl( 'images/defaults/image-3.webp' ),
		height: "auto",
		width: "160px",
		},
		{
		label: __( 'Style One', 'section-collection' ),
		value: "theme2",
		img: assetUrl( 'images/defaults/image-2.webp' ),
		height: "auto",
		width: "160px",
		},
		{
		label: __( 'Style Two', 'section-collection' ),
		value: "theme3",
		img: assetUrl( 'images/defaults/image-4.webp' ),
		height: "auto",
		width: "160px",
	},
  ];