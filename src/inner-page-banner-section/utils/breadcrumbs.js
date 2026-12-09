import { useSelect } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';
import { __ } from '@wordpress/i18n';

const MAX_DEPTH = 8;

const plain = ( html ) => {
	const el = document.createElement( 'div' );
	el.innerHTML = String( html || '' );
	return ( el.textContent || '' ).trim();
};

/**
 * Editor-side breadcrumb for the post being edited, read from the
 * `core/editor` + `core` (core-data) stores. Returns `{ items, isLive }`:
 * `items` is `[ { label, url } ]` (last item has no url) and `isLive` is false
 * when there is no post (template editor, widgets) or the data is not loaded
 * yet, in which case a sample trail is returned instead.
 *
 * @param {Object} cfg `breadcrumb` attribute.
 * @return {{items: Array, isLive: boolean}} Trail.
 */
export const useBannerTrail = ( cfg = {} ) => {
	const showBlog = cfg?.showBlogPage;
	const data = useSelect( ( select ) => {
		const editor = select( 'core/editor' );
		const core = select( coreStore );
		const postType = editor?.getCurrentPostType?.();
		const postId = editor?.getCurrentPostId?.();
		if ( ! postType || ! postId ) {
			return { live: false };
		}

		const title = plain( editor.getEditedPostAttribute( 'title' ) );
		const ancestors = [];
		let resolved = true;

		if ( 'post' === postType ) {
			const ids = editor.getEditedPostAttribute( 'categories' ) || [];
			if ( ids.length ) {
				const terms = core.getEntityRecords( 'taxonomy', 'category', { include: ids, per_page: 100 } );
				if ( null === terms || undefined === terms ) {
					resolved = false;
				} else if ( terms.length ) {
					// Deepest category wins (the server prefers the primary one).
					let best = terms[ 0 ];
					terms.forEach( ( t ) => {
						if ( t.parent && ! best.parent ) best = t;
					} );
					const chain = [ { label: plain( best.name ), url: best.link } ];
					let parent = best.parent;
					for ( let i = 0; parent && i < MAX_DEPTH; i++ ) {
						const rec = core.getEntityRecord( 'taxonomy', 'category', parent );
						if ( ! rec ) {
							resolved = false;
							break;
						}
						chain.unshift( { label: plain( rec.name ), url: rec.link } );
						parent = rec.parent;
					}
					ancestors.push( ...chain );
				}
			}
			const site = core.getEntityRecord( 'root', 'site' );
			const blogId = site?.page_for_posts;
			// Same as Breadcrumbs.php: only when "Show the Blog page in post trails" is on (default on).
			if ( blogId && false !== showBlog ) {
				const blog = core.getEntityRecord( 'postType', 'page', blogId );
				if ( blog ) {
					ancestors.unshift( { label: plain( blog.title?.rendered ), url: blog.link } );
				}
			}
		} else {
			let parentId = editor.getEditedPostAttribute( 'parent' );
			for ( let i = 0; parentId && i < MAX_DEPTH; i++ ) {
				const rec = core.getEntityRecord( 'postType', postType, parentId );
				if ( ! rec ) {
					resolved = false;
					break;
				}
				ancestors.unshift( { label: plain( rec.title?.rendered ), url: rec.link } );
				parentId = rec.parent;
			}
		}

		return {
			live: true,
			resolved,
			title,
			ancestors,
			featured: editor.getEditedPostAttribute( 'featured_media' ),
		};
	}, [ showBlog ] );

	const homeLabel = cfg?.homeLabel || __( 'Home', 'section-collection' );
	const showHome = false !== cfg?.showHome;
	const showCurrent = false !== cfg?.showCurrent;
	const home = showHome ? [ { label: homeLabel, url: '#' } ] : [];

	let items;
	let isLive = false;
	if ( data.live && data.resolved ) {
		isLive = true;
		items = [ ...home, ...data.ancestors, { label: data.title || __( 'Untitled', 'section-collection' ), url: '' } ];
	} else {
		items = [
			...home,
			{ label: __( 'Parent page', 'section-collection' ), url: '#' },
			{ label: data.title || __( 'Page Title', 'section-collection' ), url: '' },
		];
	}
	if ( ! showCurrent ) items = items.slice( 0, -1 );

	// Collapse a long trail the same way the server does.
	const max = Number( cfg?.maxItems ) || 0;
	if ( max >= 3 && items.length > max ) {
		items = [ items[ 0 ], { label: '…', url: '' }, ...items.slice( -( max - 2 ) ) ];
	}

	return { items, isLive, featured: data.featured };
};

/** Live post title for the editor, with a placeholder outside the post editor. */
export const useEditedTitle = () =>
	useSelect( ( select ) => {
		const editor = select( 'core/editor' );
		if ( ! editor?.getCurrentPostId?.() ) return null;
		return plain( editor.getEditedPostAttribute( 'title' ) );
	}, [] );

/** Featured image URL for the post being edited ('' when none). */
export const useFeaturedUrl = ( enabled ) =>
	useSelect(
		( select ) => {
			if ( ! enabled ) return '';
			const id = select( 'core/editor' )?.getEditedPostAttribute?.( 'featured_media' );
			if ( ! id ) return '';
			return select( coreStore ).getMedia( id )?.source_url || '';
		},
		[ enabled ]
	);
