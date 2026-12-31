#!/usr/bin/env node
/**
 * Second half of bin/scope-fs-lite.js: the compiled files in the SDK's build/ folder.
 *
 * The PHP files of vendor/freemius-lite are readable as they ship. The files in its
 * build/ folder are compiled from https://github.com/bPlugins/freemius-lite; this
 * script turns a fresh build into the files that ship with this plugin:
 *
 *   npx wp-scripts build src/opt-in/opt-in-form.js src/opt-in/admin-notice.js
 *   node bin/scope-fs-lite-build.js <build dir> bpsc
 *
 * It gives every shared name this plugin's prefix (AJAX action, start-up function,
 * webpack global, CSS animations and helper classes), removes the premium licence
 * dialog's CSS, and removes the marketing sentences from the opt-in texts: this plugin
 * only asks for update / security emails and usage data. Running it twice is safe.
 */
'use strict';

const fs = require( 'fs' );
const path = require( 'path' );
const crypto = require( 'crypto' );

function scopeBuild( dir, prefix ) {
	let total = 0;
	const edit = ( name, steps ) => {
		const file = path.join( dir, name );
		if ( ! fs.existsSync( file ) ) return;
		let s = fs.readFileSync( file, 'utf8' );
		for ( const [ from, to, required = true ] of steps ) {
			const n = s.split( from ).length - 1;
			if ( ! n && required && ! s.includes( to ) ) {
				throw new Error( `${ name }: "${ from }" not found (did a new SDK version change it?)` );
			}
			total += n;
			s = s.split( from ).join( to );
		}
		fs.writeFileSync( file, s );
	};

	edit( 'opt-in-form.js', [
		[ '"fs_init"', `"${ prefix }_fs_init"` ],
		[ 'window.bsdkOptInFormHandler', `window.${ prefix }BsdkOptInFormHandler` ],
		[ 'globalThis.webpackChunkfreemius_lite', `globalThis.${ prefix }WebpackChunkFreemiusLite` ],
		[ '`simple-loader ', `\`${ prefix }-simple-loader ` ],
		// The opt-in asks for update / security emails and usage data only: no marketing.
		[ 'security & feature updates, educational content, and occasional offers, and to share', 'security & feature updates, and to share' ],
		[ ', and receive notifications about special offers and awesome new features.', ', and hear about new features.' ],
		[ ', warn you about security issues before they become public knowledge, and send you special offers.', ', and warn you about security issues before they become public knowledge.' ],
		// No image from another server: the plugin's own icon and the logo that ships with the SDK.
		[ '(0,a.createElement)("div",{className:"fs-plugin-icon"},(0,a.createElement)("img",{src:`https://ps.w.org/${l?.slug}/assets/icon-128x128.png`,width:"50",height:"50"}))', 'l?.icon&&(0,a.createElement)("div",{className:"fs-plugin-icon"},(0,a.createElement)("img",{src:l.icon,width:"50",height:"50",alt:""}))' ],
		[ 'src:"//img.freemius.com/logo/connect.svg"', 'src:l?.connect_logo' ],
	] );
	if ( /"fs_init"|bsdkOptInFormHandler/.test( fs.readFileSync( path.join( dir, 'admin-notice.js' ), 'utf8' ) ) ) {
		throw new Error( 'admin-notice.js uses a shared name this script does not rename' );
	}

	for ( const rtl of [ '', '-rtl' ] ) {
		edit( `opt-in-form${ rtl }.css`, [
			[ '.simple-loader', `.${ prefix }-simple-loader` ],
			[ 'animation:spin ', `animation:${ prefix }-fs-spin ` ],
			[ '@keyframes spin{', `@keyframes ${ prefix }-fs-spin{` ],
		] );
		edit( `style-opt-in-form${ rtl }.css`, [
			[ 'animation-name:bounce_ajaxLoader', `animation-name:${ prefix }-fs-bounce` ],
			[ '.OptInBtn[disabled]{', `.${ prefix }OptInBtn[disabled]{` ],
			[ '@keyframes bounce_ajaxLoader{', `@keyframes ${ prefix }-fs-bounce{` ],
		] );
		// The free plugin has no premium licence dialog: drop its .fs-premium rules
		// (also inside @media; an @media left empty is removed).
		const file = path.join( dir, `style-opt-in-form${ rtl }.css` );
		if ( fs.existsSync( file ) ) {
			const css = fs.readFileSync( file, 'utf8' );
			fs.writeFileSync( file, css.replace( /[^{}]*\.fs-premium[^{}]*\{[^{}]*\}/g, '' ).replace( /@media[^{}]*\{\s*\}/g, '' ) );
		}
	}
	// The .asset.php files: no direct access, and a version that follows the final content
	// (so a browser never keeps an older copy).
	for ( const name of [ 'opt-in-form', 'admin-notice' ] ) {
		const file = path.join( dir, `${ name }.asset.php` );
		const css = [ 'opt-in-form.css', 'style-opt-in-form.css' ];
		const hash = crypto.createHash( 'md5' );
		for ( const part of [ `${ name }.js`, ...( 'opt-in-form' === name ? css : [] ) ] ) {
			hash.update( fs.readFileSync( path.join( dir, part ), 'utf8' ).replace( /\r\n/g, '\n' ) );
		}
		let php = fs.readFileSync( file, 'utf8' ).replace( /'version' => '[^']*'/, `'version' => '${ hash.digest( 'hex' ).slice( 0, 20 ) }'` );
		if ( ! php.includes( 'ABSPATH' ) ) {
			php = php.replace( /^<\?php\s*/, "<?php if ( ! defined( 'ABSPATH' ) ) { exit; } " );
		}
		fs.writeFileSync( file, php );
	}
	return total;
}

module.exports = scopeBuild;

if ( require.main === module ) {
	const [ dir, prefix ] = process.argv.slice( 2 );
	if ( ! dir || ! /^[a-z][a-z0-9]*$/.test( prefix || '' ) ) {
		console.error( 'Usage: node bin/scope-fs-lite-build.js <build dir> <prefix: lowercase letters/digits>' );
		process.exit( 1 );
	}
	console.log( `Scoped ${ dir }: ${ scopeBuild( dir, prefix ) } replacements.` );
}
