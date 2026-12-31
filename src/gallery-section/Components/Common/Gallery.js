import { __ } from '@wordpress/i18n';
import { getVars, getCols } from '../../utils/vars';
import { THEMES, LAYOUTS, RATIOS } from '../../utils/options';
import { fillVars } from '../../utils/fill';
import { itemSrc, itemRatio, itemCats, galleryCats } from '../../utils/items';
import { backgroundCSS } from '../../utils/background';

/**
 * React mirror of render.php. Keep the markup identical to the PHP output:
 * the class list, element order and attributes are the contract.
 *
 * Editor extras (never on the front end): the header text slots are render
 * props so Edit.js can make them editable; `filter` / `onFilter` and `limit` /
 * `onLoadMore` make the filter tabs and the "Load more" button work in the
 * preview. The section background comes from the bpl-tools Background control
 * through getBackgroundCSS() (utils/background.js), scoped to `id`.
 */
const Gallery = ( { attributes, id, filter = '*', onFilter, limit, onLoadMore, renderEyebrow, renderHeading, renderDesc, renderEmpty } ) => {
	const { themeStyle, sectionTag, ariaLabel, elements, content, layout, item: itemStyle, items } = attributes;

	const Tag = [ 'section', 'div' ].includes( sectionTag ) ? sectionTag : 'section';
	const theme = THEMES.includes( themeStyle?.theme ) ? themeStyle.theme : 'style-1';
	const type = LAYOUTS.includes( layout?.type ) ? layout.type : 'grid';
	const HeadingTag = [ 'h1', 'h2', 'h3' ].includes( content?.headingTag ) ? content.headingTag : 'h2';
	const click = [ 'lightbox', 'link', 'none' ].includes( content?.clickAction ) ? content.clickAction : 'lightbox';
	const capMode = [ 'hover', 'overlay', 'below' ].includes( itemStyle?.captionMode ) ? itemStyle.captionMode : 'hover';
	const fx = [ 'zoom', 'lift', 'gray', 'none' ].includes( itemStyle?.hoverEffect ) ? itemStyle.hoverEffect : 'zoom';
	const frame = Math.max( 0, Math.min( 40, parseInt( itemStyle?.frame, 10 ) || 0 ) );
	const per = Math.max( 1, Math.min( 60, parseInt( content?.perPage, 10 ) || 6 ) );

	const list = ( items || [] ).map( ( it, index ) => ( { it, index } ) ).filter( ( { it } ) => itemSrc( it ) );
	const cats = galleryCats( list.map( ( { it } ) => it ) );
	const showFilter = elements?.isFilter && cats.length > 0;
	const activeFilter = showFilter && cats.some( ( c ) => c.slug === filter ) ? filter : '*';
	const matching = list.filter( ( { it } ) => '*' === activeFilter || itemCats( it ).some( ( c ) => c.slug === activeFilter ) );
	const pageSize = limit || per;
	const paged = elements?.isLoadMore && matching.length > pageSize;
	const shown = paged ? pageSize : matching.length;
	const fill = 'featured' === type && shown > 1 ? fillVars( shown, getCols( layout ), RATIOS.includes( layout?.ratio ) ? layout.ratio : '4/3' ) : null;

	const classes = [ 'bpsc-gl-wrap', `bpsc-gl-${ theme }`, `bpsc-gl-layout-${ type }`, `bpsc-gl-head-${ 'left' === layout?.headAlign ? 'left' : 'center' }`, `bpsc-gl-cap-${ capMode }`, `bpsc-gl-fx-${ fx }` ];
	if ( frame > 0 ) classes.push( 'bpsc-gl-framed' );
	if ( 'none' !== click ) classes.push( 'bpsc-gl-clickable' );

	const hasHead = ( elements?.isEyebrow && content?.eyebrow ) || ( elements?.isHeading && content?.heading ) || ( elements?.isDesc && content?.desc );

	return (
		<>
		<style>{ `#${ id }{${ backgroundCSS( attributes.background ) }}` }</style>
		<Tag id={ id } className={ classes.join( ' ' ) } style={ getVars( attributes ) } aria-label={ ( 'div' !== Tag && ariaLabel ) || undefined }>
			<div className="bpsc-gl-inner">
				{ hasHead && (
					<div className="bpsc-gl-head">
						{ elements?.isEyebrow && content?.eyebrow && renderEyebrow() }
						{ elements?.isHeading && content?.heading && renderHeading( HeadingTag ) }
						{ elements?.isDesc && content?.desc && renderDesc() }
					</div>
				) }

				{ showFilter && (
					<div className="bpsc-gl-filters" role="group" aria-label={ __( 'Filter images', 'section-collection' ) }>
						{ [ { slug: '*', label: content?.allLabel || __( 'All', 'section-collection' ) }, ...cats ].map( ( c ) => (
							<button
								key={ c.slug }
								type="button"
								className={ `bpsc-gl-filter${ c.slug === activeFilter ? ' is-active' : '' }` }
								data-filter={ c.slug }
								aria-pressed={ c.slug === activeFilter ? 'true' : 'false' }
								onClick={ () => onFilter && onFilter( c.slug ) }
							>
								{ c.label }
							</button>
						) ) }
					</div>
				) }

				{ ! list.length && ( renderEmpty ? renderEmpty() : <p className="bpsc-gl-empty">{ __( 'No images yet.', 'section-collection' ) }</p> ) }

				{ list.length > 0 && (
					<div className="bpsc-gl-grid">
						{ matching.map( ( { it, index }, i ) => {
							if ( paged && i >= pageSize ) {
								return null;
							}
							const caption = String( it.caption || '' ).trim();
							const img = (
								<span className="bpsc-gl-media">
									<img className="bpsc-gl-img" src={ itemSrc( it ) } alt={ it.alt || caption } width={ it.width || undefined } height={ it.height || undefined } loading="lazy" decoding="async" />
								</span>
							);
							const hasLink = 'lightbox' === click || ( 'link' === click && it.link );
							return (
								<figure
									key={ `${ index }-${ it.id || it.url }` }
									className={ `bpsc-gl-item${ 0 === i ? ' bpsc-gl-lead' : '' }${ fill && i === shown - 1 ? ' bpsc-gl-fill' : '' }` }
									data-cats={ itemCats( it ).map( ( c ) => c.slug ).join( ' ' ) }
									style={ { '--bpsc-gl-r': Math.round( itemRatio( it ) * 10000 ) / 10000, ...( fill && i === shown - 1 ? fill : {} ) } }
								>
									{ hasLink ? (
										<a className="bpsc-gl-link" href={ 'lightbox' === click ? itemSrc( it ) : it.link } aria-haspopup={ 'lightbox' === click ? 'dialog' : undefined } onClick={ ( e ) => e.preventDefault() }>
											{ img }
										</a>
									) : (
										<div className="bpsc-gl-link">{ img }</div>
									) }
									{ elements?.isCaption && caption && (
										<figcaption className="bpsc-gl-cap">
											<span className="bpsc-gl-cap-text">{ caption }</span>
										</figcaption>
									) }
									</figure>
							);
						} ) }
					</div>
				) }

				{ paged && (
					<div className="bpsc-gl-foot">
						<button type="button" className="bpsc-gl-more" onClick={ () => onLoadMore && onLoadMore() }>
							{ content?.loadMoreText || __( 'Load more', 'section-collection' ) }
						</button>
					</div>
				) }
			</div>
		</Tag>
		</>
	);
};

export default Gallery;
