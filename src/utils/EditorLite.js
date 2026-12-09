// 2.0.15: stand-ins for the editor-only MediaUpload, MediaUploadCheck and Button. Importing them from
// @wordpress/block-editor / @wordpress/components made every visitor's page load the whole block editor.
// In the editor these use WordPress's own components (always loaded there); on the page they render nothing.
const wpPart = ( pkg, name ) => ( 'undefined' !== typeof window ? window.wp?.[ pkg ]?.[ name ] : null );

export const MediaUpload = ( props ) => {
	const C = wpPart( 'blockEditor', 'MediaUpload' );
	return C ? <C { ...props } /> : null;
};

export const MediaUploadCheck = ( props ) => {
	const C = wpPart( 'blockEditor', 'MediaUploadCheck' );
	return C ? <C { ...props } /> : null;
};

export const Button = ( props ) => {
	const C = wpPart( 'components', 'Button' );
	return C ? <C { ...props } /> : <button type="button" { ...props } />;
};
