// Google Fonts load as they did up to 2.1.0: only for a font the user picked in a section's
// Typography control (with "Load Google Font" on). Defaults and the bundled fonts (Manrope, Archivo,
// Plus Jakarta Sans, Open Sans; see localFonts.js) never contact Google. The readme lists the service.
//
// bpl-tools 2.x keeps Google Fonts OFF until each plugin turns them on, and the switch is per
// bundle (every bundle has its own copy of bpl-tools). webpack.config.js puts this file at the start
// of EVERY entry, so the editor bundles and every block's view script turn it on before any block
// CSS is built. Without it getTypoCSS() returns no googleFontLink and fonts users picked stop loading.
import { setGoogleFonts } from '../../../bpl-tools/utils/googleFonts';

setGoogleFonts( true );
