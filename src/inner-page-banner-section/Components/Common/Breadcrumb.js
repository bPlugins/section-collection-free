import { __ } from '@wordpress/i18n';
import { SEPARATOR_GLYPHS } from '../../utils/options';

/**
 * Editor mirror of the PHP breadcrumb markup: nav[aria-label] > ol > li, the
 * current item is a span[aria-current="page"], separators are aria-hidden spans.
 * Links never navigate in the editor.
 */
const Breadcrumb = ( { items, config } ) => {
	if ( ! items?.length ) return null;

	const key = config?.separator || 'chevron';
	const sep = 'custom' === key ? String( config?.customSeparator || '/' ).slice( 0, 3 ) : SEPARATOR_GLYPHS[ key ] || '›';
	const rawLabel = config?.ariaLabel;
	const label = ! rawLabel || 'Breadcrumb' === rawLabel ? __( 'Breadcrumb', 'section-collection' ) : rawLabel;
	const last = items.length - 1;

	return (
		<nav className="bpsc-ipb-crumbs" aria-label={ label }>
			<ol className="bpsc-ipb-crumbs-list">
				{ items.map( ( item, i ) => {
					const isLast = i === last;
					const isCurrent = isLast && ! item.url;
					return (
						<li key={ i } className={ `bpsc-ipb-crumb${ isCurrent ? ' bpsc-ipb-crumb-current' : '' }` }>
							{ isCurrent ? (
								<span aria-current="page">{ item.label }</span>
							) : item.url ? (
								<a className="bpsc-ipb-crumb-link" href={ item.url } tabIndex={ -1 } onClick={ ( e ) => e.preventDefault() }>
									{ item.label }
								</a>
							) : (
								<span>{ item.label }</span>
							) }
							{ ! isLast && (
								<span className="bpsc-ipb-sep" aria-hidden="true">
									{ sep }
								</span>
							) }
						</li>
					);
				} ) }
			</ol>
		</nav>
	);
};

export default Breadcrumb;
