/**
 * Stand-in for `react/jsx-runtime` (and `react/jsx-dev-runtime`).
 *
 * Some packages we bundle (e.g. @wordpress/icons 10.x) are compiled with the
 * automatic JSX runtime and import `react/jsx-runtime`. Our @wordpress/scripts
 * version does not load that from WordPress, so webpack used to bundle its own
 * copy of React's runtime (flagged by Plugin Check: "inlines react/jsx-runtime").
 * WordPress only ships a `react-jsx-runtime` script from 6.6, and this plugin
 * supports 6.2+, so instead we route those calls to WordPress's own React
 * through @wordpress/element (wp.element), which works on every version.
 */
import { createElement, Fragment } from '@wordpress/element';

export { Fragment };

export function jsx( type, props, key ) {
	return createElement(
		type,
		key === undefined ? props : { ...props, key }
	);
}

export const jsxs = jsx;
export const jsxDEV = jsx;
