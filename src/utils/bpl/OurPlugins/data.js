import { __ } from '@wordpress/i18n';

import icon3DViewer from '../../../../../bpl-tools/Admin/OurPlugins/icons/3d-viewer.svg';
import html5VideoPlayerIcon from '../../../../../bpl-tools/Admin/OurPlugins/icons/html5-video-player.svg';
import pdfPosterIcon from '../../../../../bpl-tools/Admin/OurPlugins/icons/pdf-poster.svg';
import documentEmberdderIcon from '../../../../../bpl-tools/Admin/OurPlugins/icons/document-emberdder.svg';
import advanceCustomHtmlIcon from '../../../../../bpl-tools/Admin/OurPlugins/icons/advance-custom-html.svg';
import bCarouselBlockIcon from '../../../../../bpl-tools/Admin/OurPlugins/icons/b-carousel-block.svg';
import embedLottiePlayerIcon from '../../../../../bpl-tools/Admin/OurPlugins/icons/embed-lottie-player.svg';

/**
 * The bPlugins plugins the Our Plugins page lists, bundled so the page requests nothing from
 * WordPress.org or anywhere else. Copied from the WordPress.org Plugin Directory on 10 Dec 2026:
 * name, short description, rating (0-100) and active installs; icons are SVG copies
 * of each plugin's directory icon.
 *
 * Copy of bpl-tools v2.3.1 Admin/OurPlugins/data.js without the plugins that are closed on
 * WordPress.org (b-slider, advanced-post-block, html5-audio-player, b-blocks).
 */
export const PLUGINS = [
	{
		slug: '3d-viewer',
		name: '3D Viewer',
		description: __('WooCommerce 3D product viewer and 3D model viewer with free AR. Rotate, zoom, place in room. GLB, glTF, OBJ, STL. Block, Elementor, shortcode.'),
		icon: icon3DViewer,
		rating: 94,
		activeInstalls: 9000
	},
	{
		slug: 'html5-video-player',
		name: 'HTML5 Video Player',
		description: __('Responsive HTML5 video player for WordPress. Embed MP4, WebM, OGG, YouTube & Vimeo with shortcodes or blocks – customizable, fast, SEO-friendly.'),
		icon: html5VideoPlayerIcon,
		rating: 92,
		activeInstalls: 20000
	},
	{
		slug: 'pdf-poster',
		name: 'PDF Poster',
		description: __('Embed PDF files in WordPress with a responsive PDF viewer, flipbook, shortcode and Gutenberg block, plus print, download and view analytics.'),
		icon: pdfPosterIcon,
		rating: 90,
		activeInstalls: 20000
	},
	{
		slug: 'advance-custom-html',
		name: 'Advance Custom HTML',
		description: __('Advance Custom HTML lets you write and display HTML, CSS, PHP, and other code snippets on WordPress with live preview and syntax highlighting.'),
		icon: advanceCustomHtmlIcon,
		rating: 50,
		activeInstalls: 10000
	},
	{
		slug: 'document-emberdder',
		name: 'Document Embedder',
		description: __('Embed PDF, Word, Excel & PowerPoint in WordPress. PDF viewer, 3D flipbook and document library with Gutenberg block & Elementor widget.'),
		icon: documentEmberdderIcon,
		rating: 98,
		activeInstalls: 9000
	},
	{
		slug: 'b-carousel-block',
		name: 'Carousel Block',
		description: __('Create responsive image and content carousels in Gutenberg. Captions, autoplay, effects, navigation – build elegant sliders with no code.'),
		icon: bCarouselBlockIcon,
		rating: 100,
		activeInstalls: 7000
	},
	{
		slug: 'embed-lottie-player',
		name: 'Embed Lottie Player',
		description: __('Lottie Player lets you embed any type of LottieFiles animations into WordPress Gutenberg blocks. Enhances your website with dynamic motion graphics.'),
		icon: embedLottiePlayerIcon,
		rating: 100,
		activeInstalls: 4000
	}
];
