import { useState } from '@wordpress/element';
import { useBlockProps, RichText, BlockControls } from '@wordpress/block-editor';
import { ToolbarGroup, ToolbarButton, Button } from '@wordpress/components';
import { withSelect } from '@wordpress/data';
import { __ } from '@wordpress/i18n';
import { plus } from '@wordpress/icons';
import Settings from './Settings/Settings';
import PostsGrid from '../Common/PostsGrid';
import CardTools from './Manage/CardTools';
import PostModal from './Manage/PostModal';
import TrashModal from './Manage/TrashModal';
import { usePosts } from '../../utils/posts';
import { useCanCreatePost } from '../../utils/manage';
import { getEditorDevice } from '../../../utils/editorDevice';

/**
 * Editor preview. The front end is rendered by PHP (render.php); here the same
 * markup is built in React from the posts fetched through core-data, so the
 * preview follows the query settings live without ServerSideRender.
 *
 * Editor only: posts can be added, quick-edited and moved to the Trash from
 * the section (toolbar "Add post", the Manage Posts panel, and the buttons on
 * each card). Nothing of this reaches the front end.
 */
const Edit = ( props ) => {
	const { attributes, setAttributes, device, isSelected } = props;
	const { content } = attributes;
	const { posts, isLoading } = usePosts( attributes );
	const canCreate = useCanCreatePost();

	// { mode: 'create' } | { mode: 'edit', post } | { mode: 'trash', post } | null
	const [ modal, setModal ] = useState( null );
	const close = () => setModal( null );
	const manage = {
		canCreate,
		onAdd: () => setModal( { mode: 'create' } ),
		onTrash: ( post ) => setModal( { mode: 'trash', post } ),
		posts,
		isLoading,
	};

	const renderAddFirst = () => (
		<p className="bpsc-lp-empty">
			<Button variant="primary" icon={ plus } onClick={ manage.onAdd }>
				{ __( 'Add your first post', 'section-collection' ) }
			</Button>
		</p>
	);

	const updateContent = ( field, value ) => setAttributes( { content: { ...content, [ field ]: value } } );

	return (
		<>
			<Settings { ...{ attributes, setAttributes, device, manage } } />

			{ canCreate && (
				<BlockControls>
					<ToolbarGroup>
						<ToolbarButton icon={ plus } label={ __( 'Add post', 'section-collection' ) } showTooltip onClick={ manage.onAdd } />
					</ToolbarGroup>
				</BlockControls>
			) }

			<div { ...useBlockProps() }>
				<PostsGrid
					attributes={ attributes }
					posts={ posts }
					isLoading={ isLoading }
					renderCardTools={ isSelected ? ( post ) => <CardTools post={ post } onEdit={ ( p ) => setModal( { mode: 'edit', post: p } ) } onTrash={ ( p ) => setModal( { mode: 'trash', post: p } ) } /> : null }
					renderEmptyAction={ canCreate ? renderAddFirst : null }
					renderEyebrow={ () => (
						<RichText
							tagName="p"
							className="bpsc-lp-eyebrow"
							value={ content?.eyebrow }
							onChange={ ( v ) => updateContent( 'eyebrow', v ) }
							placeholder={ __( 'Eyebrow text…', 'section-collection' ) }
							allowedFormats={ [] }
						/>
					) }
					renderHeading={ ( Tag ) => (
						<RichText
							tagName={ Tag }
							className="bpsc-lp-heading"
							value={ content?.heading }
							onChange={ ( v ) => updateContent( 'heading', v ) }
							placeholder={ __( 'Heading…', 'section-collection' ) }
							allowedFormats={ [] }
						/>
					) }
					renderDesc={ () => (
						<RichText
							tagName="p"
							className="bpsc-lp-desc"
							value={ content?.desc }
							onChange={ ( v ) => updateContent( 'desc', v ) }
							placeholder={ __( 'Add a short description…', 'section-collection' ) }
							allowedFormats={ [ 'core/bold', 'core/italic', 'core/link' ] }
						/>
					) }
				/>
			</div>

			{ modal && 'create' === modal.mode && <PostModal onClose={ close } /> }
			{ modal && 'edit' === modal.mode && <PostModal post={ modal.post } onClose={ close } /> }
			{ modal && 'trash' === modal.mode && <TrashModal post={ modal.post } onClose={ close } /> }
		</>
	);
};

export default withSelect( ( select ) => {
	return {
		device: getEditorDevice( select ),
	};
} )( Edit );
