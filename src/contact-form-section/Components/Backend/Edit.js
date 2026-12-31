import { useState } from '@wordpress/element';
import { useBlockProps, RichText } from '@wordpress/block-editor';
import { withSelect } from '@wordpress/data';
import { __ } from '@wordpress/i18n';
import Settings from './Settings/Settings';
import Style from '../Common/Style';
import ContactSection from '../Common/ContactSection';
import { getEditorDevice } from '../../../utils/editorDevice';

/**
 * The form is fully inert in the editor (submit is prevented). The sidebar
 * "Preview state" control drives the idle / loading / success / error look so
 * each state can be styled without submitting anything.
 */
const Edit = ( props ) => {
	const { attributes, setAttributes, clientId, device } = props;
	const [ previewState, setPreviewState ] = useState( 'idle' );

	return (
		<>
			<Settings { ...{ attributes, setAttributes, device, previewState, setPreviewState } } />

			<div { ...useBlockProps() }>
				<Style attributes={ attributes } id={ `block-${ clientId }` } />
				<ContactSection
					attributes={ attributes }
					isEditor={ true }
					previewState={ previewState }
					renderHeading={ () => (
						<RichText
							tagName="h2"
							className="bpsc-cf-heading"
							value={ attributes.content?.heading }
							onChange={ ( v ) => setAttributes( { content: { ...attributes.content, heading: v } } ) }
							placeholder={ __( 'Add a heading…', 'section-collection' ) }
							allowedFormats={ [ 'core/bold', 'core/italic' ] }
						/>
					) }
					renderText={ () => (
						<RichText
							tagName="p"
							className="bpsc-cf-text"
							value={ attributes.content?.text }
							onChange={ ( v ) => setAttributes( { content: { ...attributes.content, text: v } } ) }
							placeholder={ __( 'Add a short text…', 'section-collection' ) }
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
