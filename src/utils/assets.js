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
