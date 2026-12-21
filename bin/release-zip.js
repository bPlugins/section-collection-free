/**
 * One command for a release zip: every check, a clean build, then the zip.
 * (Same flow as Parallax Section's and Alert Box Block's bin/release-zip.js.)
 *
 *   1. Version check     section-collection.php / readme.txt / dashboard changelog agree (bin/check-version.js)
 *   2. JS lint           eslint src (warnings allowed, errors stop)
 *   3. PHP syntax        php -l on every shipped PHP file
 *   4. Clean build       build/ is deleted, then `npm run build` (Leaflet bundle + wp-scripts)
 *   5. Build check       required files and every registered block present, no remote
 *                        @import in CSS, no images from a bPlugins server, no Pro-lock CSS,
 *                        admin notices not hidden, every string has the text domain,
 *                        every *.asset.php has the ABSPATH guard
 *   6. Zip               bin/plugin-zip.sh: allowlist copy, secrets / remote media / CDN
 *                        checks, then manual-deployment/section-collection.zip
 *
 * Stops at the first failure, so a zip in manual-deployment/ always passed every step.
 *
 * PHP: uses $PHP_BIN, else `php` on PATH, else the newest PHP from Local
 * (Local by Flywheel). Without any PHP the syntax step is skipped with a warning.
 *
 * Usage: npm run zip
 */
const fs = require( 'fs' );
const os = require( 'os' );
const path = require( 'path' );
const { spawnSync } = require( 'child_process' );

const ROOT = path.join( __dirname, '..' );
const SLUG = 'section-collection';
const OUT_DIR = 'manual-deployment';

/* eslint-disable no-console */
const step = ( n, title ) => console.log( `\n── ${ n }/6  ${ title } ${ '─'.repeat( Math.max( 0, 50 - title.length ) ) }` );
const fail = ( msg ) => {
	console.error( `\n✖ ${ msg }\n✖ No zip was made.\n` );
	process.exit( 1 );
};
const run = ( cmd, args, label ) => {
	// npx / npm are .cmd files on Windows and need a shell; node itself must not
	// get one (its path, C:\Program Files\..., would split at the space).
	const useShell = 'win32' === process.platform && [ 'npx', 'npm' ].includes( cmd );
	const r = useShell
		? spawnSync( [ cmd, ...args ].join( ' ' ), { cwd: ROOT, stdio: 'inherit', shell: true } )
		: spawnSync( cmd, args, { cwd: ROOT, stdio: 'inherit' } );
	if ( 0 !== r.status ) {
		fail( `${ label } failed.` );
	}
};

// A failed run must not leave the last zip behind looking like a fresh one.
fs.rmSync( path.join( ROOT, OUT_DIR, `${ SLUG }.zip` ), { force: true } );

// ── 1. Version ──────────────────────────────────────────────────────────────
step( 1, 'Version check' );
run( process.execPath, [ path.join( __dirname, 'check-version.js' ) ], 'Version check' );

// ── 2. JS lint ──────────────────────────────────────────────────────────────
step( 2, 'JS lint' );
run( 'npx', [ 'eslint', 'src' ], 'ESLint' );
console.log( '✓ ESLint passed (no errors).' );

// ── 3. PHP syntax ───────────────────────────────────────────────────────────
step( 3, 'PHP syntax' );
const findPhp = () => {
	const ok = ( bin ) => bin && 0 === spawnSync( bin, [ '-v' ], { stdio: 'ignore' } ).status;
	if ( ok( process.env.PHP_BIN ) ) {
		return process.env.PHP_BIN;
	}
	if ( ok( 'php' ) ) {
		return 'php';
	}
	const local = path.join( os.homedir(), 'AppData', 'Roaming', 'Local', 'lightning-services' );
	if ( fs.existsSync( local ) ) {
		const found = fs.readdirSync( local )
			.filter( ( d ) => /^php-\d/.test( d ) )
			.sort( ( a, b ) => b.localeCompare( a, undefined, { numeric: true } ) )
			.map( ( d ) => path.join( local, d, 'bin', 'win64', 'php.exe' ) )
			.find( ok );
		if ( found ) {
			return found;
		}
	}
	return null;
};
const php = findPhp();
if ( ! php ) {
	console.warn( '⚠ No PHP found (set PHP_BIN to a php executable). PHP syntax check skipped.' );
} else {
	// Only the folders that ship (see SHIP in bin/plugin-zip.sh); build/ is checked after the build.
	const files = [ path.join( ROOT, 'section-collection.php' ) ];
	const walk = ( dir ) => {
		if ( ! fs.existsSync( dir ) ) {
			return;
		}
		for ( const e of fs.readdirSync( dir, { withFileTypes: true } ) ) {
			if ( e.name.startsWith( '.' ) || 'node_modules' === e.name ) {
				continue;
			}
			const p = path.join( dir, e.name );
			if ( e.isDirectory() ) {
				walk( p );
			} else if ( e.name.endsWith( '.php' ) ) {
				files.push( p );
			}
		}
	};
	[ 'includes', 'src', 'vendor' ].forEach( ( d ) => walk( path.join( ROOT, d ) ) );
	const bad = [];
	for ( const f of files ) {
		const r = spawnSync( php, [ '-l', f ], { encoding: 'utf8' } );
		if ( 0 !== r.status ) {
			bad.push( `${ path.relative( ROOT, f ) }\n    ${ ( r.stdout + r.stderr ).trim().split( '\n' )[ 0 ] }` );
		}
	}
	if ( bad.length ) {
		fail( `PHP syntax errors:\n  - ${ bad.join( '\n  - ' ) }` );
	}
	const ver = spawnSync( php, [ '-r', 'echo PHP_VERSION;' ], { encoding: 'utf8' } ).stdout;
	console.log( `✓ ${ files.length } PHP files OK (PHP ${ ver }).` );
}

// ── 4. Clean build ──────────────────────────────────────────────────────────
step( 4, 'Clean build' );
// Refresh the bundled Pricing / Feature Comparison data (keeps the saved copy if offline).
run( process.execPath, [ path.join( __dirname, 'product-data.js' ) ], 'Product data' );
fs.rmSync( path.join( ROOT, 'build' ), { recursive: true, force: true } );
run( 'npm', [ 'run', 'build' ], 'Build' );

// ── 5. Build check ──────────────────────────────────────────────────────────
step( 5, 'Build check' );
const BUILD = path.join( ROOT, 'build' );
const required = [
	'index.js', 'index.asset.php', 'index.css',
	'admin-dashboard.js', 'admin-dashboard.css', 'admin-submissions.js',
	'lead-quiz-section/index.js',
];
// Every block the plugin registers ($blocks in includes/Plugin.php; section-collection.php before 2.1.3) must have its block.json.
const pluginPhp = [ 'includes/Plugin.php', 'section-collection.php' ].filter( ( f ) => fs.existsSync( path.join( ROOT, f ) ) ).map( ( f ) => fs.readFileSync( path.join( ROOT, f ), 'utf8' ) ).join( '\n' );
const list = ( pluginPhp.match( /\$blocks\s*=\s*\[([^\]]+)\]/ ) || [] )[ 1 ] || '';
const blocks = [ ...list.matchAll( /['"]([\w-]+)['"]/g ) ].map( ( m ) => m[ 1 ] );
if ( ! blocks.length ) {
	fail( 'Could not read the $blocks list from includes/Plugin.php.' );
}
blocks.forEach( ( b ) => required.push( `${ b }/block.json` ) );
const missing = required.filter( ( f ) => ! fs.existsSync( path.join( BUILD, f ) ) );
if ( missing.length ) {
	fail( `Build is missing: ${ missing.join( ', ' ) }` );
}
const problems = [];
const ABSPATH_GUARD = "if ( ! defined( 'ABSPATH' ) ) { exit; }";
for ( const e of fs.readdirSync( BUILD, { withFileTypes: true, recursive: true } ) ) {
	if ( ! e.isFile() ) {
		continue;
	}
	const p = path.join( e.parentPath || e.path, e.name );
	const rel = path.relative( BUILD, p ).split( path.sep ).join( '/' );
	// WPORG-AUDIT item 14: GuardAssetPhp in webpack.config.js.
	if ( e.name.endsWith( '.asset.php' ) ) {
		if ( ! fs.readFileSync( p, 'utf8' ).includes( ABSPATH_GUARD ) ) {
			problems.push( `${ rel }: no ABSPATH guard` );
		}
		continue;
	}
	const isJs = e.name.endsWith( '.js' );
	const isCss = e.name.endsWith( '.css' );
	if ( ! isJs && ! isCss ) {
		continue;
	}
	const text = fs.readFileSync( p, 'utf8' );
	// wordpress.org: the plugin's pictures ship with it (assets/); none may load from a bPlugins server.
	if ( /https?:\/\/[^"'`\s)]*bplugins\.com\/[^"'`\s)]*\.(png|jpe?g|gif|webp|svg)\b/i.test( text ) ) {
		problems.push( `${ rel }: loads an image from a bPlugins server (ship it in assets/ instead)` );
	}
	if ( isCss ) {
		// No remote @import at all: admin CSS is cleaned in webpack.config.js, block
		// CSS uses the bundled fonts in assets/fonts (WPORG-AUDIT items 11 and 20).
		if ( /@import\s+(url\()?\s*['"]?(https?:)?\/\//i.test( text ) ) {
			problems.push( `${ rel }: imports a remote stylesheet (Google Fonts, ...)` );
		}
		// No font or stylesheet from Google's servers in any form, e.g. an @font-face
		// src url() pointing at fonts.gstatic.com (WP.org REM-1).
		if ( /fonts\.(gstatic|googleapis)\.com/i.test( text ) ) {
			problems.push( `${ rel }: loads a font from Google's servers (use assets/fonts instead)` );
		}
		// Pro-lock styling (see PRO_LOCK_SELECTOR in webpack.config.js) must not ship.
		if ( /\.(labelPro|labelProActive|bplProIdentifier|bPlProBadge)\b|\.bPlNotice\.premium\b/.test( text ) ) {
			problems.push( `${ rel }: contains Pro-lock CSS (.labelPro, .bPlNotice.premium, ...)` );
		}
		// The dashboard must not hide other plugins' or core admin notices (WPORG-AUDIT item 8).
		const hides = [];
		require( 'postcss' ).parse( text ).walkRules( ( rule ) => {
			rule.selectors.filter( ( s ) => /^(\.notice|\.fs-notice|\.fs-has-title|\.fs_notice_board|div\.fs-notice\.(promotion|success|updated))$/.test( s.trim() ) ).forEach( ( s ) => hides.push( s ) );
		} );
		if ( hides.length ) {
			problems.push( `${ rel }: has rules for all admin notices (${ [ ...new Set( hides ) ].join( ', ' ) })` );
		}
	}
	if ( isJs ) {
		// Every translatable string needs the text domain (build-tools/add-text-domain-loader.js,
		// WPORG-AUDIT item 13). In the minified build a call without one reads (0,x.__)("Text").
		const str = '"(?:[^"\\\\]|\\\\.)*"';
		const bare = ( text.match( new RegExp( `\\.__\\)\\(${ str }\\)`, 'g' ) ) || [] ).length;
		if ( bare ) {
			problems.push( `${ rel }: ${ bare } translation call(s) without the ${ SLUG } text domain` );
		}
		// No isPremium check here (unlike Parallax): the free Ticker block passes
		// isPremium={true} to bpl-tools/Advanced on purpose, so the word stays in index.js.
	}
}
if ( problems.length ) {
	fail( `Build check failed:\n  - ${ problems.join( '\n  - ' ) }` );
}
console.log( `✓ Build complete (${ blocks.length } blocks), no remote imports, no bPlugins images, no Pro-lock CSS, admin notices not hidden, every string has the text domain, every .asset.php guarded.` );

// ── 6. Zip ──────────────────────────────────────────────────────────────────
step( 6, 'Zip' );
run( 'bash', [ path.join( 'bin', 'plugin-zip.sh' ) ], 'Zip' );
console.log( '\n✓ All checks passed.\n' );
