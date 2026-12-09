import { useSelect, useDispatch } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';
import { store as noticesStore } from '@wordpress/notices';
import { createBlock, serialize } from '@wordpress/blocks';
import { escapeHTML } from '@wordpress/escape-html';
import { __, sprintf } from '@wordpress/i18n';

/**
 * Editor-only post management for the Blog Posts Section: create, quick-edit
 * and trash posts through the REST API (core-data). The front end is not
 * affected. Every action is checked against the current user's capabilities
 * by the REST API itself; the canUser() checks only hide buttons the user
 * could not use anyway.
 */

/** Plain text (one paragraph per blank-line-separated block) → paragraph blocks markup. */
export const textToBlocks = ( text ) =>
	serialize(
		String( text || '' )
			.split( /\n\s*\n/ )
			.map( ( p ) => p.trim() )
			.filter( Boolean )
			.map( ( p ) => createBlock( 'core/paragraph', { content: escapeHTML( p ).replace( /\n/g, '<br>' ) } ) )
	);

const errorText = ( error ) => ( error && error.message ) || __( 'Something went wrong. Please try again.', 'section-collection' );

export const useCanCreatePost = () => useSelect( ( select ) => select( coreStore ).canUser( 'create', 'posts' ), [] );

export const usePostCaps = ( id ) =>
	useSelect(
		( select ) => ( {
			canEdit: select( coreStore ).canUser( 'update', 'posts', id ),
			canTrash: select( coreStore ).canUser( 'delete', 'posts', id ),
		} ),
		[ id ]
	);

export const useCategories = () =>
	useSelect( ( select ) => select( coreStore ).getEntityRecords( 'taxonomy', 'category', { per_page: 100, orderby: 'name', order: 'asc', context: 'view' } ) || [], [] );

export const usePostActions = () => {
	const { saveEntityRecord, deleteEntityRecord, invalidateResolutionForStoreSelector } = useDispatch( coreStore );
	const { createSuccessNotice, createErrorNotice } = useDispatch( noticesStore );

	const refresh = () => invalidateResolutionForStoreSelector( 'getEntityRecords' );

	/**
	 * Create (no id) or update (id) a post. Resolves to true on success; on failure
	 * throws an Error whose message is shown in the form.
	 */
	const savePost = async ( data ) => {
		const isNew = ! data.id;
		const record = await saveEntityRecord( 'postType', 'post', data, { throwOnError: true } );
		if ( ! record ) {
			throw new Error( errorText() );
		}
		refresh();
		const published = 'publish' === record.status;
		createSuccessNotice(
			isNew
				? published
					? __( 'Post published.', 'section-collection' )
					: __( 'Draft saved. It shows in the section once you publish it.', 'section-collection' )
				: published
					? __( 'Post updated.', 'section-collection' )
					: __( 'Post saved as a draft and hidden from the section.', 'section-collection' ),
			{ type: 'snackbar' }
		);
		return true;
	};

	/** Move a post to the Trash (never a permanent delete). */
	const trashPost = async ( post ) => {
		try {
			await deleteEntityRecord( 'postType', 'post', post.id, {}, { throwOnError: true } );
			refresh();
			/* translators: %s: post title. */
			createSuccessNotice( sprintf( __( '"%s" moved to the Trash.', 'section-collection' ), post.title ), { type: 'snackbar' } );
			return true;
		} catch ( e ) {
			createErrorNotice( errorText( e ), { type: 'snackbar' } );
			return false;
		}
	};

	return { savePost, trashPost, errorText };
};
