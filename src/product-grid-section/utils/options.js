import { __ } from '@wordpress/i18n';
import { PRESETS } from './presets';

export const generalStyleTabs = [
	{ name: 'general', title: __( 'General', 'section-collection' ) },
	{ name: 'style', title: __( 'Style', 'section-collection' ) },
];

export const THEMES = [ 'style-1', 'style-2', 'style-3', 'style-4', 'style-5' ];

export const themeStyleOptions = [
	{ label: __( 'Style 1 - Studio', 'section-collection' ), value: 'style-1' },
	{ label: __( 'Style 2 - Editorial', 'section-collection' ), value: 'style-2' },
	{ label: __( 'Style 3 - Boutique Overlay', 'section-collection' ), value: 'style-3' },
	{ label: __( 'Style 4 - Spotlight List', 'section-collection' ), value: 'style-4' },
	{ label: __( 'Style 5 - Market Catalog', 'section-collection' ), value: 'style-5' },
];

export const sectionTagOptions = [
	{ label: 'section', value: 'section' },
	{ label: 'div', value: 'div' },
];

export const headingTagOptions = [
	{ label: 'H1', value: 'h1' },
	{ label: 'H2', value: 'h2' },
	{ label: 'H3', value: 'h3' },
];

export const titleTagOptions = [
	{ label: 'H2', value: 'h2' },
	{ label: 'H3', value: 'h3' },
	{ label: 'H4', value: 'h4' },
];

export const SOURCES = [ 'latest', 'featured', 'on_sale', 'best_selling', 'top_rated', 'category', 'hand_picked' ];

export const sourceOptions = [
	{ label: __( 'Latest products', 'section-collection' ), value: 'latest' },
	{ label: __( 'Featured products', 'section-collection' ), value: 'featured' },
	{ label: __( 'On sale', 'section-collection' ), value: 'on_sale' },
	{ label: __( 'Best selling', 'section-collection' ), value: 'best_selling' },
	{ label: __( 'Top rated', 'section-collection' ), value: 'top_rated' },
	{ label: __( 'Products from categories', 'section-collection' ), value: 'category' },
	{ label: __( 'Hand-picked products', 'section-collection' ), value: 'hand_picked' },
];

export const ORDER_BY = [ 'date', 'title', 'price', 'popularity', 'rating', 'menu_order', 'rand' ];

export const orderByOptions = [
	{ label: __( 'Date added', 'section-collection' ), value: 'date' },
	{ label: __( 'Name', 'section-collection' ), value: 'title' },
	{ label: __( 'Price', 'section-collection' ), value: 'price' },
	{ label: __( 'Popularity (sales)', 'section-collection' ), value: 'popularity' },
	{ label: __( 'Average rating', 'section-collection' ), value: 'rating' },
	{ label: __( 'Menu order', 'section-collection' ), value: 'menu_order' },
	{ label: __( 'Random', 'section-collection' ), value: 'rand' },
];

export const RATIOS = [ '1/1', '4/5', '3/4', '4/3', '16/10' ];

export const imageRatioOptions = [
	{ label: '1:1', value: '1/1' },
	{ label: '4:5', value: '4/5' },
	{ label: '3:4', value: '3/4' },
	{ label: '4:3', value: '4/3' },
	{ label: '16:10', value: '16/10' },
];

export const imageFitOptions = [
	{ label: __( 'Cover', 'section-collection' ), value: 'cover' },
	{ label: __( 'Contain', 'section-collection' ), value: 'contain' },
];

export const IMAGE_SIZES = [ 'woocommerce_thumbnail', 'medium', 'medium_large', 'large', 'full' ];

export const imageSizeOptions = [
	{ label: __( 'Shop thumbnail', 'section-collection' ), value: 'woocommerce_thumbnail' },
	{ label: __( 'Medium', 'section-collection' ), value: 'medium' },
	{ label: __( 'Medium large', 'section-collection' ), value: 'medium_large' },
	{ label: __( 'Large', 'section-collection' ), value: 'large' },
	{ label: __( 'Full', 'section-collection' ), value: 'full' },
];

export const alignOptions = [
	{ label: __( 'Left', 'section-collection' ), value: 'left' },
	{ label: __( 'Center', 'section-collection' ), value: 'center' },
];

export const noImageOptions = [
	{ label: __( 'Placeholder', 'section-collection' ), value: 'placeholder' },
	{ label: __( 'Hide', 'section-collection' ), value: 'hide' },
];

export const badgeModeOptions = [
	{ label: __( 'Text', 'section-collection' ), value: 'text' },
	{ label: __( 'Percent', 'section-collection' ), value: 'percent' },
];

export const badgePositionOptions = [
	{ label: __( 'Left', 'section-collection' ), value: 'left' },
	{ label: __( 'Right', 'section-collection' ), value: 'right' },
];

export const borderStyleOptions = [
	{ label: __( 'Solid', 'section-collection' ), value: 'solid' },
	{ label: __( 'Dashed', 'section-collection' ), value: 'dashed' },
	{ label: __( 'Dotted', 'section-collection' ), value: 'dotted' },
];

export const shadowOptions = [
	{ label: __( 'None', 'section-collection' ), value: 'none' },
	{ label: __( 'Soft', 'section-collection' ), value: 'sm' },
	{ label: __( 'Medium', 'section-collection' ), value: 'md' },
	{ label: __( 'Strong', 'section-collection' ), value: 'lg' },
	{ label: __( 'Offset', 'section-collection' ), value: 'hard' },
	{ label: __( 'Offset large', 'section-collection' ), value: 'hardLg' },
];

/** Shadow key -> CSS (the PHP twin lives in render.php). The offset shadows use the card border colour. */
export const SHADOWS = {
	none: 'none',
	sm: '0 1px 3px rgba(16, 24, 40, 0.08), 0 1px 2px rgba(16, 24, 40, 0.05)',
	md: '0 10px 26px rgba(16, 24, 40, 0.12)',
	lg: '0 16px 38px rgba(16, 24, 40, 0.24)',
	hard: '6px 6px 0 var(--bpsc-pg-card-bc, #2b2118)',
	hardLg: '9px 9px 0 var(--bpsc-pg-card-bc, #2b2118)',
};

/**
 * Full visual preset per style. Never contains `content`, `query` or
 * `elements`, so switching styles keeps the author's text and query settings.
 * Object values are merged ONE level deep over the current attribute by applyStyle().
 */
export const styleItems = PRESETS;
