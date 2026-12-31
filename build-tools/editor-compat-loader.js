/**
 * WP.org STD-3 (2.1.4): two bpl-tools details crash the editor on supported WordPress
 * versions. bpl-tools is not edited; the lines are changed while building.
 *
 * 1. Some panels take the preview device from `core/editor` getDeviceType(), which WordPress
 *    6.3 / 6.4 and Appearance > Widgets do not have. Same lookup as src/utils/editorDevice.js.
 * 2. Gradient puts a number field straight inside a Tooltip. The WordPress 6.3 Tooltip adds
 *    children to it, and an <input> cannot have any. The field now ignores them.
 *
 * WP.org SEC-4 (2.1.4): the colour and gradient controls print the saved value as a preview.
 * They get a checked copy of it (src/utils/cssSafe.js), so a saved `url(…)` is not requested when
 * the settings open. What is saved does not change until the user picks something else.
 */
const path = require( 'path' );
const DEVICE = /const \{ getDeviceType \} = select\(\s*['"]core\/editor['"]\s*\);/g;
const DEVICE_SAFE =
	"const getDeviceType = () => select( 'core/editor' )?.getDeviceType?.() || select( 'core/edit-post' )?.__experimentalGetPreviewDeviceType?.() || select( 'core/edit-site' )?.__experimentalGetPreviewDeviceType?.() || 'Desktop';";

const FIELD = '<NumberControl value={c.position}';
const COMPONENT = 'const Gradient = (props) => {';
const FIELD_SAFE =
	"const PositionControl = require( '@wordpress/element' ).forwardRef( ( { children, ...rest }, ref ) => <NumberControl { ...rest } ref={ ref } /> );\n";

const CSS_SAFE = JSON.stringify( path.resolve( __dirname, '../src/utils/cssSafe.js' ) );
const WP_COMPONENTS = JSON.stringify( path.resolve( __dirname, '../src/utils/wpComponents.js' ) );
const VALUE_PROPS = [
	[ "value = '', onChange, defaultColor, fallback = '', disableAlpha = false, palette = true } = props;", "value: savedValue = '', onChange, defaultColor, fallback = '', disableAlpha = false, palette = true } = props;" ],
	[ "value, onChange, defaultColor, disableAlpha } = props;", "value: savedValue, onChange, defaultColor, disableAlpha } = props;" ],
];
const GRADIENT = /const Gradient = (__experimentalGradientPicker \|\| GradientPicker|GradientPicker \|\| __experimentalGradientPicker);/;

const safeColours = ( out, file ) => {
	const must = ( from, to ) => {
		if ( ! out.includes( from ) ) {
			throw new Error( `editor-compat-loader: ${ file } changed, check the colour preview: ${ from }` );
		}
		out = out.split( from ).join( to );
	};
	if ( /[\\/]ColorControl[\\/]ColorControl\.js$/.test( file ) ) {
		for ( const [ from, to ] of VALUE_PROPS ) {
			must( from, `${ to }\n\tconst value = require( ${ CSS_SAFE } ).cssColor( savedValue );` );
		}
	} else if ( /[\\/](ColorsControl[\\/]ColorsControl|Background[\\/]Background|IconControl[\\/]IconControl)\.js$/.test( file ) ) {
		if ( ! GRADIENT.test( out ) ) {
			throw new Error( `editor-compat-loader: ${ file } changed, check the gradient preview.` );
		}
		out = out.replace( GRADIENT, `const Gradient = require( ${ WP_COMPONENTS } ).GradientPicker;` );
		if ( /ColorsControl\.js$/.test( file ) ) {
			must( "colorValue={getShown('color')}", `colorValue={require( ${ CSS_SAFE } ).cssColor( getShown('color') )}` );
			must( "colorValue={getShown('gradient' === getValue('bgType') ? 'gradient' : 'bg')}", `colorValue={require( ${ CSS_SAFE } ).cssValue( getShown('gradient' === getValue('bgType') ? 'gradient' : 'bg'), 'gradient' === getValue('bgType') ? 'gradient' : 'color' )}` );
		}
	}
	return out;
};

module.exports = function ( source ) {
	let out = safeColours( source.replace( DEVICE, DEVICE_SAFE ), this.resourcePath );
	if ( /[\\/]Gradient[\\/]Gradient\.js$/.test( this.resourcePath ) ) {
		if ( ! out.includes( FIELD ) || ! out.includes( COMPONENT ) ) {
			throw new Error( 'editor-compat-loader: bpl-tools Gradient.js changed, check the Tooltip fix.' );
		}
		out = out.replace( FIELD, '<PositionControl value={c.position}' ).replace( COMPONENT, FIELD_SAFE + COMPONENT );
	}
	return out;
};
