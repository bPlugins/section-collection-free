import { Fragment } from '@wordpress/element';
import { Spinner } from '@wordpress/components';
import { __, _n, sprintf } from '@wordpress/i18n';
import { getVars } from '../../utils/vars';

const noNav = ( e ) => e.preventDefault();

/**
 * React mirror of render.php. Keep the markup identical to the PHP output:
 * the class list, element order and attributes are the contract.
 *
 * The header text slots are render props so Edit.js can make them editable.
 */
const PostsGrid = ( { attributes, posts, isLoading, renderEyebrow, renderHeading, renderDesc, renderCardTools, renderEmptyAction } ) => {
	const { themeStyle, sectionTag, ariaLabel, elements, content, layout, card } = attributes;

	const Tag = [ 'section', 'div' ].includes( sectionTag ) ? sectionTag : 'section';
	const theme = [ 'style-1', 'style-2', 'style-3', 'style-4' ].includes( themeStyle?.theme ) ? themeStyle.theme : 'style-1';
	const HeadingTag = [ 'h1', 'h2', 'h3' ].includes( content?.headingTag ) ? content.headingTag : 'h2';
	const TitleTag = [ 'h2', 'h3', 'h4' ].includes( content?.titleTag ) ? content.titleTag : 'h3';
	const noImage = 'hide' === content?.noImage ? 'hide' : 'placeholder';

	const classes = [ 'bpsc-lp-wrap', `bpsc-lp-${ theme }`, `bpsc-lp-head-${ 'left' === layout?.headAlign ? 'left' : 'center' }` ];
	if ( false !== layout?.equalHeight ) classes.push( 'bpsc-lp-equal' );
	if ( card?.hoverLift ) classes.push( 'bpsc-lp-lift' );
	if ( card?.imageZoom ) classes.push( 'bpsc-lp-zoom' );

	const hasHead = ( elements?.isEyebrow && content?.eyebrow ) || ( elements?.isHeading && content?.heading ) || ( elements?.isDesc && content?.desc );
	const moreText = content?.readMoreText || __( 'Read more', 'section-collection' );
	const showBtn = elements?.isButton && content?.buttonText;

	return (
		<Tag className={ classes.join( ' ' ) } style={ getVars( attributes ) } aria-label={ ( 'div' !== Tag && ariaLabel ) || undefined }>
			<div className="bpsc-lp-inner">
				{ hasHead && (
					<div className="bpsc-lp-head">
						{ elements?.isEyebrow && content?.eyebrow && renderEyebrow() }
						{ elements?.isHeading && content?.heading && renderHeading( HeadingTag ) }
						{ elements?.isDesc && content?.desc && renderDesc() }
					</div>
				) }

				{ isLoading && (
					<p className="bpsc-lp-empty">
						<Spinner />
					</p>
				) }

				{ ! isLoading && ! posts.length && <p className="bpsc-lp-empty">{ content?.emptyText || __( 'No posts yet.', 'section-collection' ) }</p> }
				{ ! isLoading && ! posts.length && renderEmptyAction && renderEmptyAction() }

				{ ! isLoading && posts.length > 0 && (
					<div className="bpsc-lp-grid">
						{ posts.map( ( post ) => {
							const hasMedia = elements?.isImage && ( post.img || 'placeholder' === noImage );
							const meta = [];
							if ( elements?.isAuthor && post.author ) {
								/* translators: %s: author display name. */
								meta.push( <span key="author" className="bpsc-lp-author">{ sprintf( __( 'By %s', 'section-collection' ), post.author ) }</span> );
							}
							if ( elements?.isDate ) {
								meta.push(
									<time key="date" className="bpsc-lp-date" dateTime={ post.dateIso }>
										{ post.dateText }
									</time>
								);
							}
							if ( elements?.isReadTime ) {
								/* translators: %d: reading time in minutes. */
								meta.push( <span key="read" className="bpsc-lp-read">{ sprintf( _n( '%d min read', '%d min read', post.minutes, 'section-collection' ), post.minutes ) }</span> );
							}
							if ( elements?.isComments ) {
								/* translators: %d: number of comments. */
								meta.push( <span key="comments" className="bpsc-lp-comments">{ sprintf( _n( '%d comment', '%d comments', post.comments, 'section-collection' ), post.comments ) }</span> );
							}
							return (
								<article key={ post.id } className={ `bpsc-lp-card${ hasMedia ? '' : ' bpsc-lp-no-media' }` }>
									{ renderCardTools && renderCardTools( post ) }
									{ hasMedia && (
										<a className="bpsc-lp-media" href={ post.link } tabIndex={ -1 } aria-hidden="true" onClick={ noNav }>
											{ post.img ? <img className="bpsc-lp-img" src={ post.img } alt="" loading="lazy" /> : <span className="bpsc-lp-ph">{ Array.from( post.title.trim() )[ 0 ] || '' }</span> }
										</a>
									) }
									<div className="bpsc-lp-body">
										{ elements?.isCategory && post.cat && (
											<div className="bpsc-lp-cats">
												<a className="bpsc-lp-cat" href={ post.cat.link } onClick={ noNav }>{ post.cat.name }</a>
											</div>
										) }
										{ elements?.isTitle && (
											<TitleTag className="bpsc-lp-title">
												<a href={ post.link } onClick={ noNav }>{ post.title }</a>
											</TitleTag>
										) }
										{ elements?.isExcerpt && post.excerpt && <p className="bpsc-lp-excerpt">{ post.excerpt }</p> }
										{ meta.length > 0 && (
											<div className="bpsc-lp-meta">
												{ meta.map( ( item, i ) => (
													<Fragment key={ item.key }>
														{ item }
														{ i < meta.length - 1 && <span className="bpsc-lp-sep" aria-hidden="true">·</span> }
													</Fragment>
												) ) }
											</div>
										) }
										{ elements?.isReadMore && (
											<a className="bpsc-lp-more" href={ post.link } onClick={ noNav }>
												{ moreText }
												<span className="screen-reader-text">{ ' ' + sprintf( /* translators: %s: post title. */ __( 'about %s', 'section-collection' ), post.title ) }</span>
											</a>
										) }
									</div>
								</article>
							);
						} ) }
					</div>
				) }

				{ showBtn && (
					<div className="bpsc-lp-foot">
						<a className="bpsc-lp-btn" href={ content?.buttonUrl?.url || '#' } onClick={ noNav }>
							{ content.buttonText }
						</a>
					</div>
				) }
			</div>
		</Tag>
	);
};

export default PostsGrid;
