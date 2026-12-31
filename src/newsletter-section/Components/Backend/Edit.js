import { useState } from '@wordpress/element';
import { useBlockProps, RichText } from '@wordpress/block-editor';
import { withSelect } from '@wordpress/data';
import { __ } from '@wordpress/i18n';
import Settings from './Settings/Settings';
import Style from '../Common/Style';
import NewsletterSection from '../Common/NewsletterSection';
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
				<NewsletterSection
					attributes={ attributes }
					isEditor={ true }
					previewState={ previewState }
					renderHeading={ () => (
						<RichText
							tagName="h2"
							className="bpsc-nl-heading"
							value={ attributes.content?.heading }
							onChange={ ( v ) => setAttributes( { content: { ...attributes.content, heading: v } } ) }
							placeholder={ __( 'Add a heading…', 'section-collection' ) }
							allowedFormats={ [ 'core/bold', 'core/italic' ] }
						/>
					) }
					renderSubheading={ () => (
						<RichText
							tagName="p"
							className="bpsc-nl-subheading"
							value={ attributes.content?.subheading }
							onChange={ ( v ) => setAttributes( { content: { ...attributes.content, subheading: v } } ) }
							placeholder={ __( 'Add a sub-heading…', 'section-collection' ) }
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
