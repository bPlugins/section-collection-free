import { safeHref } from '../../utils/functions';
import { arrowRightIcon } from '../../utils/icons';

const BottomCta = ( { attributes } ) => {
	const { elements, bottomCta } = attributes;

	if ( ! elements?.isCta ) return null;
	if ( ! bottomCta?.btnOneLabel && ! bottomCta?.btnTwoLabel ) return null;

	return (
		<div className="bpsc-pp-cta-wrap">
			{ bottomCta?.btnOneLabel && (
				<a
					href={ safeHref( bottomCta.btnOneUrl ) }
					className="bpsc-pp-btn--primary"
					target={ bottomCta.btnOneNewTab ? '_blank' : '_self' }
					rel={ bottomCta.btnOneNewTab ? 'noopener noreferrer' : undefined }
				>
					{ bottomCta.btnOneLabel }
					{ arrowRightIcon }
				</a>
			) }
			{ bottomCta?.btnTwoLabel && (
				<a
					href={ safeHref( bottomCta.btnTwoUrl ) }
					className="bpsc-pp-btn--secondary"
					target={ bottomCta.btnTwoNewTab ? '_blank' : '_self' }
					rel={ bottomCta.btnTwoNewTab ? 'noopener noreferrer' : undefined }
				>
					{ bottomCta.btnTwoLabel }
				</a>
			) }
		</div>
	);
};

export default BottomCta;
