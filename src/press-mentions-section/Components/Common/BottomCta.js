import { safeHref } from '../../utils/functions';

const BottomCta = ( { attributes } ) => {
	const { elements, bottomCta } = attributes;

	if ( ! elements?.isCta ) return null;

	const { btnOneLabel, btnOneUrl, btnOneNewTab } = bottomCta || {};

	if ( ! btnOneLabel ) return null;

	return (
		<div className="bpsc-pm-cta-wrap">
			{ btnOneUrl ? (
				<a
					href={ safeHref( btnOneUrl ) }
					className="bpsc-pm-btn bpsc-pm-btn--primary"
					target={ btnOneNewTab ? '_blank' : undefined }
					rel={ btnOneNewTab ? 'noopener noreferrer' : undefined }
				>
					{ btnOneLabel }
				</a>
			) : (
				<span className="bpsc-pm-btn bpsc-pm-btn--primary">
					{ btnOneLabel }
				</span>
			) }
		</div>
	);
};

export default BottomCta;
