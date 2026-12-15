import { __ } from '@wordpress/i18n';
import { getVars, getColumns } from '../../utils/vars';
import { THEMES, LAYOUTS } from '../../utils/options';
import { backgroundCSS } from '../../utils/background';
import { ICON_PATHS } from '../../utils/icons';
import { plain, getCell, getGroups } from '../../utils/model';

/** Text a screen reader hears for an icon cell (twin of bpsc_ct_sr_text()). */
const srText = ( type, c ) => {
	if ( 'yes' === type ) return plain( c.yesText ) || __( 'Included', 'section-collection' );
	if ( 'no' === type ) return plain( c.noText ) || __( 'Not included', 'section-collection' );
	return plain( c.partialText ) || __( 'Partly', 'section-collection' );
};

/** One cell value: icon + hidden words + optional text (PHP twin: bpsc_ct_value()). */
const Value = ( { cell, c } ) => {
	if ( 'empty' === cell.type ) return null;
	if ( 'text' === cell.type ) {
		return (
			<span className="bpsc-ct-val is-text">
				<span className="bpsc-ct-val-text">{ cell.text }</span>
			</span>
		);
	}
	return (
		<span className={ `bpsc-ct-val is-${ cell.type }` }>
			<span className="bpsc-ct-icon" aria-hidden="true">
				<svg viewBox="0 0 24 24" focusable="false">
					<path d={ ICON_PATHS[ cell.type ] } />
				</svg>
			</span>
			<span className="bpsc-ct-sr">{ srText( cell.type, c ) }</span>
			{ cell.text && <span className="bpsc-ct-val-text">{ cell.text }</span> }
		</span>
	);
};

/**
 * React mirror of render.php. Keep the markup identical to the PHP output:
 * the class list, element order and attributes are the contract.
 *
 * Editor extras (never on the front end): the header text slots are render
 * props so Edit.js can make them editable.
 */
const ComparisonTable = ( { attributes, id, renderEyebrow, renderHeading, renderDesc } ) => {
	const { themeStyle, sectionTag, ariaLabel, elements: el = {}, content: c = {}, layout, rows } = attributes;

	const Tag = [ 'section', 'div' ].includes( sectionTag ) ? sectionTag : 'section';
	const theme = THEMES.includes( themeStyle?.theme ) ? themeStyle.theme : 'style-1';
	const type = LAYOUTS.includes( layout?.type ) ? layout.type : 'table';
	const mobile = 'scroll' === layout?.mobile ? 'scroll' : 'stack';
	const icons = 'plain' === layout?.icons ? 'plain' : 'circle';
	const HeadingTag = [ 'h1', 'h2', 'h3' ].includes( c.headingTag ) ? c.headingTag : 'h2';
	const TitleTag = `h${ Math.min( 6, parseInt( HeadingTag.slice( 1 ), 10 ) + 1 ) }`;

	const columns = getColumns( attributes.columns, el.isLogo ).map( ( col ) => ( {
		...col,
		name: plain( col.name ),
		badge: el.isBadge ? plain( col.badge ) : '',
		logo: el.isLogo ? col.logo?.url || '' : '',
		btnText: el.isButtons ? plain( col.btnText ) : '',
	} ) );
	const anyHl = columns.some( ( col ) => col.highlight );
	const hasButtons = columns.some( ( col ) => col.btnText );
	const groups = getGroups( rows );
	const note = el.isNote ? plain( c.note ) : '';

	const classes = [ 'bpsc-ct-wrap', `bpsc-ct-${ theme }`, `bpsc-ct-layout-${ type }`, `bpsc-ct-head-${ 'left' === layout?.headAlign ? 'left' : 'center' }`, `bpsc-ct-icons-${ icons }`, `bpsc-ct-mobile-${ mobile }` ];
	if ( layout?.sticky ) classes.push( 'bpsc-ct-sticky' );
	if ( layout?.zebra ) classes.push( 'bpsc-ct-zebra' );

	const hasHead = ( el.isEyebrow && c.eyebrow ) || ( el.isHeading && c.heading ) || ( el.isDesc && c.desc );
	const caption = ( el.isHeading && plain( c.heading ) ) || __( 'Comparison', 'section-collection' );
	const hl = ( col ) => ( col.highlight ? ' is-hl' : '' );

	const button = ( col ) =>
		col.btnText ? (
			<a
				className={ `bpsc-ct-btn${ col.highlight || ! anyHl ? ' is-primary' : '' }` }
				href={ col.btnUrl || '#' }
				{ ...( col.btnNewTab ? { target: '_blank', rel: 'noopener noreferrer' } : {} ) }
				onClick={ ( e ) => e.preventDefault() }
			>
				{ col.btnText }
			</a>
		) : null;

	const colHead = ( col ) => (
		<>
			{ col.badge && <span className="bpsc-ct-badge">{ col.badge }</span> }
			{ col.logo && <img className="bpsc-ct-logo" src={ col.logo } alt="" height="32" loading="lazy" decoding="async" /> }
		</>
	);

	return (
		<>
			<style>{ `#${ id }{${ backgroundCSS( attributes.background ) }}` }</style>
			<Tag id={ id } className={ classes.join( ' ' ) } style={ getVars( attributes ) } aria-label={ ( 'div' !== Tag && ariaLabel ) || undefined }>
				<div className="bpsc-ct-inner">
					{ hasHead && (
						<div className="bpsc-ct-head">
							{ el.isEyebrow && c.eyebrow && renderEyebrow() }
							{ el.isHeading && c.heading && renderHeading( HeadingTag ) }
							{ el.isDesc && c.desc && renderDesc() }
						</div>
					) }

					{ columns.length > 0 && 'table' === type && (
						<div className="bpsc-ct-table-wrap" { ...( 'scroll' === mobile ? { role: 'region', 'aria-label': caption, tabIndex: 0 } : {} ) }>
							<table className="bpsc-ct-table">
								<caption className="bpsc-ct-sr">{ caption }</caption>
								<thead>
									<tr>
										<th scope="col" className="bpsc-ct-corner">
											<span className="bpsc-ct-corner-label">{ plain( c.featureLabel ) }</span>
										</th>
										{ columns.map( ( col ) => (
											<th key={ col.id } scope="col" className={ `bpsc-ct-col${ hl( col ) }` }>
												<span className="bpsc-ct-col-head">
													{ colHead( col ) }
													<span className="bpsc-ct-col-name">{ col.name }</span>
												</span>
											</th>
										) ) }
									</tr>
								</thead>
								{ groups.map( ( group, gi ) => (
									<tbody key={ gi } className="bpsc-ct-group">
										{ group.label && (
											<tr className="bpsc-ct-group-row">
												<th scope="rowgroup" className="bpsc-ct-group-label">
													{ group.label }
												</th>
												{ columns.map( ( col ) => (
													<td key={ col.id } className={ `bpsc-ct-group-cell${ hl( col ) }` } />
												) ) }
											</tr>
										) }
										{ group.rows.map( ( row, ri ) => (
											<tr key={ ri } className="bpsc-ct-row">
												<th scope="row" className="bpsc-ct-label">
													<span className="bpsc-ct-label-text">{ row.label }</span>
													{ el.isRowDesc && row.desc && <span className="bpsc-ct-row-desc">{ row.desc }</span> }
												</th>
												{ columns.map( ( col ) => {
													const cell = getCell( row, col.id );
													return (
														<td key={ col.id } className={ `bpsc-ct-cell is-${ cell.type }${ hl( col ) }` } data-label={ col.name }>
															<Value cell={ cell } c={ c } />
														</td>
													);
												} ) }
											</tr>
										) ) }
									</tbody>
								) ) }
								{ hasButtons && (
									<tfoot>
										<tr className="bpsc-ct-foot-row">
											<td className="bpsc-ct-corner" />
											{ columns.map( ( col ) => (
												<td key={ col.id } className={ `bpsc-ct-foot${ hl( col ) }` }>
													{ button( col ) }
												</td>
											) ) }
										</tr>
									</tfoot>
								) }
							</table>
						</div>
					) }

					{ columns.length > 0 && 'cards' === type && (
						<div className="bpsc-ct-cards">
							{ columns.map( ( col ) => (
								<div key={ col.id } className={ `bpsc-ct-card${ hl( col ) }` }>
									<div className="bpsc-ct-card-head">
										{ colHead( col ) }
										<TitleTag className="bpsc-ct-col-name">{ col.name }</TitleTag>
									</div>
									{ groups.map( ( group, gi ) => (
										<div key={ gi } className="bpsc-ct-card-group">
											{ group.label && <p className="bpsc-ct-card-group-label">{ group.label }</p> }
											<ul className="bpsc-ct-card-list">
												{ group.rows.map( ( row, ri ) => {
													const cell = getCell( row, col.id );
													return (
														<li key={ ri } className={ `bpsc-ct-card-row is-${ cell.type }` }>
															<span className="bpsc-ct-card-label">{ row.label }</span>
															<span className="bpsc-ct-card-value">
																<Value cell={ cell } c={ c } />
															</span>
														</li>
													);
												} ) }
											</ul>
										</div>
									) ) }
									{ col.btnText && <div className="bpsc-ct-card-foot">{ button( col ) }</div> }
								</div>
							) ) }
						</div>
					) }

					{ note && <p className="bpsc-ct-note">{ note }</p> }
				</div>
			</Tag>
		</>
	);
};

export default ComparisonTable;
