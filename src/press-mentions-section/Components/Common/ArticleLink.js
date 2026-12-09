// ArticleLink — renders the article link with accessibility attributes.
import { __ } from '@wordpress/i18n';
import { safeHref } from '../../utils/functions';
import { arrowRightIcon } from '../../utils/icons';

const ArticleLink = ( { item, showArrow = true, extraClass = '' } ) => {
	const { link, linkLabel, linkNewTab } = item || {};

	if ( ! link ) return null;

	const label = linkLabel || __( 'Read the article', 'section-collection' );

	return (
		<a
			href={ safeHref( link ) }
			className={ `bpsc-pm-article-link ${ extraClass }`.trim() }
			target={ linkNewTab ? '_blank' : undefined }
			rel={ linkNewTab ? 'noopener noreferrer' : undefined }
		>
			{ label }
			{ showArrow && (
				<span className="bpsc-pm-article-link-arrow" aria-hidden="true">
					{ arrowRightIcon }
				</span>
			) }
		</a>
	);
};

export default ArticleLink;
