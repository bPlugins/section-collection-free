import { useState } from '@wordpress/element';
import { Modal, Button, Spinner } from '@wordpress/components';
import { __, sprintf } from '@wordpress/i18n';
import { usePostActions } from '../../../utils/manage';

/** Confirm before moving a post to the Trash (it can be restored from Posts > Trash). */
const TrashModal = ( { post, onClose } ) => {
	const { trashPost } = usePostActions();
	const [ busy, setBusy ] = useState( false );

	const confirm = async () => {
		setBusy( true );
		await trashPost( post );
		onClose();
	};

	return (
		<Modal className="bpsc-lp-modal bpsc-lp-modal-small" title={ __( 'Move this post to the Trash?', 'section-collection' ) } onRequestClose={ () => ! busy && onClose() }>
			<p>
				{ sprintf(
					/* translators: %s: post title. */
					__( '"%s" will be removed from this section and from your site. You can restore it later from Posts > Trash.', 'section-collection' ),
					post.title
				) }
			</p>
			<div className="bpsc-lp-mf-actions">
				<span className="bpsc-lp-mf-spacer" />
				<Button variant="tertiary" onClick={ onClose } disabled={ busy }>
					{ __( 'Cancel', 'section-collection' ) }
				</Button>
				<Button variant="primary" isDestructive onClick={ confirm } disabled={ busy } aria-busy={ busy }>
					{ busy && <Spinner /> }
					{ __( 'Move to Trash', 'section-collection' ) }
				</Button>
			</div>
		</Modal>
	);
};

export default TrashModal;
