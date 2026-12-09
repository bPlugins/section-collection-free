/**
 * Release preflight: the version must agree everywhere WordPress and users see it.
 * (Same idea as Parallax Section's bin/check-version.js.)
 *
 *   section-collection.php  " * Version: x.y.z"                     ← wordpress.org reads the release version here
 *   section-collection.php  define( 'BPSC_PLUGIN_VERSION', 'x.y.z' )  ← asset cache-busting, dashboard badge
 *   readme.txt              "Stable tag: x.y.z"                     ← wordpress.org
 *   readme.txt              "= x.y.z" changelog entry               ← every release is documented
 *   src/admin/Dashboard/utils/changeLog.js  newest entry = x.y.z     ← dashboard Welcome page changelog
 *
 * Exits non-zero with a list of mismatches.
 *
 * Usage: npm run check-version
 */
const fs = require( 'fs' );
const path = require( 'path' );

const root = path.join( __dirname, '..' );
const read = ( f ) => fs.readFileSync( path.join( root, f ), 'utf8' );

const plugin = read( 'section-collection.php' );
const readme = read( 'readme.txt' );
const changeLog = read( 'src/admin/Dashboard/utils/changeLog.js' );

const header = ( plugin.match( /^\s*\*\s*Version:\s*([\d.]+)/m ) || [] )[ 1 ];
const constant = ( plugin.match( /define\(\s*'BPSC_PLUGIN_VERSION'\s*,\s*'([\d.]+)'\s*\)/ ) || [] )[ 1 ];
const stable = ( readme.match( /^Stable tag:\s*([\d.]+)/m ) || [] )[ 1 ];
const dashboard = ( changeLog.match( /version:\s*['"]([\d.]+)/ ) || [] )[ 1 ];

const problems = [];
if ( ! header ) {
	problems.push( 'section-collection.php has no "Version:" header.' );
}
if ( constant !== header ) {
	problems.push( `BPSC_PLUGIN_VERSION is ${ constant || 'missing' }, plugin header is ${ header }.` );
}
if ( stable !== header ) {
	problems.push( `readme.txt Stable tag is ${ stable || 'missing' }, plugin header is ${ header }.` );
}
if ( header && ! new RegExp( `^=\\s*${ header.replace( /\./g, '\\.' ) }\\b`, 'm' ).test( readme ) ) {
	problems.push( `readme.txt has no "= ${ header } =" changelog entry.` );
}
if ( dashboard !== header ) {
	problems.push( `Dashboard changelog (src/admin/Dashboard/utils/changeLog.js) starts with ${ dashboard || 'nothing' }, plugin header is ${ header }.` );
}

if ( problems.length ) {
	// eslint-disable-next-line no-console
	console.error( '\n✖ Version check failed:\n  - ' + problems.join( '\n  - ' ) + '\n' );
	process.exit( 1 );
}

// eslint-disable-next-line no-console
console.log( `✓ Version ${ header } is consistent (plugin header, BPSC_PLUGIN_VERSION, Stable tag, readme changelog, dashboard changelog).` );
