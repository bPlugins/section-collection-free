import { __ } from '@wordpress/i18n';
import { TextControl, ToggleControl } from '@wordpress/components';
import { updateData } from '../../../../utils/functions';

/**
 * Inner repeater item — one link inside a footer column.
 *
 * Rendered by the INNER `ItemsPanel` inside ColumnItemSettings, which is used
 * in `value`/`onChange` mode (not `attributes`/`setAttributes`/`arrKey`) since
 * the list it edits (`column.links`) lives one level below the top-level
 * `columns` attribute — see ColumnItemSettings.js.
 */
const LinkItemSettings = ( { value, onChange, index } ) => {
	const links = value || [];
	const link = links[ index ] || {};

	const update = ( field, val ) => onChange( updateData( links, val, index, field ) );

	return (
		<div>
			<TextControl
				className="mt10"
				label={ __( 'Label', 'section-collection' ) }
				value={ link.label || '' }
				onChange={ ( v ) => update( 'label', v ) }
			/>
			<TextControl
				className="mt10"
				label={ __( 'URL', 'section-collection' ) }
				placeholder="https://…"
				value={ link.url || '' }
				onChange={ ( v ) => update( 'url', v ) }
			/>
			<ToggleControl
				className="mt10"
				label={ __( 'Open in new tab', 'section-collection' ) }
				checked={ !! link.newTab }
				onChange={ ( v ) => update( 'newTab', v ) }
			/>
		</div>
	);
};

export default LinkItemSettings;
