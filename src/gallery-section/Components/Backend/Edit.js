import { useState, useEffect } from '@wordpress/element';
import { useBlockProps, RichText } from '@wordpress/block-editor';
import { withSelect } from '@wordpress/data';
import { __ } from '@wordpress/i18n';
import Settings from './Settings/Settings';
import Gallery from '../Common/Gallery';
import { getEditorDevice } from '../../../utils/editorDevice';

/**
 * Editor preview. The front end is rendered by PHP (render.php); here the same
 * markup is built in React (Components/Common/Gallery.js). Images are added in
 * General → Images. The filter tabs and the "Load more" button work in the
 * preview just like on the published page.
 */
const Edit = ( props ) => {
	const { attributes, setAttributes, device, clientId } = props;
	const { content, elements } = attributes;
	const per = Math.max( 1, Math.min( 60, parseInt( content?.perPage, 10 ) || 6 ) );

	const [ filter, setFilter ] = useState( '*' );
	const [ limit, setLimit ] = useState( per );

	// Start again from the first page when the page size, the button or the tab changes.
	useEffect( () => setLimit( per ), [ per, elements?.isLoadMore, filter ] );

	const updateContent = ( field, value ) => setAttributes( { content: { ...content, [ field ]: value } } );

	return (
		<>
			<Settings { ...{ attributes, setAttributes, device } } />

			<div { ...useBlockProps() }>
				<Gallery
					attributes={ attributes }
					id={ `bpsc-gl-${ clientId }` }
					filter={ filter }
					onFilter={ setFilter }
					limit={ limit }
					onLoadMore={ () => setLimit( ( l ) => l + per ) }
					renderEmpty={ () => <p className="bpsc-gl-empty">{ __( 'No images yet. Add them in General → Images.', 'section-collection' ) }</p> }
					renderEyebrow={ () => (
						<RichText
							tagName="p"
							className="bpsc-gl-eyebrow"
							value={ content?.eyebrow }
							onChange={ ( v ) => updateContent( 'eyebrow', v ) }
							placeholder={ __( 'Eyebrow text…', 'section-collection' ) }
							allowedFormats={ [] }
						/>
					) }
					renderHeading={ ( Tag ) => (
						<RichText
							tagName={ Tag }
							className="bpsc-gl-heading"
							value={ content?.heading }
							onChange={ ( v ) => updateContent( 'heading', v ) }
							placeholder={ __( 'Heading…', 'section-collection' ) }
							allowedFormats={ [] }
						/>
					) }
					renderDesc={ () => (
						<RichText
							tagName="p"
							className="bpsc-gl-desc"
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
