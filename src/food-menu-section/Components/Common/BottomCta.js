import { __ } from '@wordpress/i18n';
import { safeHref } from '../../utils/functions';

const BottomCta = ( { attributes } ) => {
	const { elements, bottomCta } = attributes;

	if ( ! elements?.isCta ) return null;

	const {
		btnOneLabel = __( 'View Full Menu', 'section-collection' ),
		btnOneUrl   = '#',
		btnOneNewTab = false,
		btnTwoLabel = __( 'Reserve a Table', 'section-collection' ),
		btnTwoUrl   = '#',
		btnTwoNewTab = false,
	} = bottomCta || {};

	return (
		<div className="bpsc-fm-bottom-cta">
			{ btnOneLabel && (
				<a
					href={ safeHref( btnOneUrl ) }
					className="bpsc-fm-btn bpsc-fm-btn--primary"
					target={ btnOneNewTab ? '_blank' : undefined }
					rel={ btnOneNewTab ? 'noopener noreferrer' : undefined }
				>
					{ btnOneLabel }
				</a>
			) }
			{ btnTwoLabel && (
				<a
					href={ safeHref( btnTwoUrl ) }
					className="bpsc-fm-btn bpsc-fm-btn--secondary"
					target={ btnTwoNewTab ? '_blank' : undefined }
					rel={ btnTwoNewTab ? 'noopener noreferrer' : undefined }
				>
					{ btnTwoLabel }
				</a>
			) }
		</div>
	);
};

export default BottomCta;
