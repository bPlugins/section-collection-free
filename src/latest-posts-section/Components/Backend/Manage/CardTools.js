import { Button } from '@wordpress/components';
import { __, sprintf } from '@wordpress/i18n';
import { pencil, trash } from '@wordpress/icons';
import { usePostCaps } from '../../../utils/manage';

/** Edit / Trash buttons on a card in the editor (only the ones the user may use). */
const CardTools = ( { post, onEdit, onTrash } ) => {
	const { canEdit, canTrash } = usePostCaps( post.id );
	if ( ! canEdit && ! canTrash ) {
		return null;
	}
	return (
		<div className="bpsc-lp-tools">
			{ canEdit && (
				/* translators: %s: post title. */
				<Button icon={ pencil } size="small" label={ sprintf( __( 'Edit "%s"', 'section-collection' ), post.title ) } showTooltip onClick={ () => onEdit( post ) } />
			) }
			{ canTrash && (
				/* translators: %s: post title. */
				<Button icon={ trash } size="small" isDestructive label={ sprintf( __( 'Move "%s" to the Trash', 'section-collection' ), post.title ) } showTooltip onClick={ () => onTrash( post ) } />
			) }
		</div>
	);
};

export default CardTools;
