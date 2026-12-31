/**
 * WP.org STD-4 (2.1.4): makes the plain labels of the bpl-tools controls translatable.
 *
 * Some bpl-tools panels (Motion Effects, Floating Effects, Position, the device switcher)
 * print their labels as plain text. bpl-tools is not edited; while building,
 *   label='Speed'            becomes label={ __( 'Speed', 'section-collection' ) }
 *   { label: 'Up', … }       becomes { label: __( 'Up', 'section-collection' ), … }
 *   <Label>ViewPort</Label>  becomes <Label>{ __( 'ViewPort', 'section-collection' ) }</Label>
 * The English text stays the same. Product and font names, units and values are left alone.
 */
const babel = require( '@babel/core' );

const NAMES = new Set( [ 'label', 'title', 'help', 'placeholder' ] );
// Names of icon sets are not translated.
const KEEP = new Set( [ 'Font Awesome', 'Bootstrap', 'Lucide' ] );
const isText = ( s ) => /^(?:[A-Z][a-z]|\d[A-Z] )/.test( s ) && ! KEEP.has( s );
const HELPER = '__bpscText';

const wrapLabels = ( domain ) => ( { types: t } ) => {
	const call = ( state, text ) => {
		state.used = true;
		return t.callExpression( t.identifier( HELPER ), [ t.stringLiteral( text ), t.stringLiteral( domain ) ] );
	};
	return {
		visitor: {
			JSXAttribute( path, state ) {
				const { name, value } = path.node;
				if ( NAMES.has( name.name ) && t.isStringLiteral( value ) && isText( value.value ) ) {
					path.node.value = t.jsxExpressionContainer( call( state, value.value ) );
				}
			},
			ObjectProperty( path, state ) {
				const { key, value, computed } = path.node;
				const name = key.name || key.value;
				if ( ! computed && ( 'label' === name || 'title' === name ) && t.isStringLiteral( value ) && isText( value.value ) ) {
					path.node.value = call( state, value.value );
				}
			},
			JSXText( path, state ) {
				const text = path.node.value.trim();
				if ( isText( text ) && ! path.node.value.includes( '\n' ) ) {
					const end = /\s$/.test( path.node.value ) ? [ t.jsxText( ' ' ) ] : [];
					path.replaceWithMultiple( [ t.jsxExpressionContainer( call( state, text ) ), ...end ] );
				}
			},
			Program: {
				exit( path, state ) {
					if ( state.used ) {
						path.unshiftContainer( 'body', t.importDeclaration(
							[ t.importSpecifier( t.identifier( HELPER ), t.identifier( '__' ) ) ],
							t.stringLiteral( '@wordpress/i18n' )
						) );
					}
				},
			},
		},
	};
};

module.exports = function translateLabelsLoader( source, inputMap ) {
	const { domain } = this.getOptions();
	source = source.replace( /'Lucid Icons'/g, "'Lucide'" ); // bpl-tools misspells the icon set's name
	const result = babel.transformSync( source, {
		filename: this.resourcePath,
		babelrc: false,
		configFile: false,
		retainLines: true,
		sourceMaps: this.sourceMap,
		inputSourceMap: inputMap || undefined,
		parserOpts: { sourceType: 'module', plugins: [ 'jsx' ] },
		plugins: [ wrapLabels( domain ) ],
	} );
	this.callback( null, result.code, result.map || undefined );
};
