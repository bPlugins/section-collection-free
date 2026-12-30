import { useBlockProps, RichText } from '@wordpress/block-editor';
import { withSelect } from '@wordpress/data';
import { __ } from '@wordpress/i18n';
import Settings from './Settings/Settings';
import ComparisonTable from '../Common/ComparisonTable';
import { getEditorDevice } from '../../../utils/editorDevice';

/**
 * Editor preview. The front end is rendered by PHP (render.php); here the same
 * markup is built in React (Components/Common/ComparisonTable.js). The header
 * is edited in place; columns and rows are edited in the sidebar.
 */
const Edit = ( props ) => {
	const { attributes, setAttributes, device, clientId } = props;
	const { content } = attributes;

	const updateContent = ( field, value ) => setAttributes( { content: { ...content, [ field ]: value } } );

	return (
		<>
			<Settings { ...{ attributes, setAttributes, device } } />

			<div { ...useBlockProps() }>
				<ComparisonTable
					attributes={ attributes }
					id={ `bpsc-ct-${ clientId }` }
					renderEyebrow={ () => (
						<RichText
							tagName="p"
							className="bpsc-ct-eyebrow"
							value={ content?.eyebrow }
							onChange={ ( v ) => updateContent( 'eyebrow', v ) }
							placeholder={ __( 'Eyebrow text…', 'section-collection' ) }
							allowedFormats={ [] }
						/>
					) }
					renderHeading={ ( Tag ) => (
						<RichText
							tagName={ Tag }
							className="bpsc-ct-heading"
							value={ content?.heading }
							onChange={ ( v ) => updateContent( 'heading', v ) }
							placeholder={ __( 'Heading…', 'section-collection' ) }
							allowedFormats={ [] }
						/>
					) }
					renderDesc={ () => (
						<RichText
							tagName="p"
							className="bpsc-ct-desc"
							value={ content?.desc }
							onChange={ ( v ) => updateContent( 'desc', v ) }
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
