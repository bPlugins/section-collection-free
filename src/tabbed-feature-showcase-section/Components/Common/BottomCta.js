import { __ } from '@wordpress/i18n';
import { safeHref } from '../../utils/functions';

const BottomCta = ( { attributes } ) => {
	const { elements, bottomCta } = attributes;

	if ( ! elements?.isBottomCta ) return null;

	const {
		btnOneLabel = __( 'Get started free', 'section-collection' ),
		btnOneUrl = '#',
		btnOneNewTab = false,
		btnTwoLabel = __( 'See all features', 'section-collection' ),
		btnTwoUrl = '#',
		btnTwoNewTab = false,
	} = bottomCta || {};

	return (
		<div className="bpsc-tfs-bottom-cta">
			{ btnOneLabel && (
				<a
					href={ safeHref( btnOneUrl ) }
					className="bpsc-tfs-btn bpsc-tfs-btn--primary"
					target={ btnOneNewTab ? '_blank' : undefined }
					rel={ btnOneNewTab ? 'noopener noreferrer' : undefined }
				>
					{ btnOneLabel }
				</a>
			) }
			{ btnTwoLabel && (
				<a
					href={ safeHref( btnTwoUrl ) }
					className="bpsc-tfs-btn bpsc-tfs-btn--secondary"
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
