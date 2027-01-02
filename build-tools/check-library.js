/**
 * Stops the build when the shared library next to this plugin is not the version
 * it was written and tested for ("bplTools" in package.json). Another version
 * can build without an error and still change how saved sections look.
 */
const fs = require( 'fs' );
const path = require( 'path' );
const { spawnSync } = require( 'child_process' );

module.exports = ( root ) => {
	const want = require( path.join( root, 'package.json' ) ).bplTools;
	const dir = path.resolve( root, '..', want.folder );
	const file = path.join( dir, 'package.json' );
	const found = fs.existsSync( file ) ? JSON.parse( fs.readFileSync( file, 'utf8' ) ).version : 'not found';

	if ( found !== want.version ) {
		throw new Error( `${ want.folder } ${ want.version } is needed in ${ dir }, but it is ${ found }. Get it with: git clone ${ want.repository } && git checkout ${ want.commit }` );
	}
	// One version number can cover several commits, so a git checkout must also be at the tested commit.
	if ( fs.existsSync( path.join( dir, '.git' ) ) ) {
		const head = ( spawnSync( 'git', [ '-C', dir, 'rev-parse', 'HEAD' ], { encoding: 'utf8' } ).stdout || '' ).trim();
		if ( head && head !== want.commit ) {
			throw new Error( `${ want.folder } must be at commit ${ want.commit }, but it is at ${ head }. Run: git -C ${ want.folder } checkout ${ want.commit }` );
		}
	}
	return dir;
};
