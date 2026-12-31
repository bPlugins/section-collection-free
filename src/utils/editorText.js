/**
 * Translations for components that both the editor and the published page render.
 *
 * Their texts (placeholders, "Select Image" buttons, ...) are for the editor, where
 * wp.i18n is always loaded. The published page does not need it, so this file does not import
 * @wordpress/i18n: importing it would make every visitor download that library.
 *
 * Use: i18n.__( 'Text', 'section-collection' )
 */
const i18n = {
	__: ( text, domain ) => window.wp?.i18n?.__?.( text, domain ) || text,
};

export default i18n;
