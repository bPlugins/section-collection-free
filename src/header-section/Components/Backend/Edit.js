import { useEffect, useMemo, useRef, useState } from '@wordpress/element';
import { useBlockProps, BlockControls } from '@wordpress/block-editor';
import { useSelect, withSelect } from '@wordpress/data';
import { Notice, ToolbarGroup, ToolbarDropdownMenu } from '@wordpress/components';
import apiFetch from '@wordpress/api-fetch';
import { decodeEntities } from '@wordpress/html-entities';
import { __ } from '@wordpress/i18n';
import Settings from './Settings/Settings';
import Style from '../Common/Style';
import HeaderSection from '../Common/HeaderSection';
import { getEditorDevice } from '../../../utils/editorDevice';

const DEFAULT_PREVIEW = { state: 'default', drawer: false, search: false, dropdown: false, mega: false };

/** Flat items of a WordPress menu, in the same shape render.php sends to the front end. */
function useWpMenuItems( menuId, enabled ) {
	const [ items, setItems ] = useState( null );
	useEffect( () => {
		if ( ! enabled || ! menuId ) {
			setItems( null );
			return undefined;
		}
		let alive = true;
		apiFetch( { path: `/wp/v2/menu-items?menus=${ menuId }&per_page=100&context=edit&orderby=menu_order&order=asc` } )
			.then( ( res ) => {
				if ( ! alive ) return;
				setItems(
					( res || [] ).map( ( it ) => ( {
						id: it.id,
						parent: it.parent || 0,
						title: decodeEntities( it.title?.raw ?? it.title?.rendered ?? '' ),
						url: it.url || '',
						target: it.target || '',
						rel: Array.isArray( it.xfn ) ? it.xfn.join( ' ' ) : it.xfn || '',
						classes: Array.isArray( it.classes ) ? it.classes : String( it.classes || '' ).split( ' ' ),
						description: it.description || '',
					} ) )
				);
			} )
			.catch( () => alive && setItems( [] ) );
		return () => {
			alive = false;
		};
	}, [ menuId, enabled ] );
	return items;
}

/**
 * The editor canvas stays inert (links never navigate, the interaction engine
 * is NOT started, position is never fixed/sticky) but every state can be
 * previewed from the toolbar: scrolled, transparent, search, dropdown, mega
 * panel and the mobile drawer rendered inline inside the canvas.
 */
const Edit = ( props ) => {
	const { attributes, setAttributes, clientId, device } = props;
	const rootRef = useRef( null );
	const [ preview, setPreview ] = useState( DEFAULT_PREVIEW );
	const [ nestedDom, setNestedDom ] = useState( false );
	const [ hideHomeNotice, setHideHomeNotice ] = useState( () => {
		try {
			return !! window.localStorage.getItem( 'bpscHeaderNoticeDismissed' );
		} catch ( e ) {
			return false;
		}
	} );

	const { isBlockTheme, postType, index, rootId, siteName, siteUrl, logoUrl, logoAlt, hasHeaderParent } = useSelect(
		( select ) => {
			const core = select( 'core' );
			const be = select( 'core/block-editor' );
			const site = core.getEntityRecord?.( 'root', 'site' );
			const media = site?.site_logo ? core.getMedia?.( site.site_logo ) : null;
			const parents = be.getBlockParents( clientId ) || [];
			return {
				isBlockTheme: core.getCurrentTheme?.()?.is_block_theme,
				postType: select( 'core/editor' )?.getCurrentPostType?.(),
				index: be.getBlockIndex( clientId ),
				rootId: be.getBlockRootClientId( clientId ),
				siteName: site?.title || '',
				siteUrl: site?.url || '',
				logoUrl: media?.source_url || '',
				logoAlt: media?.alt_text || '',
				hasHeaderParent: parents.some( ( id ) => {
					const b = be.getBlock( id );
					return b && ( 'core/template-part' === b.name || 'header' === b.attributes?.tagName );
				} ),
			};
		},
		[ clientId ]
	);

	// A <header> inside another banner would be a second landmark: render a div instead.
	useEffect( () => {
		const el = rootRef.current;
		setNestedDom( !! el?.parentElement?.closest( 'header, [role="banner"]' ) );
	}, [ clientId, rootId ] );
	const forceDiv = nestedDom || hasHeaderParent || 'wp_template_part' === postType;

	const runtime = useMemo(
		() => ( {
			homeUrl: siteUrl ? `${ siteUrl.replace( /\/+$/, '' ) }/` : '/',
			siteName,
			siteLogo: { url: logoUrl, alt: logoAlt },
			searchAction: siteUrl ? `${ siteUrl.replace( /\/+$/, '' ) }/` : '/',
		} ),
		[ siteUrl, siteName, logoUrl, logoAlt ]
	);

	const isWp = 'wordpress' === attributes.menuSource?.type;
	const wpItems = useWpMenuItems( attributes.menuSource?.menuId, isWp );

	const pick = ( patch ) => setPreview( { ...DEFAULT_PREVIEW, ...patch } );
	const controls = [
		{ title: __( 'Default', 'section-collection' ), isActive: 'default' === preview.state && ! preview.drawer && ! preview.search && ! preview.dropdown && ! preview.mega, onClick: () => pick( {} ) },
		{ title: __( 'Scrolled (sticky look)', 'section-collection' ), isActive: 'scrolled' === preview.state, onClick: () => pick( { state: 'scrolled' } ) },
		{ title: __( 'Transparent over hero', 'section-collection' ), isActive: 'transparent' === preview.state, onClick: () => pick( { state: 'transparent' } ) },
		{ title: __( 'Dropdown open', 'section-collection' ), isActive: preview.dropdown, onClick: () => pick( { dropdown: true } ) },
		{ title: __( 'Mega panel open', 'section-collection' ), isActive: preview.mega, onClick: () => pick( { mega: true } ) },
		{ title: __( 'Search open', 'section-collection' ), isActive: preview.search, onClick: () => pick( { search: true } ) },
		{ title: __( 'Mobile drawer open', 'section-collection' ), isActive: preview.drawer, onClick: () => pick( { drawer: true } ) },
	];

	// ── Notices (canvas only) ──
	const notices = [];
	if ( ! hideHomeNotice && 'wp_template_part' !== postType ) {
		notices.push( {
			key: 'where',
			status: 'info',
			dismissible: true,
			text: __( 'A header block only affects the page it is on. For a site-wide header, add it to your Header template part (Appearance > Editor > Patterns > Header) or save it as a Synced Pattern and insert that on each page.', 'section-collection' ),
		} );
	}
	if ( false === isBlockTheme ) {
		notices.push( attributes.compat?.hideThemeHeader
			? {
				key: 'classic',
				status: 'info',
				text: __( 'Your theme prints its own header. It is hidden on pages that use this block (Compatibility > Hide my theme header); the rule never hides this header itself.', 'section-collection' ),
			}
			: {
				key: 'classic',
				status: 'warning',
				text: __( 'Your theme prints its own header, so visitors will see two. Turn on Compatibility > Hide my theme header, or use a theme with a blank header.', 'section-collection' ),
			} );
	}
	if ( attributes.behavior?.transparent?.enabled && ( rootId || 0 !== index ) ) {
		notices.push( {
			key: 'transparent',
			status: 'warning',
			text: __( 'Transparent over the hero works best when this is the first block on the page. Put your Hero directly below it, and add top padding to the Hero or turn on "Reserve space under the header".', 'section-collection' ),
		} );
	}
	if ( forceDiv ) {
		notices.push( {
			key: 'nested',
			status: 'info',
			text: __( 'This block sits inside another header, so it renders as a div to avoid two banner landmarks for screen readers.', 'section-collection' ),
		} );
	}
	if ( isWp && ! attributes.menuSource?.menuId ) {
		notices.push( { key: 'nomenu', status: 'warning', text: __( 'Pick a WordPress menu in Menu > Menu source.', 'section-collection' ) } );
	} else if ( isWp && null !== wpItems && ! wpItems.length ) {
		notices.push( { key: 'emptymenu', status: 'warning', text: __( 'No items in this menu yet. Add some in Appearance > Menus.', 'section-collection' ) } );
	}
	if ( ! isWp && ( attributes.menuItems || [] ).some( ( m ) => 'mega' === m.type && ( m.children || [] ).length < 2 ) ) {
		notices.push( { key: 'mega', status: 'warning', text: __( 'A mega menu item needs at least 2 columns to look right.', 'section-collection' ) } );
	}

	const dismissHome = () => {
		setHideHomeNotice( true );
		try {
			window.localStorage.setItem( 'bpscHeaderNoticeDismissed', '1' );
		} catch ( e ) { /* storage unavailable */ }
	};

	const blockProps = useBlockProps( {
		ref: rootRef,
		className: 'transparent' === preview.state ? 'bpsc-header-preview-dark' : undefined,
	} );

	return (
		<>
			<Settings { ...{ attributes, setAttributes, device } } />

			<BlockControls>
				<ToolbarGroup>
					<ToolbarDropdownMenu icon="visibility" label={ __( 'Preview state', 'section-collection' ) } controls={ controls } />
				</ToolbarGroup>
			</BlockControls>

			<div { ...blockProps }>
				<Style attributes={ attributes } id={ `block-${ clientId }` } />
				<HeaderSection attributes={ attributes } isEditor={ true } runtime={ runtime } wpItems={ wpItems } preview={ preview } forceDiv={ forceDiv } />
				{ notices.length > 0 && (
					<div className="bpsc-header-editor-notices">
						{ notices.map( ( n ) => (
							<Notice key={ n.key } status={ n.status } isDismissible={ !! n.dismissible } onRemove={ 'where' === n.key ? dismissHome : undefined }>
								{ n.text }
							</Notice>
						) ) }
					</div>
				) }
			</div>
		</>
	);
};

export default withSelect( ( select ) => {
	return {
		device: getEditorDevice( select ),
	};
} )( Edit );
