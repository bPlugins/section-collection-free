/**
 * Freemius deploy.
 *
 * Uploads `manual-deployment/section-collection.zip` to Freemius as a new version of the
 * Section Collection product (id 32173). Run it with:
 *
 *     npm run deploy
 *
 * That builds the plugin, makes the deployable zip, then uploads it here.
 *
 * Credentials are read from environment variables or an UNTRACKED
 * `freemius-config.json` (copy `freemius-config.sample.json`). Never commit your
 * secret key.
 *
 *   FS_DEV_ID     / developer_id  — your Freemius developer ID (number)
 *   FS_SECRET_KEY / secret_key    — your Freemius API secret key (sk_…)  ← secret
 *   FS_PLUGIN_ID  / plugin_id     — defaults to 32173 (Section Collection)
 *   FS_PUBLIC_KEY / public_key    — defaults to the Section Collection public key
 */
const gulp = require( 'gulp' );
const fs = require( 'fs' );
const path = require( 'path' );
const needle = require( 'needle' );
const cryptojs = require( 'crypto-js' );

const cfgPath = path.join( __dirname, 'freemius-config.json' );
const cfg = fs.existsSync( cfgPath ) ? JSON.parse( fs.readFileSync( cfgPath, 'utf8' ) ) : {};

const developer_id = parseInt( process.env.FS_DEV_ID || cfg.developer_id, 10 );
const secret_key = process.env.FS_SECRET_KEY || cfg.secret_key || '';
const plugin_id = parseInt( process.env.FS_PLUGIN_ID || cfg.plugin_id || 32173, 10 );
const public_key = process.env.FS_PUBLIC_KEY || cfg.public_key || 'pk_face61a1423f9128eaeb000f0b809';

const ZIP_NAME = 'section-collection.zip';
const ZIP_PATH = './manual-deployment/';

const add_contributor = false;

// Base64-URL encode (matches gulp-freemius-deploy: only strips '=' padding).
function base64UrlEncode( str ) {
	return Buffer.from( str ).toString( 'base64' ).replace( /=/g, '' );
}

/**
 * The actual Freemius upload, ported from gulp-freemius-deploy but rewritten to
 * RETURN A PROMISE. The original registered a Gulp-3-style task whose function
 * fired an async request without returning a stream/promise or calling `done`,
 * so Gulp 4 threw "Did you forget to signal async completion?" and could exit
 * before the upload finished. Returning a promise makes Gulp wait for the real
 * result and surface a correct exit code.
 */
gulp.task( 'freemius-deploy', function freemiusDeployTask() {
	return new Promise( ( resolve, reject ) => {
		if ( ! Number.isInteger( plugin_id ) ) {
			reject( new Error( 'Invalid plugin_id — set FS_PLUGIN_ID or freemius-config.json.' ) );
			return;
		}

		const resource_url = '/v1/developers/' + developer_id + '/plugins/' + plugin_id + '/tags.json';
		const boundary = '----' + new Date().getTime().toString( 16 );
		const content_md5 = '';
		const date = new Date().toUTCString();
		const string_to_sign = [
			'POST',
			content_md5,
			'multipart/form-data; boundary=' + boundary,
			date,
			resource_url,
		].join( '\n' );
		const hash = cryptojs.HmacSHA256( string_to_sign, secret_key );
		const auth = 'FS ' + developer_id + ':' + public_key + ':' + base64UrlEncode( hash.toString() );
		const buffer = fs.readFileSync( ZIP_PATH + ZIP_NAME );

		const data = {
			add_contributor,
			file: {
				buffer,
				filename: ZIP_NAME,
				content_type: 'application/zip',
			},
		};
		const options = {
			multipart: true,
			boundary,
			headers: {
				'Content-MD5': content_md5,
				Date: date,
				Authorization: auth,
			},
		};

		needle.post( 'https://api.freemius.com' + resource_url, data, options, ( error, response, body ) => {
			if ( error ) {
				// eslint-disable-next-line no-console
				console.log( '\x1b[31m%s\x1b[0m', 'Error deploying to Freemius.' );
				reject( error );
				return;
			}

			if ( body && typeof body === 'object' && typeof body.error !== 'undefined' ) {
				// eslint-disable-next-line no-console
				console.log( '\x1b[31m%s\x1b[0m', 'Error: ' + body.error.message );
				reject( new Error( body.error.message ) );
				return;
			}

			if ( body && typeof body === 'object' && body.version ) {
				// eslint-disable-next-line no-console
				console.log(
					'\x1b[32m%s\x1b[0m',
					'Successfully deployed v' + body.version + ' to Freemius. Go release it: ' +
						'https://dashboard.freemius.com/#!/live/plugins/' + plugin_id + '/deployment/'
				);
				resolve();
				return;
			}

			// eslint-disable-next-line no-console
			console.log( '\x1b[33m%s\x1b[0m', 'Unexpected Freemius response — try again in a minute.' );
			reject( new Error( 'Unexpected Freemius response: ' + JSON.stringify( body ) ) );
		} );
	} );
} );

// `gulp deploy` = preflight checks, then upload.
gulp.task(
	'deploy',
	gulp.series( function preflight( done ) {
		const missing = [];
		if ( ! Number.isInteger( developer_id ) ) {
			missing.push( 'developer_id (set FS_DEV_ID or freemius-config.json)' );
		}
		if ( ! secret_key ) {
			missing.push( 'secret_key (set FS_SECRET_KEY or freemius-config.json)' );
		}
		if ( missing.length ) {
			// eslint-disable-next-line no-console
			console.error(
				'\n✖ Cannot deploy — missing Freemius credentials:\n  - ' +
					missing.join( '\n  - ' ) +
					'\n\nCopy freemius-config.sample.json → freemius-config.json and fill it in,\n' +
					'or export FS_DEV_ID and FS_SECRET_KEY.\n'
			);
			process.exit( 1 );
		}

		if ( ! fs.existsSync( path.join( __dirname, 'manual-deployment', ZIP_NAME ) ) ) {
			// eslint-disable-next-line no-console
			console.error( '\n✖ ' + ZIP_PATH + ZIP_NAME + ' not found. Run `npm run pluginzip` first.\n' );
			process.exit( 1 );
		}

		// eslint-disable-next-line no-console
		console.log( '↑ Uploading ' + ZIP_NAME + ' to Freemius (plugin ' + plugin_id + ')…' );
		done();
	}, 'freemius-deploy' )
);
