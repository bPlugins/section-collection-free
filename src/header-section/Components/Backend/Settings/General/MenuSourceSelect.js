import { __ } from '@wordpress/i18n';
import { useSelect } from '@wordpress/data';
import { SelectControl, Spinner } from '@wordpress/components';
import { Notice } from '../../../../../../../bpl-tools/Components';

/**
 * Editor-only picker for a WordPress menu (Appearance > Menus). Uses the core
 * data `root/menu` entity, so it works in classic and block themes alike.
 */
const MenuSourceSelect = ( { menuId, onChange } ) => {
	const { menus, loading } = useSelect( ( select ) => {
		const query = { per_page: -1 };
		return {
			menus: select( 'core' ).getEntityRecords( 'root', 'menu', query ),
			loading: select( 'core' ).isResolving( 'getEntityRecords', [ 'root', 'menu', query ] ),
		};
	}, [] );

	const options = [
		{ label: __( 'Select a menu...', 'section-collection' ), value: 0 },
		...( menus || [] ).map( ( m ) => ( { label: m.name, value: m.id } ) ),
	];

	return (
		<>
			{ loading && <Spinner /> }
			<SelectControl
				className="mt10"
				label={ __( 'WordPress menu', 'section-collection' ) }
				value={ menuId || 0 }
				options={ options }
				onChange={ ( v ) => onChange( parseInt( v, 10 ) || 0 ) }
			/>
			{ ! loading && menus && ! menus.length && (
				<Notice className="mt10" status="warning">
					{ __( 'No menus found yet.', 'section-collection' ) } <a href="nav-menus.php" target="_blank" rel="noreferrer">{ __( 'Create one in Appearance > Menus', 'section-collection' ) }</a>
				</Notice>
			) }
			<Notice className="mt10" status="info">
				{ __( 'Mega menu from a WordPress menu: give a top-level item the CSS class bpsc-mega (add bpsc-mega-cols-3 or bpsc-mega-full if you like). Its sub-items become columns and their sub-items the links. Enable "CSS Classes" under Screen Options in Appearance > Menus.', 'section-collection' ) }{ ' ' }
				<a href="nav-menus.php" target="_blank" rel="noreferrer">{ __( 'Edit menus', 'section-collection' ) }</a>
			</Notice>
		</>
	);
};

export default MenuSourceSelect;
