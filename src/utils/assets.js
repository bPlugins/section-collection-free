/**
 * Bundled pictures (wordpress.org: no images loaded from other servers).
 *
 * Default and preset pictures ship in the plugin's `assets/` folder. Code that
 * can't call a function — block.json defaults, the `example` previews and the
 * JSON style presets — writes them as `bpsc-asset:<path inside assets/>`, for
 * example `bpsc-asset:images/defaults/team-member-2.webp`. They are turned into
 * real URLs:
 *   - in PHP by BPSCPlugin::versionBlockAssets() (block.json, server side), and
 *   - in the editor by the `blocks.registerBlockType` filter below and by
 *     resolveAssets() where a JSON preset file is imported.
 * The token is also replaced inside longer strings, because some presets hold
 * block markup as a JSON-encoded string.
 *
 * The assets base URL comes from PHP: window.bpscAssetsUrl (see
 * BPSCPlugin::enqueueAssets()), set before any block bundle runs.
 */
import { addFilter } from '@wordpress/hooks';

export const ASSET_TOKEN = 'bpsc-asset:';

const assetsBase = () => ( typeof window !== 'undefined' && window.bpscAssetsUrl ) || '';

/** URL of a file inside the plugin's assets/ folder, e.g. assetUrl( 'images/defaults/x.webp' ). */
export const assetUrl = ( path ) => assetsBase() + path;

/** Replace every `bpsc-asset:` token in a value (string, array or plain object, deeply). */
export const resolveAssets = ( value ) => {
	if ( typeof value === 'string' ) {
		return value.includes( ASSET_TOKEN ) ? value.split( ASSET_TOKEN ).join( assetsBase() ) : value;
	}
	if ( Array.isArray( value ) ) {
		return value.map( resolveAssets );
	}
	if ( value && typeof value === 'object' && Object.getPrototypeOf( value ) === Object.prototype ) {
		const out = {};
		Object.keys( value ).forEach( ( key ) => {
			out[ key ] = resolveAssets( value[ key ] );
		} );
		return out;
	}
	return value;
};

// Pictures removed from assets/ (e.g. for licence reasons): a saved attribute whose URL ends
// in the old path loads the replacement instead. The front end does the same in PHP
// (about-us/render.php). Only dynamic blocks use these, so no block validation is involved.
const REPLACED_ASSETS = {
	'images/defaults/unsplash-premium-photo-1672116453118-59.webp': 'images/defaults/unsplash-photo-1501785888041-af3ef285b4.webp', // 2.1.1, Unsplash+ (About Us)
	// 2.1.1, About Us style 4: pictures from a commercial HTML template, replaced by our own drawings.
	// The img/… keys are the addresses saved before 2.0.15 (https://pixellyo.com/nextai/html/assets/img/…).
	'img/mission-img-1.png': 'images/defaults/about-mission-art-1.webp',
	'img/mission-img-2.png': 'images/defaults/about-mission-art-2.webp',
	'img/mission-img-3.png': 'images/defaults/about-mission-art-3.webp',
	'img/mission-img-4.png': 'images/defaults/about-mission-art-4.webp',
	'images/defaults/mission-img-1-33e0a47a-3.webp': 'images/defaults/about-mission-art-1.webp',
	'images/defaults/mission-img-2-f0fd6777-3.webp': 'images/defaults/about-mission-art-2.webp',
	'images/defaults/mission-img-3-bde6cb09-3.webp': 'images/defaults/about-mission-art-3.webp',
	'images/defaults/mission-img-4-203a62d4-3.webp': 'images/defaults/about-mission-art-4.webp',
};

const replaceOldAssets = ( value ) => {
	if ( typeof value === 'string' ) {
		const old = Object.keys( REPLACED_ASSETS ).find( ( path ) => value.endsWith( '/assets/' + path ) );
		return old ? assetUrl( REPLACED_ASSETS[ old ] ) : value;
	}
	if ( Array.isArray( value ) ) {
		return value.map( replaceOldAssets );
	}
	if ( value && typeof value === 'object' && Object.getPrototypeOf( value ) === Object.prototype ) {
		const out = {};
		Object.keys( value ).forEach( ( key ) => {
			out[ key ] = replaceOldAssets( value[ key ] );
		} );
		return out;
	}
	return value;
};

addFilter( 'blocks.getBlockAttributes', 'bpsc/replaced-assets', ( attributes ) => {
	const json = JSON.stringify( attributes );
	if ( ! json || ! Object.keys( REPLACED_ASSETS ).some( ( path ) => json.includes( path ) ) ) {
		return attributes;
	}
	return replaceOldAssets( attributes );
} );

// Resolve tokens in every block's attribute defaults and inserter example
// before the block is registered. Blocks without tokens are left untouched.
addFilter( 'blocks.registerBlockType', 'bpsc/resolve-asset-urls', ( settings ) => {
	if ( ! JSON.stringify( [ settings.attributes, settings.example ] ).includes( ASSET_TOKEN ) ) {
		return settings;
	}
	return {
		...settings,
		attributes: resolveAssets( settings.attributes ),
		...( settings.example ? { example: resolveAssets( settings.example ) } : {} ),
	};
} );
