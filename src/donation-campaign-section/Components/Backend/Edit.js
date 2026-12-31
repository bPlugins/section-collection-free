import { useBlockProps, RichText } from '@wordpress/block-editor';
import { withSelect } from '@wordpress/data';
import { __ } from '@wordpress/i18n';
import Settings from './Settings/Settings';
import Style from '../Common/Style';
import DonationSection from '../Common/DonationSection';
import { getEditorDevice } from '../../../utils/editorDevice';

/**
 * Links and buttons are inert in the editor (clicks never navigate). Heading
 * and description are edited directly on the canvas.
 */
const Edit = ( props ) => {
	const { attributes, setAttributes, clientId, device } = props;

	return (
		<>
			<Settings { ...{ attributes, setAttributes, device } } />

			<div { ...useBlockProps() }>
				<Style attributes={ attributes } id={ `block-${ clientId }` } />
				<DonationSection
					attributes={ attributes }
					isEditor={ true }
					renderHeading={ () => (
						<RichText
							tagName="h2"
							className="bpsc-dc-heading"
							value={ attributes.content?.heading }
							onChange={ ( v ) => setAttributes( { content: { ...attributes.content, heading: v } } ) }
							placeholder={ __( 'Add a heading…', 'section-collection' ) }
							allowedFormats={ [ 'core/bold', 'core/italic' ] }
						/>
					) }
					renderSubheading={ () => (
						<RichText
							tagName="p"
							className="bpsc-dc-description"
							value={ attributes.content?.description }
							onChange={ ( v ) => setAttributes( { content: { ...attributes.content, description: v } } ) }
							placeholder={ __( 'Add a short description…', 'section-collection' ) }
							allowedFormats={ [ 'core/bold', 'core/italic', 'core/link' ] }
						/>
					) }
				/>
			</div>
		</>
	);
};

export default withSelect( ( select ) => {
	return {
		device: getEditorDevice( select ),
	};
} )( Edit );
