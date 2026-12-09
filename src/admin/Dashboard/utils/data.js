import { changeLog } from './changeLog';
import { gsIcons } from '../../Components/GettingStartedTabs';

const slug = 'section-collection';

export const pricingPage = `${location.origin}/wp-admin/admin.php?page=section-collection#/pricing`;

export const dashboardInfo = (info) => {
	const { version } = info;

	return {
		name: 'Section Collection',
		displayName: 'Section Collection - Ready-Made Gutenberg Section Blocks',
		description:
			'Section Collection is a versatile library of essential, ready-made section blocks for the WordPress block editor — heroes, pricing, testimonials, FAQs, teams and more — to craft impactful, engaging, user-centric pages without code.',
		slug,
		version,
		info,
		displayOurPlugins: true,
		tagline:
			'Build beautiful pages faster with 70+ ready-made, fully responsive Gutenberg sections, and growing — no code required.',
		layoutsLabel: 'Popular Sections',
		layouts: ['Hero', 'Pricing', 'Testimonials', 'FAQ', 'Team', 'Counter', 'Timeline'],
		gettingStartedTabs: [
			{
				key: 'gutenberg',
				label: 'Gutenberg',
				icon: gsIcons.gutenberg,
				steps: [
					{ num: 1, title: 'Open the Block Editor', body: 'Edit any post or page where you want to add a section.' },
					{ num: 2, title: 'Insert a Section', body: 'Click <strong>+</strong> (Add block), search for the section name (e.g. <code>Hero</code>, <code>Pricing</code>), and insert it.' },
					{ num: 3, title: 'Customize Inline', body: 'Tune content and styling from the sidebar — every change previews live in the editor.' },
				],
			},
			{
				key: 'template-library',
				label: 'Template Library',
				icon: gsIcons.shortcode,
				steps: [
					{ num: 1, title: 'Open the Template Library', body: 'In the editor toolbar, click the <strong>Template Library</strong> button to browse ready-made templates.' },
					{ num: 2, title: 'Preview &amp; Import', body: 'Preview any full-page or section template, then click <strong>Import</strong> to drop it into your page.' },
					{ num: 3, title: 'Make It Yours', body: 'Swap the placeholder text and images for your own content — every section stays fully editable.' },
				],
			},
			{
				key: 'patterns',
				label: 'Patterns',
				icon: gsIcons.theme,
				steps: [
					{ num: 1, title: 'Open the Inserter', body: 'In the editor, click <strong>+</strong> and switch to the <strong>Patterns</strong> tab.' },
					{ num: 2, title: 'Pick a Section Pattern', body: 'Browse the Section Collection pattern category and choose a ready-made layout.' },
					{ num: 3, title: 'Insert & Edit', body: 'Click to insert the pattern, then replace the placeholder content with your own.' },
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
			videoCaption: 'Watch the intro · 2:32',
		},
		pages: {
			org: `https://wordpress.org/plugins/${slug}/`,
			landing: `https://bplugins.com/products/${slug}/`,
			docs: `https://bplugins.com/docs/${slug}/`,
			pricing: `https://bplugins.com/products/${slug}/#pricing`,
		},
		freemius: {
			product_id: '32173',
			plan_id: '52795',
			public_key: 'pk_face61a1423f9128eaeb000f0b809',
		},
		changelogs: changeLog,
		proFeatures: [
			'Premium section blocks added regularly.',
			'Advanced layout, animation and styling controls.',
			'Pro patterns and full-page templates.',
			'Priority email support.',
			'Regular updates and new sections.',
		],
		startButton: {
			label: 'Start Now',
			url: `wp-admin/post-new.php?post_type=page`,
		},
	};
};

export const demoInfo = {
	allInOneLabel: 'See All Demos',
	allInOneLink: 'https://sectionswp.com',
	demos: [
		{
			title: 'Hero & Call To Action',
			children: [
				{ icon: '', title: 'Hero Section', url: 'https://sectionswp.com/demo/hero-section' },
				{ icon: '', title: 'Call to Action', url: 'https://sectionswp.com/demo/call-to-actions-theme-1' },
				{ icon: '', title: 'Floating CTA Section', url: 'https://sectionswp.com/demo/floating-cta-section' },
				{ icon: '', title: 'Announcement Bar Section', url: 'https://sectionswp.com/demo/announcement-bar-section' },
			],
		},
		{
			title: 'Features & Services',
			children: [
				{ icon: '', title: 'Feature Details Section', url: 'https://sectionswp.com/demo/feature-details' },
				{ icon: '', title: 'Flip Box Section', url: 'https://sectionswp.com/demo/flip-box-section' },
				{ icon: '', title: 'Feature Overview Section', url: 'https://sectionswp.com/demo/feature-overview-section' },
				{ icon: '', title: 'Info Grid Section', url: 'https://sectionswp.com/demo/info-grid-section' },
				{ icon: '', title: 'Info List Section', url: 'https://sectionswp.com/demo/info-list-section-theme-1' },
				{ icon: '', title: 'Service Section', url: 'https://sectionswp.com/demo/service-section' },
				{ icon: '', title: 'Tabbed Feature Showcase Section', url: 'https://sectionswp.com/demo/tabbed-feature-showcase-section' },
				{ icon: '', title: 'How It Works Section', url: 'https://sectionswp.com/demo/how-it-works-section' },
				{ icon: '', title: 'Mission And Vision', url: 'https://sectionswp.com/demo/mission-and-vision-section' },
			],
		},
		{
			title: 'Social Proof',
			children: [
				{ icon: '', title: 'Testimonials Section', url: 'https://sectionswp.com/demo/testimonials-section-theme-1' },
				{ icon: '', title: 'Carousel Testimonial Section', url: 'https://sectionswp.com/demo/carousel-testimonial-section' },
				{ icon: '', title: 'Social Proof Wall Section', url: 'https://sectionswp.com/demo/social-proof-wall-section' },
				{ icon: '', title: 'Awards & Recognition Section', url: 'https://sectionswp.com/demo/awards-recognition-section' },
				{ icon: '', title: 'Press / Media Mentions Section', url: 'https://sectionswp.com/demo/press-media-mentions-section/' },
				{ icon: '', title: 'Brand Sponsor Section', url: 'https://sectionswp.com/demo/brand-sponsor-section' },
				{ icon: '', title: 'Recommendation Section', url: 'https://sectionswp.com/demo/recommendation-section' },
			],
		},
		{
			title: 'Team & Careers',
			children: [
				{ icon: '', title: 'Team Section', url: 'https://sectionswp.com/demo/team-section-theme-1' },
				{ icon: '', title: 'Orbiting Team Section', url: 'https://sectionswp.com/demo/orbiting-team-section' },
				{ icon: '', title: 'Open Positions Section', url: 'https://sectionswp.com/demo/open-positions-section' },
			],
		},
		{
			title: 'Pricing',
			children: [
				{ icon: '', title: 'Pricing Table Section', url: 'https://sectionswp.com/demo/pricing-table-section-theme-1' },
				{ icon: '', title: 'Pricing Toggle Section', url: 'https://sectionswp.com/demo/pricing-toggle-section' },
				{ icon: '', title: 'Money Back Guarantee Card Section', url: 'https://sectionswp.com/demo/money-back-guarantee-card-theme-1' },
			],
		},
		{
			title: 'Content & Media',
			children: [
				{ icon: '', title: 'About Us Section', url: 'https://sectionswp.com/demo/about-us-section-theme-1' },
				{ icon: '', title: 'Ticker Section', url: 'https://sectionswp.com/demo/ticker-section-theme-1' },
				{ icon: '', title: 'Timeline Section', url: 'https://sectionswp.com/demo/timeline-section' },
				{ icon: '', title: 'Multi Tab Timeline Section', url: 'https://sectionswp.com/demo/132/' },
				{ icon: '', title: 'Slider Section', url: 'https://sectionswp.com/demo/102' },
				{ icon: '', title: 'Masonry Image Carousel', url: 'https://sectionswp.com/demo/masonry-image-carousel' },
				{ icon: '', title: 'Image Comparison Section', url: 'https://sectionswp.com/demo/image-comparison-section' },
				{ icon: '', title: 'Video Showcase Section', url: 'https://sectionswp.com/demo/video-showcase-section' },
				{ icon: '', title: 'Storytelling Section', url: 'https://sectionswp.com/demo/storytelling-section' },
				{ icon: '', title: 'Fancy Image Box Section', url: 'https://sectionswp.com/demo/fancy-image-box-section' },
				{ icon: '', title: 'Floating Image Section', url: 'https://sectionswp.com/demo/floating-image-section' },
				{ icon: '', title: 'Filterable Showcase Section', url: 'https://sectionswp.com/demo/filterable-showcase-section' },
				{ icon: '', title: 'Project Portfolio Section', url: 'https://sectionswp.com/demo/project-portfolio-section' },
				{ icon: '', title: 'Food & Restaurant Menu Section', url: 'https://sectionswp.com/demo/food-restaurant-menu-section' },
			],
		},
		{
			title: 'FAQ & Resources',
			children: [
				{ icon: '', title: 'FAQ Section', url: 'https://sectionswp.com/demo/faq-section-theme-1' },
				{ icon: '', title: 'FAQ Section (including search & filter)', url: 'https://sectionswp.com/demo/faq-with-search-filter' },
				{ icon: '', title: 'Resource Download Section', url: 'https://sectionswp.com/demo/resource-download-section' },
				{ icon: '', title: 'Snippet Copy Section', url: 'https://sectionswp.com/demo/snippet-copy-section' },
			],
		},
		{
			title: 'Interactive & Data',
			children: [
				{ icon: '', title: 'Counter Section', url: 'https://sectionswp.com/demo/counter-sectoin' },
				{ icon: '', title: 'Chart Section', url: 'https://sectionswp.com/demo/chart-section' },
				{ icon: '', title: 'Progress Section', url: 'https://sectionswp.com/demo/progress-section' },
				{ icon: '', title: 'ROI / Savings Calculator Section', url: 'https://sectionswp.com/demo/roi-savings-calculator-section' },
				{ icon: '', title: 'Lead Quiz Section', url: 'https://sectionswp.com/demo/lead-quiz-section' },
				{ icon: '', title: 'Map Section', url: 'https://sectionswp.com/demo/map-section' },
				{ icon: '', title: 'Schedule Section', url: 'https://sectionswp.com/demo/schedule-section' },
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
		label: 'Buy Now ➜',
	},
	featured: {
		selected: 3,
	},
};
