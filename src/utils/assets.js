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
// (includes/ReplacedAssets.php for every block). Static blocks are left out of the editor filter
// below (changing their attributes would make them invalid); they move to the new pictures through
// a deprecation instead (see masonry-image-carousel/deprecated.js).
export const REPLACED_ASSETS = {
	// 2.1.3: stock photos (Pexels, Unsplash, Lorem Picsum) replaced by CC0 photos from the
	// WordPress Photo Directory (wordpress.org: GPL-compatible images only). See assets/images/CREDITS.txt.
	'images/defaults/pexels-10047621.webp': 'images/defaults/cc0-orange-flower.webp',
	'images/defaults/pexels-10325024.webp': 'images/defaults/cc0-city-skyline.webp',
	'images/defaults/pexels-10717590.webp': 'images/defaults/cc0-rocky-coast.webp',
	'images/defaults/pexels-12779583.webp': 'images/defaults/cc0-forest-stream.webp',
	'images/defaults/pexels-12876446.webp': 'images/defaults/cc0-phone-in-hand.webp',
	'images/defaults/pexels-12902944.webp': 'images/defaults/cc0-laptop-screen.webp',
	'images/defaults/pexels-13061431.webp': 'images/defaults/cc0-grand-library.webp',
	'images/defaults/pexels-13620670.webp': 'images/defaults/cc0-sand-dunes.webp',
	'images/defaults/pexels-138903.webp': 'images/defaults/cc0-mountain-lake.webp',
	'images/defaults/pexels-14388759.webp': 'images/defaults/cc0-old-street.webp',
	'images/defaults/pexels-1449455.webp': 'images/defaults/cc0-city-lights-night.webp',
	'images/defaults/pexels-14553720.webp': 'images/defaults/cc0-code-monitor.webp',
	'images/defaults/pexels-15617534.webp': 'images/defaults/cc0-green-valley.webp',
	'images/defaults/pexels-285814.webp': 'images/defaults/cc0-laptop-website.webp',
	'images/defaults/pexels-326514.webp': 'images/defaults/cc0-laptop-dark.webp',
	'images/defaults/pexels-36633067.webp': 'images/defaults/cc0-milky-way.webp',
	'images/defaults/pexels-3850263.webp': 'images/defaults/cc0-phone-keyboard.webp',
	'images/defaults/pexels-6893890.webp': 'images/defaults/cc0-backlit-keyboard.webp',
	'images/defaults/pexels-6925033.webp': 'images/defaults/cc0-art-supplies.webp',
	'images/defaults/pexels-694424.webp': 'images/defaults/cc0-phone-red-case.webp',
	'images/defaults/pexels-7661590.webp': 'images/defaults/cc0-design-flatlay.webp',
	'images/defaults/pexels-8327684.webp': 'images/defaults/cc0-clock-face.webp',
	'images/defaults/pexels-brunxs-37779331-1-scaled.webp': 'images/defaults/cc0-tropical-pool.webp',
	'images/defaults/pexels-jorge-runnacles-320379648-13681633-scaled.webp': 'images/defaults/cc0-snowman.webp',
	'images/defaults/pexels-sergeispas-1151756-36295083-scaled.webp': 'images/defaults/cc0-blue-sky.webp',
	'images/defaults/picsum-400-250.webp': 'images/defaults/cc0-old-town-street.webp',
	'images/defaults/picsum-400-300-1.webp': 'images/defaults/cc0-bright-office.webp',
	'images/defaults/picsum-400-300.webp': 'images/defaults/cc0-red-classic-car.webp',
	'images/defaults/picsum-400-350.webp': 'images/defaults/cc0-coffee-cup.webp',
	'images/defaults/unsplash-photo-1500530855697-b586d89ba3.webp': 'images/defaults/cc0-desert-road.webp',
	'images/defaults/unsplash-photo-1501785888041-af3ef285b4.webp': 'images/defaults/cc0-turquoise-lake.webp',
	'images/defaults/unsplash-photo-1518779578993-ec3579fee3.webp': 'images/defaults/cc0-code-laptop.webp',
	'images/defaults/unsplash-photo-1521737604893-d14cc237f1.webp': 'images/defaults/cc0-office-building.webp',
	'images/defaults/unsplash-photo-1555066931-4365d14bab8c.webp': 'images/defaults/cc0-code-dark-laptop.webp',
	'images/defaults/unsplash-photo-1557838923-2985c318be48.webp': 'images/defaults/cc0-colorful-balls.webp',
	'images/defaults/unsplash-photo-1559027615-cd4628902d4a.webp': 'images/defaults/cc0-color-markers.webp',
	'images/defaults/unsplash-photo-1581291518633-83b4ebd1d8.webp': 'images/defaults/cc0-stationery.webp',
	'images/defaults/unsplash-premium-photo-1672116453118-59.webp': 'images/defaults/cc0-turquoise-lake.webp', // 2.1.1, Unsplash+ (About Us)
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

export const replaceOldAssets = ( value ) => {
	if ( typeof value === 'string' ) {
		const old = Object.keys( REPLACED_ASSETS ).find( ( path ) => value.endsWith( '/assets/' + path ) || value === ASSET_TOKEN + path );
		if ( ! old ) {
			return value;
		}
		return value.startsWith( ASSET_TOKEN ) ? ASSET_TOKEN + REPLACED_ASSETS[ old ] : assetUrl( REPLACED_ASSETS[ old ] );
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

/** Whether a value (deeply) still holds a replaced picture. */
export const hasOldAssets = ( value ) => {
	const json = JSON.stringify( value );
	return !! json && Object.keys( REPLACED_ASSETS ).some( ( path ) => json.includes( path ) );
};

// Static blocks: their saved HTML holds the picture address, so their attributes must not change
// here; a deprecation moves them to the new pictures (and the page is fixed in PHP meanwhile).
const STATIC_BLOCKS = [ 'bpsc/masonry-image-carousel' ];

addFilter( 'blocks.getBlockAttributes', 'bpsc/replaced-assets', ( attributes, blockType ) => {
	if ( STATIC_BLOCKS.includes( blockType?.name ) || ! hasOldAssets( attributes ) ) {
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
