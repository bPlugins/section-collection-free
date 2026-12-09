import { useMemo, useId } from 'react';
import Style1 from '../Frontend/Style1';
import Style2 from '../Frontend/Style2';
import Style3 from '../Frontend/Style3';
import Style4 from '../Frontend/Style4';
import Style5 from '../Frontend/Style5';
import { normalizeCustom, fromWpFlat, markCurrent } from '../../utils/menuTree';

/**
 * Picks the layout for `themeStyle.theme` and prepares the shared data: the
 * normalised menu tree (custom links OR a WordPress menu), the current-page
 * marks, and a set of unique ids for every aria-controls relationship.
 *
 * @param {Object}  props
 * @param {Object}  props.attributes Block attributes (front end: includes `_runtime`).
 * @param {boolean} props.isEditor
 * @param {Object}  props.runtime    { homeUrl, siteName, siteLogo, searchAction, menuItems }
 * @param {Array}   props.wpItems    Editor only: flat items of the picked WordPress menu.
 * @param {Object}  props.preview    Editor only: forced preview states.
 * @param {boolean} props.forceDiv   Render the wrapper as <div> (nested banner).
 */
const HeaderSection = ( { attributes, isEditor, runtime = {}, wpItems, preview, forceDiv } ) => {
	const theme = attributes.themeStyle?.theme || 'style-1';
	const uid = useId().replace( /[^a-zA-Z0-9]/g, '' );
	const ids = { base: `bph${ uid }`, drawer: `bph${ uid }-drawer`, search: `bph${ uid }-search` };

	const useWp = 'wordpress' === attributes.menuSource?.type;
	const sourceItems = useWp ? wpItems || runtime.menuItems : attributes.menuItems;

	const nodes = useMemo( () => {
		const tree = useWp ? fromWpFlat( sourceItems ) : normalizeCustom( sourceItems );
		const fix = ( list ) => {
			list.forEach( ( n ) => {
				if ( '/' === n.url && runtime.homeUrl ) n.url = runtime.homeUrl;
				fix( n.children );
			} );
		};
		fix( tree );
		if ( ! isEditor && 'undefined' !== typeof window ) markCurrent( tree, window.location.href );
		// Editor: show the first item as the current page so the active-link styles can be previewed.
		if ( isEditor && tree[ 0 ] ) tree[ 0 ].current = true;
		return tree;
	}, [ useWp, sourceItems, runtime.homeUrl, isEditor ] );

	// Editor preview: which top-level item is forced open.
	let openId = null;
	if ( isEditor && preview?.dropdown ) openId = nodes.find( ( n ) => 'dropdown' === n.type )?.id || null;
	if ( isEditor && preview?.mega ) openId = nodes.find( ( n ) => 'mega' === n.type )?.id || null;

	const props = { attributes, isEditor, runtime, nodes, ids, preview, forceDiv, openId };

	return (
		<>
			{ 'style-1' === theme && <Style1 { ...props } /> }
			{ 'style-2' === theme && <Style2 { ...props } /> }
			{ 'style-3' === theme && <Style3 { ...props } /> }
			{ 'style-4' === theme && <Style4 { ...props } /> }
			{ 'style-5' === theme && <Style5 { ...props } /> }
		</>
	);
};

export default HeaderSection;
