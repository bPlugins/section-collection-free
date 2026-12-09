/**
 * ResultsCta — post-result CTA rendered below the output panel.
 */
import { safeHref } from '../../utils/functions';

const ResultsCta = ( { attributes, isDark = false } ) => {
	const { content, elements } = attributes || {};
	const { isBtnOne, isBtnTwo, isDisclaimer } = elements || {};

	const {
		btnOneLabel,
		btnOneUrl,
		btnOneNewTab,
		btnTwoLabel,
		btnTwoUrl,
		btnTwoNewTab,
		disclaimerText,
	} = content || {};

	const hasCta = ( isBtnOne && btnOneLabel ) || ( isBtnTwo && btnTwoLabel );

	return (
		<div className={ `bpsc-roi-cta-wrap${ isDark ? ' bpsc-roi-cta-wrap--dark' : '' }` }>
			{ hasCta && (
				<div className="bpsc-roi-cta-btns">
					{ isBtnOne && btnOneLabel && (
						<a
							href={ safeHref( btnOneUrl ) }
							className="bpsc-roi-btn bpsc-roi-btn--primary"
							{ ...( btnOneNewTab ? { target: '_blank', rel: 'noopener noreferrer' } : {} ) }
						>
							{ btnOneLabel }
						</a>
					) }
					{ isBtnTwo && btnTwoLabel && (
						<a
							href={ safeHref( btnTwoUrl ) }
							className="bpsc-roi-btn bpsc-roi-btn--secondary"
							{ ...( btnTwoNewTab ? { target: '_blank', rel: 'noopener noreferrer' } : {} ) }
						>
							{ btnTwoLabel }
						</a>
					) }
				</div>
			) }
			{ isDisclaimer && disclaimerText && (
				<p className="bpsc-roi-disclaimer">{ disclaimerText }</p>
			) }
		</div>
	);
};

export default ResultsCta;
