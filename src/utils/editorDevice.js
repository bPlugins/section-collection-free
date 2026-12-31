/**
 * The device chosen in the editor's preview switcher: "desktop", "tablet" or "mobile".
 *
 * `core/editor` has getDeviceType() from WordPress 6.5. On 6.3 and 6.4 the post and site
 * editors keep it under an experimental name, and Appearance > Widgets has no such store.
 *
 * @param {Function} select The `select` passed by withSelect / useSelect.
 * @return {string} Lower-case device name.
 */
export const getEditorDevice = ( select ) => {
	const device =
		select( 'core/editor' )?.getDeviceType?.() ||
		select( 'core/edit-post' )?.__experimentalGetPreviewDeviceType?.() ||
		select( 'core/edit-site' )?.__experimentalGetPreviewDeviceType?.() ||
		'desktop';

	return device.toLowerCase();
};
