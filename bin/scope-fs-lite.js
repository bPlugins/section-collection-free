#!/usr/bin/env node
/**
 * Give this plugin its own private copy of the bPlugins freemius-lite SDK.
 *
 * Every bPlugins plugin ships freemius-lite with the same class, function,
 * constant, AJAX action and script names. PHP and WordPress keep only the
 * first one loaded, so on a site with several bPlugins plugins one plugin's
 * (possibly old) copy ran for all of them, and the shared `fs_init` AJAX
 * action saved one plugin's opt-in answer under another plugin. This script
 * renames everything shared with a plugin-specific prefix, so the copy only
 * ever serves this plugin.
 *
 * It also fixes the uninstall callback: older copies stored
 * ['FSActivate', '_uninstall_plugin'], a non-static method, which ends in a
 * fatal error when an opted-in site deletes the plugin.
 *
 * Usage (run on a fresh, unscoped SDK copy, e.g. after updating the SDK):
 *   node bin/scope-fs-lite.js <sdk dir> <prefix> <text domain>
 *   node bin/scope-fs-lite.js vendor/freemius-lite bpsc section-collection
 *
 * Then call <prefix>_fs_lite_dynamic_init() instead of fs_lite_dynamic_init()
 * in includes/fs-lite.php. The script stops with an error if a pattern it
 * expects is missing (for example, a new SDK version changed the code).
 */
'use strict';

const fs = require( 'fs' );
const path = require( 'path' );

const [ dir, prefix, domain ] = process.argv.slice( 2 );
if ( ! dir || ! /^[a-z][a-z0-9]*$/.test( prefix || '' ) || ! domain ) {
	console.error( 'Usage: node bin/scope-fs-lite.js <sdk dir> <prefix: lowercase letters/digits> <text domain>' );
	process.exit( 1 );
}
const P = prefix.toUpperCase();
const file = ( rel ) => path.join( dir, rel );
const read = ( rel ) => fs.readFileSync( file( rel ), 'utf8' );
const write = ( rel, s ) => fs.writeFileSync( file( rel ), s );

if ( read( 'inc/Base/FSActivate.php' ).includes( `class ${ P }_FSActivate` ) ) {
	console.error( `Already scoped with "${ prefix }". Run this on a fresh SDK copy.` );
	process.exit( 1 );
}

let total = 0;
// Replace and require at least `min` matches, so a changed SDK can't be half-scoped silently.
function sub( s, re, to, label, min = 1 ) {
	const n = ( s.match( re ) || [] ).length;
	if ( n < min ) {
		throw new Error( `expected ${ min }+ match(es) for ${ label }, found ${ n }` );
	}
	total += n;
	return s.replace( re, to );
}

// 1. PHP: classes, function, constants, AJAX action, script/style handles, JS handler name.
// File names (FS_Lite.php, ...) are left alone: the class names are matched only
// when not followed by ".php".
const phpFiles = [];
( function walk( d ) {
	for ( const e of fs.readdirSync( d, { withFileTypes: true } ) ) {
		const p = path.join( d, e.name );
		if ( e.isDirectory() ) walk( p );
		else if ( e.name.endsWith( '.php' ) ) phpFiles.push( path.relative( dir, p ) );
	}
} )( dir );

const PHP_RULES = [
	[ /\bBPluginsFSLite\b/g, `${ P }_BPluginsFSLite` ],
	[ /\bFSActivate\b(?!\.php)/g, `${ P }_FSActivate` ],
	[ /\bFS_Lite\b(?!\.php)/g, `${ P }_FS_Lite` ],
	[ /\bFreemius_Lite\b(?!\.php)/g, `${ P }_Freemius_Lite` ],
	[ /\bfs_lite_dynamic_init\b/g, `${ prefix }_fs_lite_dynamic_init` ],
	[ /\bFS_LITE_(SLUG|VERSION|DIR)\b/g, `${ P }_FS_LITE_$1` ],
	[ /'wp_ajax_fs_init'/g, `'wp_ajax_${ prefix }_fs_init'` ],
	[ /(["'])bsdk-(admin-notice|opt-in-style|opt-in)\1/g, `$1${ prefix }-bsdk-$2$1` ],
	[ /\bbsdkOptInFormHandler\b/g, `${ prefix }BsdkOptInFormHandler` ],
];
for ( const rel of phpFiles ) {
	let s = read( rel );
	for ( const [ re, to ] of PHP_RULES ) {
		total += ( s.match( re ) || [] ).length;
		s = s.replace( re, to );
	}
	write( rel, s );
}

// Every rule must have hit somewhere.
const all = phpFiles.map( read ).join( '\n' );
for ( const [ needle, label ] of [
	[ `class ${ P }_BPluginsFSLite`, 'BPluginsFSLite' ],
	[ `class ${ P }_FSActivate extends ${ P }_FS_Lite`, 'FSActivate / FS_Lite' ],
	[ `class ${ P }_Freemius_Lite`, 'Freemius_Lite' ],
	[ `function ${ prefix }_fs_lite_dynamic_init`, 'fs_lite_dynamic_init' ],
	[ `${ P }_FS_LITE_DIR`, 'FS_LITE_DIR' ],
	[ `'wp_ajax_${ prefix }_fs_init'`, 'wp_ajax_fs_init' ],
	[ `"${ prefix }-bsdk-opt-in"`, 'bsdk-opt-in handle' ],
	[ `"${ prefix }-bsdk-admin-notice"`, 'bsdk-admin-notice handle' ],
	[ `${ prefix }BsdkOptInFormHandler`, 'bsdkOptInFormHandler (PHP)' ],
] ) {
	if ( ! all.includes( needle ) ) throw new Error( `not scoped: ${ label }` );
}

// 2. Compiled opt-in form: the AJAX action it calls and the global it defines.
let js = read( 'build/opt-in-form.js' );
js = sub( js, /"fs_init"/g, `"${ prefix }_fs_init"`, 'opt-in-form.js "fs_init"' );
js = sub( js, /window\.bsdkOptInFormHandler\b/g, `window.${ prefix }BsdkOptInFormHandler`, 'opt-in-form.js handler' );
write( 'build/opt-in-form.js', js );
if ( /"fs_init"|bsdkOptInFormHandler/.test( read( 'build/admin-notice.js' ) ) ) {
	throw new Error( 'admin-notice.js uses a shared name this script does not rename' );
}

// 3. Uninstall callback: a static method that forwards to this plugin's instance
//    (the class is unique to this plugin now, so there is exactly one), plus a
//    one-time repair of the broken callback older copies stored.
const raw = read( 'inc/Base/FSActivate.php' );
const eol = raw.includes( '\r\n' ) ? '\r\n' : '\n';
let fa = raw.replace( /\r\n/g, '\n' );
fa = sub(
	fa,
	/register_uninstall_hook\(\$this->__FILE__, \['[A-Z0-9]+_FSActivate', '_uninstall_plugin'\]\);/,
	"register_uninstall_hook($this->__FILE__, [__CLASS__, 'uninstall_hook']);",
	'register_uninstall_hook'
);
fa = sub(
	fa,
	/(\n([ \t]*)\$this->register\(\);\n)/,
	"\n$2self::$_instance = $this;\n$2$this->repair_uninstall_hook();$1",
	'constructor $this->register()'
);
fa = sub(
	fa,
	/\n([ \t]*)function _uninstall_plugin\(\)/,
	`
$1/**
$1 * Uninstall callback stored by register_uninstall_hook(). WordPress calls it
$1 * statically, so it forwards to this plugin's instance.
$1 */
$1public static function uninstall_hook()
$1{
$1    if (self::$_instance) {
$1        self::$_instance->_uninstall_plugin();
$1    }
$1}

$1/**
$1 * Older SDK copies stored ['FSActivate', '_uninstall_plugin'], a non-static
$1 * method, which fails with a fatal error when the plugin is deleted. Point
$1 * it at uninstall_hook(). Only that exact entry is replaced, never a
$1 * callback the plugin registered itself.
$1 */
$1private function repair_uninstall_hook()
$1{
$1    $hooks = get_option('uninstall_plugins');
$1    if (is_array($hooks) && isset($hooks[$this->base_name]) && $hooks[$this->base_name] === ['FSActivate', '_uninstall_plugin']) {
$1        $hooks[$this->base_name] = [__CLASS__, 'uninstall_hook'];
$1        update_option('uninstall_plugins', $hooks);
$1    }
$1}

$1function _uninstall_plugin()`,
	'_uninstall_plugin'
);

// 4. Text domain of the one translatable label in the SDK.
fa = sub( fa, /__\('(Opt Out|Opt In)', '[a-z0-9-]+'\)/g, `__('$1', '${ domain }')`, 'Opt In/Out label', 2 );
fa = fa.replace( /this copy of the SDK ships in [a-z0-9-]+\)/, `this copy of the SDK ships in ${ domain })` );
write( 'inc/Base/FSActivate.php', fa.replace( /\n/g, eol ) );

console.log( `Scoped ${ dir } with prefix "${ prefix }" (${ P }_…), text domain "${ domain }": ${ total } replacements.` );
