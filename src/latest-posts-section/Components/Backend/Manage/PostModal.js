import { Modal } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import PostForm from './PostForm';

/** Popup around PostForm: create a post, or quick-edit one from a card. */
const PostModal = ( { post, onClose } ) => (
	<Modal className="bpsc-lp-modal" title={ post ? __( 'Edit post', 'section-collection' ) : __( 'Add a new post', 'section-collection' ) } onRequestClose={ onClose }>
		<PostForm post={ post } onDone={ onClose } onCancel={ onClose } />
	</Modal>
);

export default PostModal;
