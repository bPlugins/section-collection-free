import { __ } from '@wordpress/i18n';

export const generalStyleTabs = [
	{ name: 'general', title: __( 'General', 'section-collection' ) },
	{ name: 'style', title: __( 'Style', 'section-collection' ) },
];

export const themeStyleOptions = [
	{ label: __( 'Style 1 – Horizontal Cards with Connector Line (SaaS default)', 'section-collection' ), value: 'style-1' },
	{ label: __( 'Style 2 – Alternating Zigzag Split (editorial / agency)', 'section-collection' ), value: 'style-2' },
	{ label: __( 'Style 3 – Dark Glassmorphism Cards (tech dark-mode preset)', 'section-collection' ), value: 'style-3' },
	{ label: __( 'Style 4 – Numbered Icon Grid Minimal (5–6 step processes)', 'section-collection' ), value: 'style-4' },
	{ label: __( 'Style 5 – Vertical Timeline with Screenshot Previews (onboarding)', 'section-collection' ), value: 'style-5' },
];

export const contentAlignOptions = [
	{ label: __( 'Center', 'section-collection' ), value: 'center' },
	{ label: __( 'Left', 'section-collection' ), value: 'left' },
];

export const stepNumberStyleOptions = [
	{ label: __( 'Filled Circle', 'section-collection' ), value: 'filled' },
	{ label: __( 'Outlined Circle', 'section-collection' ), value: 'outlined' },
	{ label: __( 'Square', 'section-collection' ), value: 'square' },
	{ label: __( 'Text Only', 'section-collection' ), value: 'text' },
];

export const connectorStyleOptions = [
	{ label: __( 'Solid Line', 'section-collection' ), value: 'solid' },
	{ label: __( 'Dashed Line', 'section-collection' ), value: 'dashed' },
	{ label: __( 'Dotted Line', 'section-collection' ), value: 'dotted' },
];

export const iconOptions = [
	{ label: __( '— None —', 'section-collection' ), value: '' },
	{ label: __( 'Bolt / Lightning', 'section-collection' ), value: 'bolt' },
	{ label: __( 'Rocket', 'section-collection' ), value: 'rocket' },
	{ label: __( 'Layers / Stack', 'section-collection' ), value: 'layers' },
	{ label: __( 'Check Circle', 'section-collection' ), value: 'check' },
	{ label: __( 'Arrow Right', 'section-collection' ), value: 'arrow-right' },
	{ label: __( 'Star', 'section-collection' ), value: 'star' },
	{ label: __( 'Shield', 'section-collection' ), value: 'shield' },
	{ label: __( 'Globe', 'section-collection' ), value: 'globe' },
	{ label: __( 'Users / Team', 'section-collection' ), value: 'users' },
	{ label: __( 'Clock / Time', 'section-collection' ), value: 'clock' },
	{ label: __( 'Play', 'section-collection' ), value: 'play' },
	{ label: __( 'Code / Developer', 'section-collection' ), value: 'code' },
	{ label: __( 'CPU / Performance', 'section-collection' ), value: 'cpu' },
	{ label: __( 'Lock / Security', 'section-collection' ), value: 'lock' },
	{ label: __( 'Chart / Analytics', 'section-collection' ), value: 'chart' },
	{ label: __( 'Zap', 'section-collection' ), value: 'zap' },
];
