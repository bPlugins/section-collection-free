// bpl-tools' sanitizeHTML, without the space or line break at the start of a text, as before 2.1.6:
// the newer library keeps it, and a unit such as " kg" would move away from its number.
import { sanitizeHTML as bplSanitizeHTML } from '../../../bpl-tools/utils/common';

export const sanitizeHTML = ( input, options ) => bplSanitizeHTML( String( input ?? '' ).replace( /^[\t\n\f\r ]+/, '' ), options );
