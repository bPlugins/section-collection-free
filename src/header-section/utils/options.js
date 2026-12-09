import { __ } from '@wordpress/i18n';
import { makePreset, presetKeys } from './presets';

export const generalStyleTabs = [
	{ name: 'general', title: __( 'General', 'section-collection' ) },
	{ name: 'style', title: __( 'Style', 'section-collection' ) },
];

export const themeStyleOptions = [
	{ label: __( 'Style 1 - Clean Corporate', 'section-collection' ), value: 'style-1' },
	{ label: __( 'Style 2 - Centered Editorial', 'section-collection' ), value: 'style-2' },
	{ label: __( 'Style 3 - Dark Glass', 'section-collection' ), value: 'style-3' },
	{ label: __( 'Style 4 - Bold Split + Top Bar', 'section-collection' ), value: 'style-4' },
	{ label: __( 'Style 5 - Floating Pill', 'section-collection' ), value: 'style-5' },
];

export const sectionTagOptions = [
	{ label: 'header', value: 'header' },
	{ label: 'section', value: 'section' },
	{ label: 'div', value: 'div' },
];

export const menuAlignOptions = [
	{ label: __( 'Left', 'section-collection' ), value: 'left' },
	{ label: __( 'Center', 'section-collection' ), value: 'center' },
	{ label: __( 'Right', 'section-collection' ), value: 'right' },
];

export const menuTypeOptions = [
	{ label: __( 'Link', 'section-collection' ), value: 'link' },
	{ label: __( 'Dropdown', 'section-collection' ), value: 'dropdown' },
	{ label: __( 'Mega', 'section-collection' ), value: 'mega' },
];

export const megaWidthOptions = [
	{ label: __( 'Container', 'section-collection' ), value: 'container' },
	{ label: __( 'Full width', 'section-collection' ), value: 'full' },
	{ label: __( 'Auto', 'section-collection' ), value: 'auto' },
];

export const positionOptions = [
	{ label: __( 'Static (scrolls away)', 'section-collection' ), value: 'static' },
	{ label: __( 'Sticky (always visible)', 'section-collection' ), value: 'sticky' },
	{ label: __( 'Smart sticky (hides while scrolling down)', 'section-collection' ), value: 'smart' },
];

export const searchModeOptions = [
	{ label: __( 'Overlay panel', 'section-collection' ), value: 'overlay' },
	{ label: __( 'Inline field', 'section-collection' ), value: 'inline' },
	{ label: __( 'Dropdown under icon', 'section-collection' ), value: 'dropdown' },
];

export const dropdownAnimationOptions = [
	{ label: __( 'Fade and lift', 'section-collection' ), value: 'fade' },
	{ label: __( 'Slide up (longer)', 'section-collection' ), value: 'slide' },
	{ label: __( 'Scale', 'section-collection' ), value: 'scale' },
	{ label: __( 'None', 'section-collection' ), value: 'none' },
];

export const drawerPositionOptions = [
	{ label: __( 'Right', 'section-collection' ), value: 'right' },
	{ label: __( 'Left', 'section-collection' ), value: 'left' },
	{ label: __( 'Full screen', 'section-collection' ), value: 'fullscreen' },
];

export const hamburgerOptions = [
	{ label: __( 'Three lines', 'section-collection' ), value: 'lines' },
	{ label: __( 'Two lines', 'section-collection' ), value: 'minimal' },
	{ label: __( 'Dots', 'section-collection' ), value: 'dots' },
];

export const indicatorOptions = [
	{ label: __( 'Underline', 'section-collection' ), value: 'underline' },
	{ label: __( 'Dot', 'section-collection' ), value: 'dot' },
	{ label: __( 'Bar (bottom edge)', 'section-collection' ), value: 'bar' },
	{ label: __( 'Pill background', 'section-collection' ), value: 'pill' },
	{ label: __( 'None (colour only)', 'section-collection' ), value: 'none' },
];

export const topBarAlignOptions = [
	{ label: __( 'Space between', 'section-collection' ), value: 'space-between' },
	{ label: __( 'Left', 'section-collection' ), value: 'flex-start' },
	{ label: __( 'Center', 'section-collection' ), value: 'center' },
	{ label: __( 'Right', 'section-collection' ), value: 'flex-end' },
];

export const contactTypeOptions = [
	{ label: __( 'Phone', 'section-collection' ), value: 'phone' },
	{ label: __( 'Email', 'section-collection' ), value: 'email' },
	{ label: __( 'Address', 'section-collection' ), value: 'address' },
	{ label: __( 'Opening hours', 'section-collection' ), value: 'hours' },
];

export const socialPlatformOptions = [
	{ label: __( 'Twitter / X', 'section-collection' ), value: 'twitter' },
	{ label: __( 'LinkedIn', 'section-collection' ), value: 'linkedin' },
	{ label: __( 'Instagram', 'section-collection' ), value: 'instagram' },
	{ label: __( 'Facebook', 'section-collection' ), value: 'facebook' },
	{ label: __( 'YouTube', 'section-collection' ), value: 'youtube' },
	{ label: __( 'GitHub', 'section-collection' ), value: 'github' },
	{ label: __( 'Pinterest', 'section-collection' ), value: 'pinterest' },
	{ label: __( 'TikTok', 'section-collection' ), value: 'tiktok' },
];

/**
 * Full attribute overrides applied when "Choose Style" is changed (see
 * General.js `applyStyle()`; merged ONE level deep so typography and content
 * survive). Built by `makePreset()` so every colour derives from the preset's
 * single palette. Menu items, brand text, CTA text and social links are never
 * part of a preset, so switching styles never discards the author's copy.
 */
export const styleItems = presetKeys.reduce( ( acc, key ) => {
	acc[ key ] = makePreset( key );
	return acc;
}, {} );
