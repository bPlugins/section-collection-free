import { getBannerVars } from '../../utils/functions';
import Breadcrumb from './Breadcrumb';

/**
 * React mirror of render.php. Keep the markup identical to the PHP output:
 * the class list, element order and attributes are the contract.
 *
 * Text slots are passed in as render props so Edit.js can make them editable.
 */
const Banner = ( { attributes, imageUrl, trail, renderEyebrow, renderTitle, renderDescription, note } ) => {
	const { themeStyle, sectionTag, ariaLabel, elements, content, breadcrumb, layout, background, overlay, crumbStyle } = attributes;

	const Tag = [ 'section', 'div', 'header' ].includes( sectionTag ) ? sectionTag : 'section';
	const theme = themeStyle?.theme || 'style-1';
	const pos = [ 'above', 'below', 'split' ].includes( breadcrumb?.position ) ? breadcrumb.position : 'below';

	const classes = [
		'bpsc-ipb-wrap',
		`bpsc-ipb-${ theme }`,
		`bpsc-ipb-align-${ 'left' === layout?.align ? 'left' : 'center' }`,
		`bpsc-ipb-valign-${ [ 'top', 'bottom' ].includes( layout?.vAlign ) ? layout.vAlign : 'middle' }`,
		`bpsc-ipb-crumbs-${ pos }`,
	];
	if ( 'image' === background?.type && background?.parallax ) classes.push( 'bpsc-ipb-parallax' );
	if ( 'image' === background?.type && imageUrl ) classes.push( 'bpsc-ipb-has-image' );
	if ( crumbStyle?.chipOn ) classes.push( 'bpsc-ipb-chip' );

	const vars = getBannerVars( attributes, 'image' === background?.type ? imageUrl : '' );
	// Show the button as soon as it is on and has text; the link can be added later.
	const hasBtn = ( on, text ) => on && text;
	const btn1 = hasBtn( elements?.isBtnOne, content?.btnOneText, content?.btnOneUrl );
	const btn2 = hasBtn( elements?.isBtnTwo, content?.btnTwoText, content?.btnTwoUrl );
	const HeadingTag = [ 'h1', 'h2', 'h3', 'div' ].includes( content?.titleTag ) ? content.titleTag : 'h1';

	return (
		<Tag className={ classes.join( ' ' ) } style={ vars } aria-label={ ( 'div' !== Tag && ariaLabel ) || undefined }>
			<div className="bpsc-ipb-bg" aria-hidden="true" />
			{ overlay?.on && <div className="bpsc-ipb-overlay" aria-hidden="true" /> }
			{ elements?.isShapes && (
				<div className="bpsc-ipb-shapes" aria-hidden="true">
					<span className="bpsc-ipb-shape bpsc-ipb-shape-1" />
					<span className="bpsc-ipb-shape bpsc-ipb-shape-2" />
					<span className="bpsc-ipb-shape bpsc-ipb-shape-3" />
					<span className="bpsc-ipb-shape bpsc-ipb-shape-4" />
				</div>
			) }
			<div className="bpsc-ipb-inner">
				<div className="bpsc-ipb-row">
					{ elements?.isBreadcrumb && <Breadcrumb items={ trail } config={ breadcrumb } /> }
					<div className="bpsc-ipb-copy">
						{ elements?.isEyebrow && renderEyebrow() }
						{ elements?.isTitle && renderTitle( HeadingTag ) }
						{ elements?.isDescription && renderDescription() }
						{ ( btn1 || btn2 ) && (
							<div className="bpsc-ipb-actions">
								{ btn1 && (
									<a className="bpsc-ipb-btn bpsc-ipb-btn-1" href={ content?.btnOneUrl?.url || '#' } tabIndex={ -1 } onClick={ ( e ) => e.preventDefault() }>
										{ content.btnOneText }
									</a>
								) }
								{ btn2 && (
									<a className="bpsc-ipb-btn bpsc-ipb-btn-2" href={ content?.btnTwoUrl?.url || '#' } tabIndex={ -1 } onClick={ ( e ) => e.preventDefault() }>
										{ content.btnTwoText }
									</a>
								) }
							</div>
						) }
					</div>
				</div>
				{ note }
			</div>
		</Tag>
	);
};

export default Banner;
