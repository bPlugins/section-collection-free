/**
 * Menu tree helpers — turn BOTH menu sources (the block's own "custom links"
 * tree and a WordPress nav menu) into ONE `MenuNode[]` shape the header parts
 * render, and mark the current page.
 *
 * MenuNode: { id, label, url, newTab, nofollow, type: 'link'|'dropdown'|'mega',
 *             badge, description, children: MenuNode[], mega?, current, ancestor }
 */

const MAX_DEPTH = 3;

const clampCols = ( n, fallback ) => Math.min( 4, Math.max( 2, parseInt( n, 10 ) || fallback || 3 ) );

function fromCustomNode( item, depth ) {
	// A top-level item explicitly set to "Link" never opens a panel, even if it still holds children.
	const isPlainLink = 0 === depth && 'link' === item?.type;
	const rawChildren = ! isPlainLink && Array.isArray( item?.children ) && depth < MAX_DEPTH - 1 ? item.children : [];
	const children = rawChildren.map( ( c ) => fromCustomNode( c, depth + 1 ) );
	let type = 'link';
	if ( depth === 0 && children.length ) {
		type = 'mega' === item.type ? 'mega' : 'dropdown';
	} else if ( children.length ) {
		type = 'dropdown';
	}
	const node = {
		id: String( item?.id ?? Math.random() ),
		label: item?.label || '',
		url: item?.url || '',
		newTab: !! item?.newTab,
		nofollow: !! item?.nofollow,
		type,
		badge: item?.badge || '',
		description: item?.description || '',
		children,
		current: false,
		ancestor: false,
	};
	if ( 'mega' === type ) {
		node.mega = {
			columns: clampCols( item?.mega?.columns, children.length ),
			width: [ 'container', 'full', 'auto' ].includes( item?.mega?.width ) ? item.mega.width : 'container',
			featured: item?.mega?.featured?.enabled ? item.mega.featured : null,
		};
	}
	return node;
}

export const normalizeCustom = ( items ) => ( Array.isArray( items ) ? items : [] ).map( ( i ) => fromCustomNode( i, 0 ) );

/**
 * WordPress flat list ( { id, parent, title, url, target, rel, classes[],
 * description } ) to a tree. Top-level items with the `bpsc-mega` CSS class
 * become mega menus: direct children are the columns, grandchildren the links.
 */
export function fromWpFlat( flat ) {
	const list = Array.isArray( flat ) ? flat : [];
	const byParent = {};
	list.forEach( ( it ) => {
		const p = String( it.parent || 0 );
		( byParent[ p ] = byParent[ p ] || [] ).push( it );
	} );

	const build = ( it, depth ) => {
		const classes = Array.isArray( it.classes ) ? it.classes.filter( Boolean ) : [];
		const kids = depth < MAX_DEPTH - 1 ? ( byParent[ String( it.id ) ] || [] ).map( ( c ) => build( c, depth + 1 ) ) : [];
		const isMega = depth === 0 && kids.length && classes.includes( 'bpsc-mega' );
		const colsClass = classes.find( ( c ) => /^bpsc-mega-cols-\d$/.test( c ) );
		const node = {
			id: String( it.id ),
			label: it.title || '',
			url: it.url || '',
			newTab: '_blank' === it.target,
			nofollow: String( it.rel || '' ).includes( 'nofollow' ),
			type: isMega ? 'mega' : kids.length ? 'dropdown' : 'link',
			badge: '',
			description: it.description || '',
			children: kids,
			current: false,
			ancestor: false,
		};
		if ( isMega ) {
			node.mega = {
				columns: clampCols( colsClass ? colsClass.slice( -1 ) : 0, kids.length ),
				width: classes.includes( 'bpsc-mega-full' ) ? 'full' : 'container',
				featured: null,
			};
		}
		return node;
	};

	return ( byParent[ '0' ] || [] ).map( ( it ) => build( it, 0 ) );
}

const parseUrl = ( url, base ) => {
	try {
		const u = new URL( url, base );
		if ( ! /^https?:$/.test( u.protocol ) ) return null;
		return {
			origin: u.origin,
			path: ( u.pathname.replace( /index\.php$/i, '' ).replace( /\/+$/, '' ) || '/' ).toLowerCase(),
			hash: u.hash,
		};
	} catch ( e ) {
		return null;
	}
};

/**
 * Mark `current` (exact page) and `ancestor` (parent of the current page, or a
 * path-prefix match such as /blog for /blog/post) on every node. Hash-only
 * links never count as the current page. Client-side only so it stays correct
 * under full-page caching.
 *
 * @param {Array}  nodes
 * @param {string} href  Usually window.location.href.
 * @return {Array} The same nodes (mutated).
 */
export function markCurrent( nodes, href ) {
	const here = parseUrl( href, href );
	if ( ! here ) return nodes;

	const walk = ( list ) => {
		let any = false;
		list.forEach( ( n ) => {
			n.current = false;
			n.ancestor = false;
			const raw = ( n.url || '' ).trim();
			const target = raw && ! raw.startsWith( '#' ) ? parseUrl( raw, href ) : null;
			let prefix = false;
			if ( target && target.origin === here.origin ) {
				n.current = target.path === here.path && ! target.hash;
				prefix = ! n.current && '/' !== target.path && here.path.startsWith( target.path + '/' );
			}
			const childHas = walk( n.children );
			n.ancestor = ! n.current && ( childHas || prefix );
			any = any || n.current || n.ancestor;
		} );
		return any;
	};
	walk( nodes );
	return nodes;
}

/** Does the node have a real, navigable URL (not empty / "#")? */
export const hasRealUrl = ( n ) => {
	const u = ( n?.url || '' ).trim();
	return '' !== u && '#' !== u;
};
