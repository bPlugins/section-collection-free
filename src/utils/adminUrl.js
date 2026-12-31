/**
 * Address of a wp-admin screen. The base is admin_url(), given by PHP (includes/Plugin.php).
 *
 * @param {string} path For example `edit.php`.
 * @return {string} Full address.
 */
export const adminUrl = ( path ) => ( ( 'undefined' !== typeof window && window.bpscAdminUrl ) || '' ) + path;
