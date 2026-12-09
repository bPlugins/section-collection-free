import { getBackgroundCSS } from '../../../../bpl-tools/utils/getCSS';

/**
 * Section background from the bpl-tools Background control, through bpl-tools'
 * getBackgroundCSS(). That helper leaves background-size unset when none is
 * picked, so image backgrounds default to cover / centred (same as Contact Form).
 * PHP twin: bpsc_pg_background_css() in render.php.
 *
 * @param {Object} bg Background attribute.
 * @return {string} CSS declarations.
 */
export const backgroundCSS = ( bg ) => {
	const value = bg && 'image' === bg.type ? { ...bg, size: bg.size || 'cover', position: bg.position || 'center center', repeat: bg.repeat || 'no-repeat' } : bg;
	return getBackgroundCSS( value || {} ) || '';
};
