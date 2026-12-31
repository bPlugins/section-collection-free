import { __ } from '@wordpress/i18n';
import { assetUrl } from '../../utils/assets';

export const generalStyleTabs = [
	{ name: 'general', title: __('General', 'section-collection') },
	{ name: 'style', title: __('Style', 'section-collection') }
];

export const themeOptions = [
	{ label: __( 'Style One', 'section-collection' ), value: 'style-1' },
	{ label: __( 'Style Two', 'section-collection' ), value: 'style-2' }
]

export const resetCardPadding = { "top": "20px", "right": "24px", "bottom": "20px", "left": "24px" };
export const resetcardMargin = { "top": "0px", "right": "0px", "bottom": "16px", "left": "0px" };
export const resetCardPeriodMargin = { "top":"0px", "right": "0px", "bottom": "0px", "left": "5px" };
export const resetcardDesMargin = {"top": "0px", "right": "0px", "bottom":"16px", "left": "0px"};
export const resetCardButtonPadding = { "top": "10px", "right": "16px", "bottom": "10px", "left": "16px" };
export const resetFeaturesPadding = { "top": "0px", "right": "24px", "bottom": "20px", "left": "24px" };
export const resetFeaturesMargin = { "top": "0px", "right": "0px", "bottom": "8px", "left": "0px" };
export const resetIconMargin = { "top": "6px", "right": "8px", "bottom": "0px", "left": "0px" };
export const resetCardButtonRadius = { "top": "6px", "right": "6px", "bottom": "6px", "left": "6px" };
export const resetRadius = { "top": "8px", "right": "8px", "bottom": "8px", "left": "8px" };
export const resetHightRadius = { "top": "4px", "right": "4px", "bottom": "4px", "left": "4px" };
export const paddingReset = { "top": "4px", "right": "12px", "bottom": "4px", "left": "12px" };

// style 2
export const resetCardMargin = { "top": "0px", "right": "0px", "bottom": "8px", "left": "0px" };
export const resetCardPaddingTwo = { "top": "32px", "right": "32px", "bottom": "32px", "left": "32px" };
export const resetPriceMargin = { "top": "0px", "right": "0px", "bottom": "4px", "left": "0px" };
export const resetButtonRadius = { "top": "8px", "right": "8px", "bottom": "8px", "left": "8px" };
export const resetgetStartedPadding = { "top": "13px", "right": "16px", "bottom": "13px", "left": "16px" };
export const resetFeaturedRadius = { top: "8px", right: "8px", bottom: "8px", left: "8px" };
export const resetFeaturedPadding = { "top": "32px", "right": "32px", "bottom": "32px", "left": "32px" };
export const resetFeaturesPaddingTwo = { "top": "32px", "right": "32px", "bottom": "32px", "left": "32px" };
export const resetFeaturedPaddingTwo = { "top": "32px", "right": "32px", "bottom": "32px", "left": "32px" };
export const featuredTitleMargin = { "top": "0px", "right": "0px", "bottom": "8px", "left": "0px" };
export const featuredPriceingMargin = { "top": "0px", "right": "0px", "bottom": "4px", "left": "0px" };
export const resetFeaturedPriceMargin = { "top": "0px", "right": "0px", "bottom": "0px", "left": "3px" };
export const resetFeatureddButtonRadius = { top: "8px", right: "8px", bottom: "8px", left: "8px" };
export const resetFeaturedGetStartedPadding = { "top": "13px", "right": "16px", "bottom": "13px", "left": "16px" };
export const resetfooterDesMargin = { "top": "23px", "right": "0px", "bottom": "0px", "left": "0px" };


export const themePreview = [
	{
		label: __( 'Style One', 'section-collection' ),
		value: "style-1",
		img: assetUrl( 'images/defaults/minimal-pricing1-copy.webp' ),
		height: "auto",
		width: "160px",
	},
	{
		label: __( 'Style Two', 'section-collection' ),
		value: "style-2",
		img: assetUrl( 'images/defaults/horizatioal-pricing2-copy.webp' ),
		height: "auto",
		width: "160px",
	}
];