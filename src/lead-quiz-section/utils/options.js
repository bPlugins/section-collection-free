import { __ } from '@wordpress/i18n';

export const generalStyleTabs = [
	{ name: 'general', title: __( 'General', 'section-collection' ) },
	{ name: 'style', title: __( 'Style', 'section-collection' ) },
];

export const themeStyleOptions = [
	{ label: __( 'Style 1 – Centered Card (SaaS default)', 'section-collection' ), value: 'style-1' },
	{ label: __( 'Style 2 – Split Panel with Illustration', 'section-collection' ), value: 'style-2' },
	{ label: __( 'Style 3 – Full-Width Numbered Steps', 'section-collection' ), value: 'style-3' },
	{ label: __( 'Style 4 – Dark Mode Glow Card', 'section-collection' ), value: 'style-4' },
	{ label: __( 'Style 5 – Inline Conversational Pills', 'section-collection' ), value: 'style-5' },
];

export const contentAlignOptions = [
	{ label: __( 'Center', 'section-collection' ), value: 'center' },
	{ label: __( 'Left', 'section-collection' ), value: 'left' },
];

export const inputTypeOptions = [
	{ label: __( 'Button Grid', 'section-collection' ), value: 'button' },
	{ label: __( 'Radio List', 'section-collection' ), value: 'radio' },
];

export const accentColorOptions = [
	{ name: __( 'Indigo',  'section-collection' ), color: '#6366f1' },
	{ name: __( 'Violet',  'section-collection' ), color: '#8b5cf6' },
	{ name: __( 'Blue',    'section-collection' ), color: '#3b82f6' },
	{ name: __( 'Cyan',    'section-collection' ), color: '#06b6d4' },
	{ name: __( 'Emerald', 'section-collection' ), color: '#10b981' },
	{ name: __( 'Amber',   'section-collection' ), color: '#f59e0b' },
	{ name: __( 'Rose',    'section-collection' ), color: '#f43f5e' },
	{ name: __( 'Pink',    'section-collection' ), color: '#ec4899' },
	{ name: __( 'Slate',   'section-collection' ), color: '#64748b' },
];

export const resultIconOptions = [
	{ label: __( '— None —', 'section-collection' ), value: '' },
	{ label: __( 'Rocket', 'section-collection' ), value: 'rocket' },
	{ label: __( 'Star', 'section-collection' ), value: 'star' },
	{ label: __( 'Briefcase', 'section-collection' ), value: 'briefcase' },
	{ label: __( 'Building', 'section-collection' ), value: 'building' },
	{ label: __( 'Shield', 'section-collection' ), value: 'shield' },
	{ label: __( 'Zap', 'section-collection' ), value: 'zap' },
	{ label: __( 'Check', 'section-collection' ), value: 'check' },
	{ label: __( 'Globe', 'section-collection' ), value: 'globe' },
	{ label: __( 'Users', 'section-collection' ), value: 'users' },
];
