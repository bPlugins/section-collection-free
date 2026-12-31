/**
 * Webpack loader: removes the `isPremium` flag from the free build.
 *
 * The shared bpl-tools dashboard components take an `isPremium` prop and branch
 * on it ("Pro Plan" badge, hide "Upgrade" buttons, ...). This plugin is free:
 * the flag is always false, so those premium branches are dead code that
 * wordpress.org reviewers read as lock code. This loader makes the flag a
 * constant so the minifier drops the premium branches:
 *
 *   const { isPremium, name } = props;   →  const { name } = props;
 *   isPremium ? a : b                    →  false ? a : b   (minified: b)
 *   props.isPremium, block.isPremium     →  false
 *   <Header isPremium={ x } />           →  <Header />
 *   { isPremium: false, ... }            →  { ... }
 *
 * bpl-tools/Advanced uses the same flag as a plain feature switch, and this plugin gives
 * every one of its panels to everyone. There the flag is replaced by true (option `value: true`),
 * so the panels stay and the flag is gone.
 *
 * Temporary until bpl-tools ships components without premium branches for free
 * plugins (see WPORG-AUDIT.md, item 7). Used in webpack.config.js.
 */
const babel = require( '@babel/core' );

const NAME = 'isPremium';

const stripPremium = ( value ) => ( { types: t } ) => ( {
	visitor: {
		Program: {
			// Run first, before other plugins see the code.
			enter( program ) {
				program.traverse( {
					// const { isPremium } = props / ( { isPremium = false } ) => ...
					ObjectPattern( path ) {
						for ( const prop of path.get( 'properties' ) ) {
							if ( ! prop.isObjectProperty() || prop.node.computed || ! isKey( prop.node.key ) ) {
								continue;
							}
							const local = prop.get( 'value' );
							const id = local.isAssignmentPattern() ? local.get( 'left' ) : local;
							if ( id.isIdentifier() ) {
								replaceReferences( path.scope, id.node.name, value );
							}
							prop.remove();
						}
					},
					// const isPremium = ... / function ( isPremium ) — keep the declaration
					// (the right side may be a hook call), make every read false.
					VariableDeclarator( path ) {
						if ( t.isIdentifier( path.node.id, { name: NAME } ) ) {
							replaceReferences( path.scope, NAME, value );
						}
					},
					// props.isPremium, block?.isPremium (reads only)
					'MemberExpression|OptionalMemberExpression'( path ) {
						if ( path.node.computed || ! t.isIdentifier( path.node.property, { name: NAME } ) ) {
							return;
						}
						if ( isWrite( path ) ) {
							return;
						}
						path.replaceWith( t.booleanLiteral( value ) );
					},
					// <Comp isPremium={ x } />
					JSXAttribute( path ) {
						if ( t.isJSXIdentifier( path.node.name, { name: NAME } ) ) {
							path.remove();
						}
					},
					// { isPremium: false, ... }
					ObjectProperty( path ) {
						if ( path.parentPath.isObjectExpression() && ! path.node.computed && isKey( path.node.key ) ) {
							path.remove();
						}
					},
				} );
			},
		},
	},
} );

function isKey( key ) {
	return ( key.type === 'Identifier' && key.name === NAME ) || ( key.type === 'StringLiteral' && key.value === NAME );
}

function isWrite( path ) {
	const parent = path.parentPath;
	return ( parent.isAssignmentExpression() && parent.node.left === path.node ) ||
		parent.isUpdateExpression() ||
		( parent.isUnaryExpression( { operator: 'delete' } ) );
}

// Replace every read of the local binding `name` with the constant. Assignments to
// it (constantViolations) are left alone.
function replaceReferences( scope, name, value ) {
	const binding = scope.getBinding( name );
	if ( ! binding ) {
		return;
	}
	for ( const ref of binding.referencePaths ) {
		ref.replaceWith( babel.types.booleanLiteral( value ) );
	}
}

// The bpl-tools block list points its switch label at the Pro modal's toggle
// (`b-blocks-admin-pro-modal-toggle`). Free has no Pro modal: drop that link.
const PRO_MODAL_FOR = /\{\s*htmlFor:\s*['"]b-blocks-admin-pro-modal-toggle['"]\s*\}/g;

module.exports = function stripPremiumLoader( source, inputMap ) {
	const { value = false } = this.getOptions();
	source = source.replace( PRO_MODAL_FOR, '{}' );
	if ( ! source.includes( NAME ) ) {
		return this.callback( null, source, inputMap );
	}
	const result = babel.transformSync( source, {
		filename: this.resourcePath,
		babelrc: false,
		configFile: false,
		retainLines: true,
		sourceMaps: this.sourceMap,
		inputSourceMap: inputMap || undefined,
		parserOpts: { sourceType: 'module', plugins: [ 'jsx' ] },
		plugins: [ stripPremium( value ) ],
	} );
	this.callback( null, result.code, result.map || undefined );
};
