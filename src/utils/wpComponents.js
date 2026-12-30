/**
 * WordPress controls that lost their "experimental" name only in WordPress 6.8.
 * Older versions export the same control as __experimental*, so use whichever exists.
 *
 * The colour controls print the saved colour as a preview. They get a checked copy of it
 * (WP.org SEC-4), so a saved `url(…)` is not requested when the settings open. What is saved
 * does not change until the user picks something else.
 */
import * as components from '@wordpress/components';
import { cssColor, cssDeep, cssValue, keepSaved } from './cssSafe';

const withCleanBorder = ( Control ) => ( { value, onChange, ...rest } ) => {
	const clean = cssDeep( value );
	return <Control { ...rest } value={ clean } onChange={ ( next ) => onChange( keepSaved( next, clean, value ) ) } />;
};

export const BorderControl = withCleanBorder( components.BorderControl || components.__experimentalBorderControl );
export const BoxControl = components.BoxControl || components.__experimentalBoxControl;
export const BorderBoxControl = withCleanBorder( components.BorderBoxControl || components.__experimentalBorderBoxControl );
export const ColorPalette = ( { value, ...rest } ) => <components.ColorPalette { ...rest } value={ cssColor( value ) } />;

const Gradient = components.GradientPicker || components.__experimentalGradientPicker;
export const GradientPicker = ( { value, ...rest } ) => <Gradient { ...rest } value={ cssValue( value ) } />;
