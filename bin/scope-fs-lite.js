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
 * It then re-applies our WordPress.org fixes (step 5: prefixed unique id option,
 * no time() versions, no opt-in assets on the Plugins screen unless opted in,
 * re-throw errors, declared property).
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
//    See bin/scope-fs-lite-build.js, which can also be run alone on a fresh build/ folder.
total += require( './scope-fs-lite-build.js' )( file( 'build' ), prefix );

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

// 5. WordPress.org fixes (2.1.3 review). Re-applied on every SDK update.
function patch( rel, steps ) {
	const raw = read( rel );
	const eol2 = raw.includes( '\r\n' ) ? '\r\n' : '\n';
	let s = raw.replace( /\r\n/g, '\n' );
	for ( const [ re, to, label ] of steps ) {
		s = sub( s, re, to, `${ rel }: ${ label }` );
	}
	write( rel, s.replace( /\n/g, eol2 ) );
}
// Prefixed option name; the old 'unique_id' is still read (never deleted) so a site keeps its id.
// Asset version = plugin version (no time() on localhost). isLocalhost() goes with it.
patch( 'inc/Base/FS_Lite.php', [
	[ /protected const UNIQUE_ID_KEY = 'unique_id';/, "// wordpress.org: prefixed option name. Older copies used the unprefixed 'unique_id'; it is still\n    // read (never deleted) so a site keeps the same anonymous id.\n    protected const UNIQUE_ID_KEY = 'fs_lite_unique_id';\n    protected const OLD_UNIQUE_ID_KEY = 'unique_id';", 'UNIQUE_ID_KEY' ],
	[ /\$this->version = \$this->isLocalhost\(\) \? time\(\) : \$plugin_data\['Version'\];/, "// wordpress.org: asset versions are the plugin version, never time().\n        $this->version = $plugin_data['Version'];", 'version' ],
	[ /\n\n[ \t]*protected function isLocalhost\(\)[^{]*\{[^}]*\}/, '', 'isLocalhost()' ],
	// path = the real folder/file (plugin_basename), not slug + file name.
	[ /\$this->path = \$this->config->slug \. '\/' \. basename\(\$this->__FILE__\);/, "// The real folder/file, also when the folder is not named after the slug.\n        $this->path = $this->base_name;", 'path' ],
	[ /\$unique_id = get_option\(self::UNIQUE_ID_KEY[^;]*;/, "$unique_id = get_option(self::UNIQUE_ID_KEY, null);\n        if (empty($unique_id) || !is_string($unique_id)) {\n            $old_id = get_option(self::OLD_UNIQUE_ID_KEY, null);\n            if (!empty($old_id) && is_string($old_id)) {\n                $unique_id = $old_id;\n                update_option(self::UNIQUE_ID_KEY, $unique_id);\n            }\n        }", 'get_anonymous_id' ],
] );
// No opt-in assets on the Plugins screen unless the site opted in; no fatal when there is no screen.
patch( 'inc/Base/FSActivate.php', [
	[ /\n([ \t]*)if \(\(?\$hook === 'plugins\.php'[^\n]*\|\| \$is_opt_in_page\) \{/, "\n$1// Plugins screen: only when this site has opted in (the Opt Out link opens the dialog).\n$1$opted_in = $hook === 'plugins.php' && current_user_can('manage_options') && null !== $this->get_is_all_tracking_allowed();\n$1if ($opted_in || $is_opt_in_page) {", 'plugins.php assets' ],
	[ /if \(\$screen->base === 'plugins'\)/, "if ($screen && $screen->base === 'plugins')", 'opt_in_modal screen' ],
	// $this->fs_version is never declared (PHP 8 "Undefined property" on deactivate/uninstall).
	[ /'\?sdk_ver=' \. \$this->fs_version \./g, "'?sdk_ver=' . static::FS_VERSION .", 'sdk_ver' ],
] );
// A fixed SDK version constant, never time().
patch( 'config.php', [
	[ /define\('([A-Z0-9_]+)_FS_LITE_VERSION', time\(\)\);/, "define('$1_FS_LITE_VERSION', '2.12.0'); // wordpress.org: a fixed version, never time().", 'FS_LITE_VERSION' ],
] );
// Re-throw the error itself (throwing a string is a fatal error on PHP 7+).
patch( 'start.php', [ [ /throw \$th->getMessage\(\);/, 'throw $th;', 'throw' ] ] );
// Declared property (dynamic properties are deprecated on PHP 8.2+).
patch( 'inc/Base/Freemius_Lite.php', [
	[ /(\n([ \t]*)private \$base_endpoint;)/, "$1\n$2private $api_endpoint; // declared: a dynamic property is deprecated on PHP 8.2+.", 'api_endpoint' ],
] );

// 6. Fixes that live directly in vendor/freemius-lite of this repository (2.1.3 and 2.1.4). A new SDK
//    copy does not have them: carry them over from git before building a release.
const missing = [
	[ 'inc/Base/FSActivate.php', 'function clean_user_reply(', "the server's reply is cleaned before it is stored" ],
	[ 'inc/Base/FSActivate.php', 'function clean_site(', 'the connected site is cleaned before it is stored' ],
	[ 'inc/Base/FSActivate.php', 'function is_own_screen(', 'SDK files load on the own screens only' ],
	[ 'inc/Base/FSActivate.php', "dirname(__DIR__, 2) . '/build/'", 'dependencies are read from the SDK build folder' ],
	[ 'inc/Base/FSActivate.php', 'assets/connect.svg', 'the Freemius logo ships with the SDK' ],
	[ 'inc/Base/Freemius_Lite.php', '!empty($permissions->user)', 'permissions are stored as true / false' ],
].filter( ( [ rel, needle ] ) => ! read( rel ).includes( needle ) );
for ( const [ rel, , what ] of missing ) {
	console.warn( `STILL TO CARRY OVER in ${ rel }: ${ what }` );
}
if ( missing.length ) {
	process.exitCode = 2;
}
console.log( `Scoped ${ dir } with prefix "${ prefix }" (${ P }_…), text domain "${ domain }": ${ total } replacements.` );
