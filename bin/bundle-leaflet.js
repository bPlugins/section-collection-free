#!/usr/bin/env node
/**
 * Downloads Leaflet 1.9.4 (JS + CSS + marker images) into assets/leaflet/.
 *
 * WordPress.org does NOT allow loading scripts/styles from a remote CDN, so
 * the map block ships Leaflet locally. Run this once before building/zipping:
 *
 *     npm run bundle:leaflet
 *
 * It uses only Node's built-in https module (no extra dependencies) and is
 * safe to re-run. The downloaded files are committed to the plugin so the
 * shipped zip contains them.
 */
const fs = require( 'fs' );
const path = require( 'path' );
const https = require( 'https' );

const VERSION = '1.9.4';
const BASE = `https://unpkg.com/leaflet@${ VERSION }/dist/`;
const OUT_DIR = path.join( __dirname, '..', 'assets', 'leaflet' );
const IMAGES_DIR = path.join( OUT_DIR, 'images' );

const FILES = [
	{ remote: 'leaflet.js', local: 'leaflet.js' },
	{ remote: 'leaflet.css', local: 'leaflet.css' },
	{ remote: 'images/marker-icon.png', local: 'images/marker-icon.png' },
	{ remote: 'images/marker-icon-2x.png', local: 'images/marker-icon-2x.png' },
	{ remote: 'images/marker-shadow.png', local: 'images/marker-shadow.png' },
	{ remote: 'images/layers.png', local: 'images/layers.png' },
	{ remote: 'images/layers-2x.png', local: 'images/layers-2x.png' },
];

function download( url, dest ) {
	return new Promise( ( resolve, reject ) => {
		https
			.get( url, ( res ) => {
				if ( res.statusCode >= 300 && res.statusCode < 400 && res.headers.location ) {
					return download( res.headers.location, dest ).then( resolve, reject );
				}
				if ( res.statusCode !== 200 ) {
					return reject( new Error( `${ url } -> HTTP ${ res.statusCode }` ) );
				}
				const file = fs.createWriteStream( dest );
				res.pipe( file );
				file.on( 'finish', () => file.close( resolve ) );
			} )
			.on( 'error', reject );
	} );
}

( async () => {
	fs.mkdirSync( IMAGES_DIR, { recursive: true } );
	for ( const f of FILES ) {
		const dest = path.join( OUT_DIR, f.local );
		fs.mkdirSync( path.dirname( dest ), { recursive: true } );
		process.stdout.write( `Downloading ${ f.remote } ... ` );
		await download( BASE + f.remote, dest );
		process.stdout.write( 'done\n' );
	}
	// Leaflet's CSS references images via url(images/...), which now resolve
	// relative to assets/leaflet/leaflet.css. No rewriting needed.
	console.log( '\nLeaflet ' + VERSION + ' bundled into assets/leaflet/.' );
} )().catch( ( err ) => {
	console.error( '\nFailed to bundle Leaflet:', err.message );
	process.exit( 1 );
} );
