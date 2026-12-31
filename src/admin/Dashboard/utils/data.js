import { __ } from '@wordpress/i18n';
import { changeLog } from './changeLog';
import { cleanHtml } from '../../../utils/security';
import { gsIcons } from '../../Components/GettingStartedTabs';

const slug = 'section-collection';

export const dashboardInfo = (info) => {
	const { version, newPageUrl } = info;

	return {
		name: 'Section Collection',
		displayName: 'Section Collection - Ready-Made Gutenberg Section Blocks',
		description:
			__( 'Section Collection is a versatile library of essential, ready-made section blocks for the WordPress block editor — heroes, pricing, testimonials, FAQs, teams and more — to craft impactful, engaging, user-centric pages without code.', 'section-collection' ),
		slug,
		version,
		info,
		displayOurPlugins: true,
		tagline:
			__( 'Build beautiful pages faster with 60+ ready-made, fully responsive Gutenberg sections, and growing — no code required.', 'section-collection' ),
		layoutsLabel: __( 'Popular Sections', 'section-collection' ),
		layouts: [__( 'Hero', 'section-collection' ), __( 'Pricing', 'section-collection' ), __( 'Testimonials', 'section-collection' ), __( 'FAQ', 'section-collection' ), __( 'Team', 'section-collection' ), __( 'Counter', 'section-collection' ), __( 'Timeline', 'section-collection' )],
		gettingStartedTabs: [
			{
				key: 'gutenberg',
				label: __( 'Gutenberg', 'section-collection' ),
				icon: gsIcons.gutenberg,
				steps: [
					{ num: 1, title: __( 'Open the Block Editor', 'section-collection' ), body: __( 'Edit any post or page where you want to add a section.', 'section-collection' ) },
					{ num: 2, title: __( 'Insert a Section', 'section-collection' ), body: __( 'Click <strong>+</strong> (Add block), search for the section name (e.g. <code>Hero</code>, <code>Pricing</code>), and insert it.', 'section-collection' ) },
					{ num: 3, title: __( 'Customize Inline', 'section-collection' ), body: __( 'Tune content and styling from the sidebar — every change previews live in the editor.', 'section-collection' ) },
				],
			},
		],
		media: {
			logo: `${info?.dirUrl || ''}assets/logo.svg`,
			// Intro film: a local poster (no request to YouTube until the user clicks play), then the video in a modal.
			banner: `${info?.dirUrl || ''}assets/welcome-video.jpg`,
			thumbnail: `${info?.dirUrl || ''}assets/welcome-video.jpg`,
			video: 'https://youtu.be/hYAPbj4sXxY',
			isYoutube: true,
			videoCaption: __( 'Watch the intro · 2:32', 'section-collection' ),
		},
		pages: {
			org: `https://wordpress.org/plugins/${slug}/`,
			landing: 'https://sectionswp.com/',
			docs: 'https://sectionswp.com/docs/',
			pricing: 'https://sectionswp.com/#pricing',
		},
		freemius: {
			product_id: '32173',
			plan_id: '52795',
			public_key: 'pk_face61a1423f9128eaeb000f0b809',
		},
		// The card prints each line as HTML (<strong> labels), so translated lines are cleaned first.
		changelogs: changeLog.map( ( entry ) => ( { ...entry, list: entry.list.map( cleanHtml ) } ) ),
		proFeatures: [
			__( 'Premium section blocks added regularly.', 'section-collection' ),
			__( '19 premium interactive sections (scroll, video and game effects).', 'section-collection' ),
			__( 'A Template Library with ready-made page and section templates.', 'section-collection' ),
			__( 'Priority email support.', 'section-collection' ),
		],
		startButton: {
			label: __( 'Start Now', 'section-collection' ),
			// Built by WordPress (admin_url) in includes/Dashboard.php: right on sub-directory installs and multisite.
			url: newPageUrl,
		},
	};
};

export const demoInfo = {
	allInOneLabel: __( 'See All Demos', 'section-collection' ),
	allInOneLink: 'https://sectionswp.com',
	demos: [
		{
			title: __( 'Hero & Call To Action', 'section-collection' ),
			children: [
				{ icon: '', title: __( 'Hero Section', 'section-collection' ), url: 'https://sectionswp.com/demo/hero-section' },
				{ icon: '', title: __( 'Call to Action', 'section-collection' ), url: 'https://sectionswp.com/demo/call-to-actions-theme-1' },
				{ icon: '', title: __( 'Floating CTA Section', 'section-collection' ), url: 'https://sectionswp.com/demo/floating-cta-section' },
				{ icon: '', title: __( 'Announcement Bar Section', 'section-collection' ), url: 'https://sectionswp.com/demo/announcement-bar-section' },
			],
		},
		{
			title: __( 'Features & Services', 'section-collection' ),
			children: [
				{ icon: '', title: __( 'Feature Details Section', 'section-collection' ), url: 'https://sectionswp.com/demo/feature-details' },
				{ icon: '', title: __( 'Flip Box Section', 'section-collection' ), url: 'https://sectionswp.com/demo/flip-box-section' },
				{ icon: '', title: __( 'Feature Overview Section', 'section-collection' ), url: 'https://sectionswp.com/demo/feature-overview-section' },
				{ icon: '', title: __( 'Info Grid Section', 'section-collection' ), url: 'https://sectionswp.com/demo/info-grid-section' },
				{ icon: '', title: __( 'Info List Section', 'section-collection' ), url: 'https://sectionswp.com/demo/info-list-section-theme-1' },
				{ icon: '', title: __( 'Service Section', 'section-collection' ), url: 'https://sectionswp.com/demo/service-section' },
				{ icon: '', title: __( 'Tabbed Feature Showcase Section', 'section-collection' ), url: 'https://sectionswp.com/demo/tabbed-feature-showcase-section' },
				{ icon: '', title: __( 'How It Works Section', 'section-collection' ), url: 'https://sectionswp.com/demo/how-it-works-section' },
				{ icon: '', title: __( 'Mission And Vision', 'section-collection' ), url: 'https://sectionswp.com/demo/mission-and-vision-section' },
			],
		},
		{
			title: __( 'Social Proof', 'section-collection' ),
			children: [
				{ icon: '', title: __( 'Testimonials Section', 'section-collection' ), url: 'https://sectionswp.com/demo/testimonials-section-theme-1' },
				{ icon: '', title: __( 'Carousel Testimonial Section', 'section-collection' ), url: 'https://sectionswp.com/demo/carousel-testimonial-section' },
				{ icon: '', title: __( 'Social Proof Wall Section', 'section-collection' ), url: 'https://sectionswp.com/demo/social-proof-wall-section' },
				{ icon: '', title: __( 'Awards & Recognition Section', 'section-collection' ), url: 'https://sectionswp.com/demo/awards-recognition-section' },
				{ icon: '', title: __( 'Press / Media Mentions Section', 'section-collection' ), url: 'https://sectionswp.com/demo/press-media-mentions-section/' },
				{ icon: '', title: __( 'Brand Sponsor Section', 'section-collection' ), url: 'https://sectionswp.com/demo/brand-sponsor-section' },
				{ icon: '', title: __( 'Recommendation Section', 'section-collection' ), url: 'https://sectionswp.com/demo/recommendation-section' },
			],
		},
		{
			title: __( 'Team & Careers', 'section-collection' ),
			children: [
				{ icon: '', title: __( 'Team Section', 'section-collection' ), url: 'https://sectionswp.com/demo/team-section-theme-1' },
				{ icon: '', title: __( 'Orbiting Team Section', 'section-collection' ), url: 'https://sectionswp.com/demo/orbiting-team-section' },
				{ icon: '', title: __( 'Open Positions Section', 'section-collection' ), url: 'https://sectionswp.com/demo/open-positions-section' },
			],
		},
		{
			title: __( 'Pricing', 'section-collection' ),
			children: [
				{ icon: '', title: __( 'Pricing Table Section', 'section-collection' ), url: 'https://sectionswp.com/demo/pricing-table-section-theme-1' },
				{ icon: '', title: __( 'Pricing Toggle Section', 'section-collection' ), url: 'https://sectionswp.com/demo/pricing-toggle-section' },
				{ icon: '', title: __( 'Money Back Guarantee Card Section', 'section-collection' ), url: 'https://sectionswp.com/demo/money-back-guarantee-card-theme-1' },
			],
		},
		{
			title: __( 'Content & Media', 'section-collection' ),
			children: [
				{ icon: '', title: __( 'About Us Section', 'section-collection' ), url: 'https://sectionswp.com/demo/about-us-section-theme-1' },
				{ icon: '', title: __( 'Ticker Section', 'section-collection' ), url: 'https://sectionswp.com/demo/ticker-section-theme-1' },
				{ icon: '', title: __( 'Timeline Section', 'section-collection' ), url: 'https://sectionswp.com/demo/timeline-section' },
				{ icon: '', title: __( 'Multi Tab Timeline Section', 'section-collection' ), url: 'https://sectionswp.com/demo/132/' },
				{ icon: '', title: __( 'Slider Section', 'section-collection' ), url: 'https://sectionswp.com/demo/102' },
				{ icon: '', title: __( 'Masonry Image Carousel', 'section-collection' ), url: 'https://sectionswp.com/demo/masonry-image-carousel' },
				{ icon: '', title: __( 'Image Comparison Section', 'section-collection' ), url: 'https://sectionswp.com/demo/image-comparison-section' },
				{ icon: '', title: __( 'Video Showcase Section', 'section-collection' ), url: 'https://sectionswp.com/demo/video-showcase-section' },
				{ icon: '', title: __( 'Storytelling Section', 'section-collection' ), url: 'https://sectionswp.com/demo/storytelling-section' },
				{ icon: '', title: __( 'Fancy Image Box Section', 'section-collection' ), url: 'https://sectionswp.com/demo/fancy-image-box-section' },
				{ icon: '', title: __( 'Floating Image Section', 'section-collection' ), url: 'https://sectionswp.com/demo/floating-image-section' },
				{ icon: '', title: __( 'Filterable Showcase Section', 'section-collection' ), url: 'https://sectionswp.com/demo/filterable-showcase-section' },
				{ icon: '', title: __( 'Project Portfolio Section', 'section-collection' ), url: 'https://sectionswp.com/demo/project-portfolio-section' },
				{ icon: '', title: __( 'Food & Restaurant Menu Section', 'section-collection' ), url: 'https://sectionswp.com/demo/food-restaurant-menu-section' },
			],
		},
		{
			title: __( 'FAQ & Resources', 'section-collection' ),
			children: [
				{ icon: '', title: __( 'FAQ Section', 'section-collection' ), url: 'https://sectionswp.com/demo/faq-section-theme-1' },
				{ icon: '', title: __( 'FAQ Section (including search & filter)', 'section-collection' ), url: 'https://sectionswp.com/demo/faq-with-search-filter' },
				{ icon: '', title: __( 'Resource Download Section', 'section-collection' ), url: 'https://sectionswp.com/demo/resource-download-section' },
				{ icon: '', title: __( 'Snippet Copy Section', 'section-collection' ), url: 'https://sectionswp.com/demo/snippet-copy-section' },
			],
		},
		{
			title: __( 'Interactive & Data', 'section-collection' ),
			children: [
				{ icon: '', title: __( 'Counter Section', 'section-collection' ), url: 'https://sectionswp.com/demo/counter-sectoin' },
				{ icon: '', title: __( 'Chart Section', 'section-collection' ), url: 'https://sectionswp.com/demo/chart-section' },
				{ icon: '', title: __( 'Progress Section', 'section-collection' ), url: 'https://sectionswp.com/demo/progress-section' },
				{ icon: '', title: __( 'ROI / Savings Calculator Section', 'section-collection' ), url: 'https://sectionswp.com/demo/roi-savings-calculator-section' },
				{ icon: '', title: __( 'Lead Quiz Section', 'section-collection' ), url: 'https://sectionswp.com/demo/lead-quiz-section' },
				{ icon: '', title: __( 'Map Section', 'section-collection' ), url: 'https://sectionswp.com/demo/map-section' },
				{ icon: '', title: __( 'Schedule Section', 'section-collection' ), url: 'https://sectionswp.com/demo/schedule-section' },
			],
		},
	],
};

// Plugin folder URL from the dashboard's data-info (the script loads in the footer, after that element).
const dashboardDirUrl = ( () => {
	try {
		return JSON.parse( document.getElementById( 'sectionCollectionDashboard' )?.dataset?.info || '{}' ).dirUrl || '';
	} catch ( e ) {
		return '';
	}
} )();

export const pricingInfo = {
	// Bundled logo (wordpress.org: no images from other servers).
	logo: `${ dashboardDirUrl }assets/logo.svg`,
	pluginId: 32173,
	planId: 52795,
	licenses: [1, 3, null],
	button: {
		label: __( 'Buy Now', 'section-collection' ) + ' ➜',
	},
	featured: {
		selected: 3,
	},
};
