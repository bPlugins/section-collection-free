import { Notice } from '@wordpress/components';
import { __, sprintf } from '@wordpress/i18n';
import { ItemsPanel } from '../../../../../../bpl-tools/Components';
import { usePostCaps, usePostActions } from '../../../utils/manage';
import PostForm from './PostForm';

/**
 * One post inside the ItemsPanel. Keyed by id + modified time, so the fields
 * reload when the post is changed elsewhere (e.g. from a card's edit button).
 */
const PostItemSettings = ( { value, index } ) => {
	const post = value?.[ index ];
	const { canEdit } = usePostCaps( post?.id );
	if ( ! post ) {
		return null;
	}
	if ( false === canEdit ) {
		return (
			<Notice status="warning" isDismissible={ false }>
				{ __( 'You are not allowed to edit this post.', 'section-collection' ) }
			</Notice>
		);
	}
	return <PostForm key={ `${ post.id }-${ post.raw?.modified || '' }` } post={ post } compact />;
};

/**
 * Manage Posts panel: the posts shown in the section, as a bpl-tools ItemsPanel.
 * The items are real WordPress posts (not block attributes), so the panel's
 * add / duplicate / remove are routed to the REST API:
 * - Add New Post → the create popup;
 * - Duplicate    → a copy of the post, saved as a draft;
 * - Remove       → confirm, then move to the Trash.
 * The list order comes from the Query settings, so dragging does not reorder.
 *
 * @param {Object} props
 * @param {Array}  props.posts  Normalised posts from usePosts().
 * @param {Object} props.manage { canCreate, onAdd, onTrash } from Edit.js.
 */
const PostItems = ( { posts, manage } ) => {
	const { savePost, errorText } = usePostActions();

	const duplicate = async ( index ) => {
		const post = posts[ index ];
		if ( ! post || ! manage?.canCreate ) {
			return;
		}
		const raw = post.raw || {};
		try {
			await savePost( {
				/* translators: %s: title of the post being duplicated. */
				title: sprintf( __( '%s (copy)', 'section-collection' ), raw.title ?? post.title ),
				content: raw.content || '',
				excerpt: raw.excerpt || '',
				categories: raw.categories || [],
				featured_media: raw.featuredMedia || 0,
				status: 'draft',
			} );
		} catch ( e ) {
			// eslint-disable-next-line no-alert
			window.alert( errorText( e ) );
		}
	};

	return (
		<div className="bpsc-lp-items">
			<ItemsPanel
				value={ posts }
				onChange={ () => {} }
				ItemSettings={ PostItemSettings }
				itemLabel={ __( 'Post', 'section-collection' ) }
				title="title"
				design="sortable"
				minItem={ 0 }
				handleAdd={ () => manage?.onAdd() }
				handleCopy={ duplicate }
				handleDelete={ ( index ) => posts[ index ] && manage?.onTrash( posts[ index ] ) }
			/>
		</div>
	);
};

export default PostItems;
